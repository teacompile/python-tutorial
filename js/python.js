/* ============================================================
   python.js — runs real Python in the browser via Pyodide.
   - Lazy-loads Pyodide on first use.
   - Captures stdout / stderr and streams it to a callback.
   - Wires input() to a browser prompt so interactive demos work.
   ============================================================ */

let pyodidePromise = null;
let statusCb = () => {};

/** Register a callback that receives loader status strings. */
export function onStatus(cb) { statusCb = cb; }

export function isReady() {
  return !!(pyodidePromise && pyodidePromise._resolved);
}

/** Begin (or reuse) loading Pyodide. Returns a promise of the interpreter. */
export function initPython() {
  if (pyodidePromise) return pyodidePromise;

  pyodidePromise = (async () => {
    statusCb("Downloading Python (one-time, a few seconds)…");
    // `loadPyodide` is provided by the pyodide.js script tag in index.html.
    if (typeof loadPyodide !== "function") {
      // The deferred script may not have executed yet — wait for it.
      await new Promise((res) => {
        const t = setInterval(() => {
          if (typeof loadPyodide === "function") { clearInterval(t); res(); }
        }, 50);
      });
    }
    const py = await loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/",
    });

    // Make input() work via the browser's prompt dialog, and install the
    // memory inspector / namespace reset used to drive the 3D view.
    py.runPython(`
import builtins as _builtins
import json as _json, types as _types
def _web_input(prompt=""):
    import js
    val = js.window.prompt(str(prompt))
    print(str(prompt) + str(val if val is not None else ""))
    if val is None:
        raise KeyboardInterrupt("input cancelled")
    return val
_builtins.input = _web_input

def __py3d_srepr(v, n=28):
    # repr() can run user code (a custom __repr__). During tracing an object
    # may be half-built (e.g. snapshotted on the first line of __init__, before
    # its attributes exist), so never let a failing repr crash the tracer.
    try:
        return repr(v)[:n]
    except Exception:
        return "<" + type(v).__name__ + ">"

def __py3d_desc(k, v):
    # Describe one variable as a small JSON-friendly dict for the memory view.
    e = {"name": k, "type": type(v).__name__}
    if v is None or isinstance(v, (int, float, bool)):
        e["kind"] = "scalar"; e["value"] = __py3d_srepr(v)
    elif isinstance(v, str):
        e["kind"] = "str"; e["value"] = __py3d_srepr(v); e["text"] = v[:24]; e["slen"] = len(v)
    elif isinstance(v, (list, tuple)):
        e["kind"] = "list"; e["seq"] = "tuple" if isinstance(v, tuple) else "list"
        e["items"] = [__py3d_srepr(x, 16) for x in list(v)[:8]]; e["more"] = max(0, len(v) - 8)
    elif isinstance(v, set):
        e["kind"] = "set"
        e["items"] = [__py3d_srepr(x, 16) for x in list(v)[:8]]; e["more"] = max(0, len(v) - 8)
    elif isinstance(v, dict):
        items = list(v.items())[:6]
        e["kind"] = "dict"; e["pairs"] = [[__py3d_srepr(a, 12), __py3d_srepr(b, 14)] for a, b in items]
        e["more"] = max(0, len(v) - 6)
    else:
        e["kind"] = "object"
        try:
            d = vars(v)
        except TypeError:
            d = {}
        if d:
            e["attrs"] = [[str(a)[:12], __py3d_srepr(b, 14)] for a, b in list(d.items())[:6]]
        else:
            e["value"] = __py3d_srepr(v, 26)
    return e

def __py3d_snap(scope):
    out = []
    for k, v in list(scope.items()):
        if k.startswith("_"):
            continue
        if isinstance(v, _types.ModuleType) or callable(v):
            continue
        out.append(__py3d_desc(k, v))
    return out

class __Py3dStop(Exception):
    pass

def __py3d_trace(src):
    # Run user code under a line tracer, recording a snapshot after each line.
    import sys as _sys, io as _io
    FNAME = "<lesson>"
    steps = []
    MAX = 300
    buf = _io.StringIO()
    ns = {"__name__": "__main__", "__builtins__": _builtins}

    def _local(frame, event, arg):
        if event == "line" and frame.f_code.co_filename == FNAME:
            if len(steps) >= MAX:
                raise __Py3dStop()
            steps.append({
                "line": frame.f_lineno,
                "func": frame.f_code.co_name,
                "vars": __py3d_snap(frame.f_locals),
                "out": buf.getvalue(),
            })
        return _local

    def _glob(frame, event, arg):
        if frame.f_code.co_filename != FNAME:
            return None
        return _local

    truncated = False
    error = None
    err_line = None
    _old = _sys.stdout
    _sys.stdout = buf
    _sys.settrace(_glob)
    try:
        exec(compile(src, FNAME, "exec"), ns, ns)
    except __Py3dStop:
        truncated = True
    except SyntaxError as ex:
        error = "SyntaxError: " + (ex.msg or ""); err_line = ex.lineno
    except BaseException as ex:
        error = type(ex).__name__ + ": " + str(ex)
        _tb = ex.__traceback__
        while _tb is not None:
            if _tb.tb_frame.f_code.co_filename == FNAME:
                err_line = _tb.tb_lineno
            _tb = _tb.tb_next
    finally:
        _sys.settrace(None)
        _sys.stdout = _old

    # Final step: the end state (captures the last line's effect and full output).
    if error is None:
        steps.append({"line": None, "func": "", "vars": __py3d_snap(ns), "out": buf.getvalue(), "done": True})
    else:
        steps.append({"line": err_line, "func": "", "vars": __py3d_snap(ns), "out": buf.getvalue(), "error": error})

    return _json.dumps({"steps": steps, "truncated": truncated, "error": error, "output": buf.getvalue()})

def __py3d_grade(src, tests_json):
    # Run the learner's code, then each hidden test in the same namespace.
    # A test fails if it raises (AssertionError or anything else). A line-count
    # guard stops an accidental infinite loop from freezing the page.
    import json as _json, io as _io, sys as _sys
    tests = _json.loads(tests_json)
    ns = {"__name__": "__main__", "__builtins__": _builtins}
    buf = _io.StringIO()
    budget = [1500000]

    def _guard(frame, event, arg):
        if event == "line":
            budget[0] -= 1
            if budget[0] < 0:
                raise RuntimeError("Took too long - is there an endless loop?")
        return _guard

    setup_error = None
    results = []
    _old = _sys.stdout
    _sys.stdout = buf
    _sys.settrace(_guard)
    try:
        exec(compile(src, "<challenge>", "exec"), ns, ns)
    except BaseException as ex:
        setup_error = type(ex).__name__ + ": " + str(ex)
    if setup_error is None:
        for t in tests:
            try:
                exec(compile(t["code"], "<test>", "exec"), ns, ns)
                results.append({"desc": t["desc"], "pass": True})
            except AssertionError as ex:
                results.append({"desc": t["desc"], "pass": False, "msg": str(ex) or "returned the wrong value"})
            except BaseException as ex:
                results.append({"desc": t["desc"], "pass": False, "msg": type(ex).__name__ + ": " + str(ex)})
    _sys.settrace(None)
    _sys.stdout = _old

    passed = (setup_error is None) and len(results) > 0 and all(r["pass"] for r in results)
    return _json.dumps({"results": results, "setupError": setup_error, "passed": passed})

def __py3d_world(code, level_json):
    # The "Python Quest" grid game. The learner's code calls move()/turn_*()/
    # can_move()/at_goal(); the world is simulated here and every action is
    # recorded as a frame so the browser can animate the run.
    import json as _json
    L = _json.loads(level_json)
    W, H = L["w"], L["h"]
    walls = set(tuple(c) for c in L.get("walls", []))
    gems = set(tuple(c) for c in L.get("gems", []))
    goal = tuple(L["goal"])
    budget = L.get("budget", 120)

    DIRS = ["N", "E", "S", "W"]
    DX = {"N": 0, "E": 1, "S": 0, "W": -1}
    DY = {"N": -1, "E": 0, "S": 1, "W": 0}
    st = {"x": L["start"][0], "y": L["start"][1], "d": L.get("dir", "E")}
    collected = set()
    frames = []
    steps = [0]

    class _Crash(Exception):
        pass

    def _snap(action):
        frames.append({"x": st["x"], "y": st["y"], "d": st["d"],
                       "collected": [list(c) for c in sorted(collected)], "action": action})
    _snap("start")

    def _ahead():
        return st["x"] + DX[st["d"]], st["y"] + DY[st["d"]]
    def _open(nx, ny):
        return 0 <= nx < W and 0 <= ny < H and (nx, ny) not in walls

    def move():
        steps[0] += 1
        if steps[0] > budget:
            raise _Crash("used too many moves - try a shorter path")
        nx, ny = _ahead()
        if not _open(nx, ny):
            _snap("blocked"); raise _Crash("walked into a wall")
        st["x"], st["y"] = nx, ny
        if (nx, ny) in gems:
            collected.add((nx, ny))
        _snap("move")
    def turn_left():
        st["d"] = DIRS[(DIRS.index(st["d"]) - 1) % 4]; _snap("turn")
    def turn_right():
        st["d"] = DIRS[(DIRS.index(st["d"]) + 1) % 4]; _snap("turn")
    def can_move():
        return _open(*_ahead())
    def at_goal():
        return (st["x"], st["y"]) == goal

    ns = {"__builtins__": _builtins, "move": move, "turn_left": turn_left,
          "turn_right": turn_right, "can_move": can_move, "at_goal": at_goal}

    import sys as _sys
    guard = [2000000]
    def _g(frame, event, arg):
        if event == "line":
            guard[0] -= 1
            if guard[0] < 0:
                raise _Crash("took too long - is there an endless loop?")
        return _g

    error = None
    _sys.settrace(_g)
    try:
        exec(compile(code, "<quest>", "exec"), ns, ns)
    except _Crash as c:
        error = str(c)
    except BaseException as ex:
        error = type(ex).__name__ + ": " + str(ex)
    _sys.settrace(None)

    at = (st["x"], st["y"]) == goal
    got_all = len(collected) >= len(gems)
    won = at and got_all and error is None
    if error:
        reason = error
    elif not at:
        reason = "the explorer didn't reach the flag"
    elif not got_all:
        reason = "some gems were left behind"
    else:
        reason = "cleared"
    return _json.dumps({"frames": frames, "won": won, "reason": reason, "steps": steps[0],
                        "gemsTotal": len(gems), "gemsGot": len(collected)})

def __py3d_canvas(code):
    # Turtle-style creative-coding engine. The learner's code drives a pen with
    # forward()/left()/pencolor()/... and every stroke is recorded so the
    # browser can animate the drawing and let the learner scrub through it.
    import json as _json, math as _math
    NAMED = {"black": "#1a1a1a", "white": "#eef1f6", "red": "#e8705f", "green": "#4fc08a",
             "blue": "#6f9bff", "yellow": "#e6b84a", "gold": "#e6b84a", "purple": "#a98cff",
             "violet": "#a98cff", "orange": "#e08a3c", "pink": "#e58fb0", "cyan": "#49c7d4",
             "teal": "#36b3a8", "lime": "#8fd14f", "magenta": "#d46ad4", "gray": "#8a94a2",
             "grey": "#8a94a2"}
    def _hex(c):
        if isinstance(c, str):
            c = c.strip()
            return c if c.startswith("#") else NAMED.get(c.lower(), "#6f9bff")
        try:
            r, g, b = c
            return "#%02x%02x%02x" % (int(r) & 255, int(g) & 255, int(b) & 255)
        except Exception:
            return "#6f9bff"

    st = {"x": 0.0, "y": 0.0, "h": 0.0, "pen": True, "col": "#6f9bff", "w": 2.0}
    segs = []
    CAP = 60000
    class _Stop(Exception):
        pass

    def _to(nx, ny, draw):
        if len(segs) >= CAP:
            raise _Stop()
        if draw and st["pen"]:
            segs.append({"x1": st["x"], "y1": st["y"], "x2": nx, "y2": ny, "c": st["col"], "w": st["w"]})
        st["x"], st["y"] = nx, ny
    def forward(d):
        r = _math.radians(st["h"])
        _to(st["x"] + d * _math.cos(r), st["y"] + d * _math.sin(r), True)
    def backward(d):
        forward(-d)
    def right(a):
        st["h"] -= a
    def left(a):
        st["h"] += a
    def setheading(a):
        st["h"] = float(a)
    def goto(x, y):
        _to(float(x), float(y), True)
    def jump(x, y):
        st["x"], st["y"] = float(x), float(y)
    def home():
        _to(0.0, 0.0, True); st["h"] = 0.0
    def penup():
        st["pen"] = False
    def pendown():
        st["pen"] = True
    def pencolor(*c):
        st["col"] = _hex(c[0] if len(c) == 1 else tuple(c))
    def width(w):
        st["w"] = max(0.3, float(w))
    def circle(r, steps=48):
        side = 2 * _math.pi * r / steps
        for _ in range(int(steps)):
            forward(side); left(360.0 / steps)
    def dot(size=7, *c):
        col = _hex(c[0] if len(c) == 1 else (tuple(c) if c else st["col"]))
        segs.append({"dot": True, "x": st["x"], "y": st["y"], "r": float(size), "c": col})

    api = {"forward": forward, "fd": forward, "backward": backward, "bk": backward, "back": backward,
           "right": right, "rt": right, "left": left, "lt": left, "setheading": setheading, "seth": setheading,
           "goto": goto, "jump": jump, "teleport": jump, "home": home, "penup": penup, "pu": penup,
           "pendown": pendown, "pd": pendown, "pencolor": pencolor, "color": pencolor,
           "width": width, "pensize": width, "circle": circle, "dot": dot}
    ns = {"__builtins__": _builtins}
    ns.update(api)

    import sys as _sys
    guard = [5000000]
    def _g(frame, event, arg):
        if event == "line":
            guard[0] -= 1
            if guard[0] < 0:
                raise _Stop()
        return _g

    err = None
    truncated = False
    _sys.settrace(_g)
    try:
        exec(compile(code, "<canvas>", "exec"), ns, ns)
    except _Stop:
        truncated = True
    except BaseException as ex:
        err = type(ex).__name__ + ": " + str(ex)
    _sys.settrace(None)
    return _json.dumps({"segs": segs, "error": err, "truncated": truncated})
`);
    statusCb("Python ready.");
    return py;
  })();

  pyodidePromise.then(() => { pyodidePromise._resolved = true; });
  return pyodidePromise;
}

/**
 * Run a snippet of Python.
 * @param {string} code
 * @param {(text:string, kind?:string)=>void} onOutput  kind: "out" | "err"
 */
export async function runPython(code, onOutput) {
  const py = await initPython();

  py.setStdout({ batched: (s) => onOutput(s, "out") });
  py.setStderr({ batched: (s) => onOutput(s, "err") });

  try {
    await py.runPythonAsync(code);
  } catch (err) {
    // Pyodide wraps Python tracebacks in the error message.
    const msg = (err && err.message) ? err.message : String(err);
    // Trim the internal Pyodide JS frames; keep the Python traceback.
    const cleaned = msg
      .split("\n")
      .filter((l) => !l.includes("pyodide.asm") && !l.includes("at new_error"))
      .join("\n")
      .trim();
    onOutput(cleaned || "An error occurred.", "err");
  }
}

/**
 * Run the user's code under a line tracer and return the full execution trace:
 * { steps: [{ line, func, vars, out, done?, error? }], truncated, error, output }
 * Each step is the program state AFTER the lines before it ran — so stepping
 * through them "replays" the run, and the 3D can follow it line by line.
 */
export async function traceRun(code) {
  const py = await initPython();
  try {
    py.globals.set("__py3d_src", code);
    const raw = py.runPython("__py3d_trace(__py3d_src)");
    try { py.globals.delete("__py3d_src"); } catch (_) {}
    return JSON.parse(raw);
  } catch (err) {
    const msg = (err && err.message) ? err.message : String(err);
    return { steps: [], truncated: false, error: msg.split("\n").pop(), output: "" };
  }
}

/**
 * Grade a challenge: run `code`, then run each hidden test in the same
 * namespace. Returns { results:[{desc,pass,msg?}], setupError, passed }.
 */
export async function gradeRun(code, tests) {
  const py = await initPython();
  try {
    py.globals.set("__py3d_gsrc", code);
    py.globals.set("__py3d_gtests", JSON.stringify(tests));
    const raw = py.runPython("__py3d_grade(__py3d_gsrc, __py3d_gtests)");
    try { py.globals.delete("__py3d_gsrc"); py.globals.delete("__py3d_gtests"); } catch (_) {}
    return JSON.parse(raw);
  } catch (err) {
    const msg = (err && err.message) ? err.message : String(err);
    return { results: [], setupError: msg.split("\n").pop(), passed: false };
  }
}

/**
 * Run the learner's code against a Quest grid level. Returns
 * { frames:[{x,y,d,collected,action}], won, reason, steps, gemsTotal, gemsGot }.
 */
export async function runWorld(code, level) {
  const py = await initPython();
  try {
    py.globals.set("__py3d_wsrc", code);
    py.globals.set("__py3d_wlvl", JSON.stringify(level));
    const raw = py.runPython("__py3d_world(__py3d_wsrc, __py3d_wlvl)");
    try { py.globals.delete("__py3d_wsrc"); py.globals.delete("__py3d_wlvl"); } catch (_) {}
    return JSON.parse(raw);
  } catch (err) {
    const msg = (err && err.message) ? err.message : String(err);
    return { frames: [], won: false, reason: msg.split("\n").pop(), steps: 0, gemsTotal: 0, gemsGot: 0 };
  }
}

/**
 * Run turtle-style drawing code and return the recorded strokes:
 * { segs:[{x1,y1,x2,y2,c,w} | {dot,x,y,r,c}], error, truncated }.
 */
export async function runCanvas(code) {
  const py = await initPython();
  try {
    py.globals.set("__py3d_csrc", code);
    const raw = py.runPython("__py3d_canvas(__py3d_csrc)");
    try { py.globals.delete("__py3d_csrc"); } catch (_) {}
    return JSON.parse(raw);
  } catch (err) {
    const msg = (err && err.message) ? err.message : String(err);
    return { segs: [], error: msg.split("\n").pop(), truncated: false };
  }
}

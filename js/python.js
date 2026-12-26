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

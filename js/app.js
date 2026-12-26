/* ============================================================
   app.js - builds the UI, routes lessons, wires the playground.
   ============================================================ */
import { LESSONS, JS_COMPARISONS, QUIZZES, SOLUTIONS } from "./lessons.js";
import { REFERENCE } from "./reference.js";
import { initPython, onStatus, traceRun } from "./python.js";

const DONE_KEY = "py3d:done";
const sidebar = document.getElementById("sidebar");
const content = document.getElementById("content");
const progressPill = document.getElementById("progressPill");

/* ---------- progress ---------- */
function loadDone() {
  try { return new Set(JSON.parse(localStorage.getItem(DONE_KEY) || "[]")); }
  catch { return new Set(); }
}
function saveDone(set) { localStorage.setItem(DONE_KEY, JSON.stringify([...set])); }
let done = loadDone();

function updateProgress() {
  const pct = Math.round((done.size / LESSONS.length) * 100);
  progressPill.textContent = pct + "%";
}

/* ---------- Day / night theme ---------- */
const THEME_KEY = "py3d:theme";
const themeToggle = document.getElementById("themeToggle");
function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}
function syncThemeToggle() {
  // label shows the mode you'll switch TO
  themeToggle.textContent = currentTheme() === "light" ? "Night" : "Day";
  themeToggle.title = currentTheme() === "light" ? "Switch to night" : "Switch to day";
}
if (themeToggle) {
  syncThemeToggle();
  themeToggle.addEventListener("click", () => {
    const next = currentTheme() === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    syncThemeToggle();
  });
}

/* ---------- JS-comparison mode (for developers coming from JavaScript) ---------- */
const JSMODE_KEY = "py3d:jsmode";
let compareOn = localStorage.getItem(JSMODE_KEY) !== "off"; // default ON
const jsToggle = document.getElementById("jsToggle");
function syncJsToggle() {
  jsToggle.classList.toggle("on", compareOn);
  jsToggle.textContent = compareOn ? "⇄ JS mode: on" : "⇄ JS mode: off";
}
jsToggle.addEventListener("click", () => {
  compareOn = !compareOn;
  localStorage.setItem(JSMODE_KEY, compareOn ? "on" : "off");
  syncJsToggle();
  route();
});

function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

function cmpPanel(lesson) {
  const c = JS_COMPARISONS[lesson.id];
  if (!c || !compareOn) return "";
  return `
    <div class="cmp">
      <div class="cmp-head">⇄ You already know JavaScript - here's the map</div>
      <div class="cmp-cols">
        <div class="cmp-col"><span class="cmp-tag js">JavaScript</span><pre>${esc(c.js)}</pre></div>
        <div class="cmp-col"><span class="cmp-tag py">Python</span><pre>${esc(c.py)}</pre></div>
      </div>
      <ul class="cmp-notes">${c.notes}</ul>
    </div>`;
}

/* ---------- solution reveal (for the task) ---------- */
function solutionBlock(lesson) {
  const sol = SOLUTIONS[lesson.id];
  if (!sol) return "";
  return `
    <div class="solution">
      <button class="btn ghost" id="solBtn"> Show solution</button>
      <div class="sol-body" id="solBody" hidden>
        <pre class="sol-code" id="solCode">${esc(sol)}</pre>
        <button class="btn" id="solLoad">Load into editor &amp; run ▸</button>
      </div>
    </div>`;
}

/* ---------- check-your-understanding quiz ---------- */
function quizBlock(lesson) {
  const q = QUIZZES[lesson.id];
  if (!q) return "";
  const opts = q.options.map((o, i) => `<button class="quiz-opt" data-i="${i}">${esc(o)}</button>`).join("");
  return `
    <div class="quiz" id="quiz" data-answer="${q.answer}">
      <h4> Check your understanding</h4>
      <p class="quiz-q">${q.q}</p>
      <div class="quiz-opts">${opts}</div>
      <div class="quiz-fb" id="quizFb" hidden></div>
    </div>`;
}

/* ---------- sidebar ---------- */
function buildSidebar() {
  sidebar.innerHTML = "";
  let lastSection = null;
  LESSONS.forEach((lesson, i) => {
    if (lesson.section !== lastSection) {
      const s = document.createElement("div");
      s.className = "section-label";
      s.textContent = lesson.section;
      sidebar.appendChild(s);
      lastSection = lesson.section;
    }
    const item = document.createElement("div");
    item.className = "nav-item";
    item.dataset.id = lesson.id;
    item.innerHTML =
      `<span class="nav-num">${i + 1}</span>` +
      `<span class="nav-label">${lesson.nav}</span>` +
      `<span class="nav-check">✓</span>`;
    item.addEventListener("click", () => { location.hash = lesson.id; closeMobileSidebar(); });
    sidebar.appendChild(item);
  });

  // --- Reference section (read-only: beyond the practicals) ---
  const divider = document.createElement("div");
  divider.className = "sidebar-div";
  divider.innerHTML = `<span> Reference</span>`;
  sidebar.appendChild(divider);

  lastSection = null;
  REFERENCE.forEach((topic) => {
    if (topic.section !== lastSection) {
      const s = document.createElement("div");
      s.className = "section-label";
      s.textContent = topic.section;
      sidebar.appendChild(s);
      lastSection = topic.section;
    }
    const item = document.createElement("div");
    item.className = "nav-item ref";
    item.dataset.id = topic.id;
    item.innerHTML =
      `<span class="nav-num ref-num">§</span>` +
      `<span class="nav-label">${topic.nav}</span>`;
    item.addEventListener("click", () => { location.hash = topic.id; closeMobileSidebar(); });
    sidebar.appendChild(item);
  });

  refreshSidebarState();
}

function refreshSidebarState() {
  const activeId = currentId();
  sidebar.querySelectorAll(".nav-item").forEach((el) => {
    el.classList.toggle("active", el.dataset.id === activeId);
    el.classList.toggle("done", done.has(el.dataset.id));
  });
}

/* ---------- routing ---------- */
function findRef(id) { return REFERENCE.find((r) => r.id === id); }
function currentId() {
  const id = location.hash.replace(/^#/, "");
  if (LESSONS.some((l) => l.id === id) || findRef(id)) return id;
  return LESSONS[0].id;
}
function lessonIndex(id) { return LESSONS.findIndex((l) => l.id === id); }

/* ---------- render a lesson ---------- */
function renderLesson(id) {
  const idx = lessonIndex(id);
  const lesson = LESSONS[idx];
  stopPlay();
  traceCtx = null;

  const prev = LESSONS[idx - 1];
  const next = LESSONS[idx + 1];

  content.innerHTML = `
    <div class="crumbs">${lesson.section} · Lesson ${idx + 1} of ${LESSONS.length}</div>
    <h1 class="lesson-title">${lesson.title}</h1>
    <p class="lesson-sub">${lesson.sub}</p>

    <div class="lesson-body">${lesson.body}</div>

    ${cmpPanel(lesson)}

    <div class="playground">
      <div class="pg-head">
        <span class="pg-dots"><i></i><i></i><i></i></span>
        <span class="pg-title">main.py</span>
        <div class="pg-actions">
          <button class="btn ghost" id="resetBtn">Reset</button>
          <button class="btn run" id="runBtn">▶ Run</button>
        </div>
      </div>
      <textarea class="editor" id="editor" spellcheck="false"></textarea>
      <div class="console" id="console"></div>
    </div>

    <div class="exec" id="execPanel" hidden>
      <div class="exec-head">
        <span class="exec-title"><span class="exec-live"></span>Execution trace</span>
        <span class="exec-step" id="execStep">-</span>
        <div class="exec-ctrls">
          <button class="exec-ic" id="execPrev" title="Previous line" aria-label="Previous line">⏮</button>
          <button class="exec-ic exec-main" id="execPlay" title="Play / pause" aria-label="Play or pause">▶</button>
          <button class="exec-ic" id="execNext" title="Next line" aria-label="Next line">⏭</button>
          <input type="range" class="exec-range" id="execSlider" min="0" max="0" value="0" />
        </div>
      </div>
      <div class="exec-progress"><span class="exec-progress-fill" id="execFill"></span></div>
      <div class="exec-say" id="execSay"></div>
      <div class="exec-body">
        <pre class="exec-code" id="execCode"></pre>
        <div class="exec-side">
          <div class="exec-block">
            <div class="exec-label"> Memory <span class="exec-label-dim">- what's stored where</span></div>
            <div class="exec-vars" id="execVars"></div>
          </div>
          <div class="exec-block exec-block-out">
            <div class="exec-label">Output</div>
            <div class="exec-out" id="execOut"></div>
          </div>
        </div>
      </div>
    </div>

    ${lesson.task ? `<div class="task"><h4> Your turn</h4><div>${lesson.task}</div></div>` : ""}
    ${solutionBlock(lesson)}
    ${quizBlock(lesson)}
    ${lesson.outro || ""}

    <button class="mark-done ${done.has(lesson.id) ? "is-done" : ""}" id="doneBtn">
      ${done.has(lesson.id) ? "✓ Completed" : "Mark complete"}
    </button>

    <div class="lesson-foot">
      <div class="foot-btn ${prev ? "" : "disabled"}" id="prevBtn">
        <small>← Previous</small><b>${prev ? prev.nav : ""}</b>
      </div>
      <div class="foot-btn next ${next ? "" : "disabled"}" id="nextBtn">
        <small>Next →</small><b>${next ? next.nav : "You're done"}</b>
      </div>
    </div>
  `;

  // editor
  const editor = document.getElementById("editor");
  const starter = lesson.code || "";
  editor.value = starter;
  enableTextareaTabs(editor);

  const consoleEl = document.getElementById("console");
  document.getElementById("runBtn").addEventListener("click", () => runCode(editor, consoleEl));
  document.getElementById("resetBtn").addEventListener("click", () => { editor.value = starter; consoleEl.innerHTML = ""; });

  // Ctrl/Cmd+Enter to run
  editor.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runCode(editor, consoleEl); }
  });

  // Auto-run on load so the trace is ready straight away.
  // (Skip lessons that call input(), which need the learner to type.)
  if (starter && !/\binput\s*\(/.test(starter)) {
    setTimeout(() => runCode(editor, consoleEl, { auto: true }), 80);
  }

  // execution-trace controls
  document.getElementById("execPrev").addEventListener("click", () => { stopPlay(); gotoStep(traceCtx.i - 1); });
  document.getElementById("execNext").addEventListener("click", () => { stopPlay(); gotoStep(traceCtx.i + 1); });
  document.getElementById("execPlay").addEventListener("click", togglePlay);
  document.getElementById("execSlider").addEventListener("input", (e) => { stopPlay(); gotoStep(+e.target.value); });

  // solution reveal + load
  const solBtn = document.getElementById("solBtn");
  if (solBtn) {
    const solBody = document.getElementById("solBody");
    solBtn.addEventListener("click", () => {
      const open = solBody.hidden;
      solBody.hidden = !open;
      solBtn.textContent = open ? " Hide solution" : " Show solution";
    });
    document.getElementById("solLoad").addEventListener("click", () => {
      editor.value = SOLUTIONS[lesson.id];
      editor.scrollIntoView({ behavior: "smooth", block: "center" });
      runCode(editor, consoleEl);
    });
  }

  // quiz: click an option → instant feedback + explanation
  const quizEl = document.getElementById("quiz");
  if (quizEl) {
    const answer = +quizEl.dataset.answer;
    const explain = (QUIZZES[lesson.id] || {}).explain || "";
    const fb = document.getElementById("quizFb");
    quizEl.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (quizEl.classList.contains("answered")) return;
        quizEl.classList.add("answered");
        const chosen = +btn.dataset.i;
        quizEl.querySelectorAll(".quiz-opt").forEach((b, i) => {
          if (i === answer) b.classList.add("correct");
          else if (i === chosen) b.classList.add("wrong");
          b.disabled = true;
        });
        const ok = chosen === answer;
        fb.hidden = false;
        fb.className = "quiz-fb " + (ok ? "ok" : "no");
        fb.innerHTML = `<b>${ok ? "Correct! ✓" : "Not quite."}</b> ${explain}`;
      });
    });
  }

  // mark complete
  document.getElementById("doneBtn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    if (done.has(lesson.id)) { done.delete(lesson.id); btn.textContent = "Mark complete"; btn.classList.remove("is-done"); }
    else { done.add(lesson.id); btn.textContent = "✓ Completed"; btn.classList.add("is-done"); }
    saveDone(done); updateProgress(); refreshSidebarState();
  });

  // footer nav
  if (prev) document.getElementById("prevBtn").addEventListener("click", () => { location.hash = prev.id; });
  if (next) document.getElementById("nextBtn").addEventListener("click", () => { location.hash = next.id; });

  refreshSidebarState();
  content.scrollTo?.(0, 0);
  window.scrollTo(0, 0);
}

/* ---------- running code: trace, then let the 3D follow it ---------- */
let running = false;
async function runCode(editor, consoleEl, opts = {}) {
  if (running) return;
  running = true;
  const runBtn = document.getElementById("runBtn");
  runBtn.disabled = true;
  const label = runBtn.textContent;
  consoleEl.innerHTML = "";
  appendLine(consoleEl, "Starting…", "sys");

  onStatus((s) => {
    const last = consoleEl.querySelector(".sys:last-child");
    if (last) last.textContent = "⏳ " + s; else appendLine(consoleEl, "⏳ " + s, "sys");
  });

  try {
    await initPython();
    consoleEl.innerHTML = "";
    const result = await traceRun(editor.value);
    if (result.output) appendText(consoleEl, result.output, "");
    if (result.error) appendLine(consoleEl, result.error, "err");
    if (result.truncated) appendLine(consoleEl, "… trace stopped at 300 steps (loop too long to visualize fully).", "sys");
    if (!result.output && !result.error) appendLine(consoleEl, "(ran with no output)", "sys");
    startTrace(editor.value, result, !opts.auto);   // auto-run shows final state; manual run animates
  } catch (e) {
    appendLine(consoleEl, String(e.message || e), "err");
  } finally {
    runBtn.disabled = false;
    runBtn.textContent = label;
    running = false;
  }
}

/* ---------- the execution-trace player ---------- */
let traceCtx = null;   // { steps, lines, i }
let playTimer = null;

function startTrace(src, result, autoplay = true) {
  const steps = (result && result.steps) || [];
  const panel = document.getElementById("execPanel");
  if (!steps.length) {                 // e.g. only function/class definitions ran
    if (panel) panel.hidden = true;
    return;
  }
  traceCtx = { steps, lines: src.split("\n"), i: 0 };
  panel.hidden = false;
  document.getElementById("execCode").innerHTML = buildListing(traceCtx.lines);
  document.getElementById("execSlider").max = String(steps.length - 1);

  if (autoplay) {
    gotoStep(0);
    startPlay();                       // manual Run: step through the run line by line
  } else {
    gotoStep(steps.length - 1);        // auto-run on load: show the finished state, ready to replay
  }
}

function gotoStep(i) {
  if (!traceCtx) return;
  const n = traceCtx.steps.length;
  traceCtx.i = Math.max(0, Math.min(i, n - 1));
  const s = traceCtx.steps[traceCtx.i];
  const prev = traceCtx.i > 0 ? traceCtx.steps[traceCtx.i - 1] : null;

  // Spotlight the line whose effect this step shows - i.e. the line that just
  // ran (prev.line). Error steps point at the offending line; the very first
  // step hasn't run anything yet.
  const hlLine = s.error ? s.line : (prev ? prev.line : null);
  const codeEl = document.getElementById("execCode");
  codeEl.querySelectorAll(".cl.on").forEach((el) => el.classList.remove("on"));
  if (hlLine) {
    const lineEl = codeEl.querySelector(`#cl-${hlLine}`);
    if (lineEl) { lineEl.classList.add("on"); lineEl.scrollIntoView({ block: "nearest" }); }
  }

  // header + progress
  const scope = (!s.func || s.func === "<module>") ? "module" : `in ${s.func}()`;
  const label = s.done ? "finished" : s.error ? "error" : scope;
  document.getElementById("execStep").textContent = `Step ${traceCtx.i + 1} / ${n} · ${label}`;
  document.getElementById("execSlider").value = String(traceCtx.i);
  const fill = document.getElementById("execFill");
  if (fill) fill.style.width = (n > 1 ? (traceCtx.i / (n - 1)) * 100 : 100) + "%";

  // what just happened, in plain English - this is the real teaching
  const changed = diffVars(prev && prev.vars, s.vars);
  document.getElementById("execSay").innerHTML = explainStep(prev, s, changed, hlLine);

  // variables + output, with the just-changed variables highlighted
  document.getElementById("execVars").innerHTML = renderVarsText(s.vars, changed);
  document.getElementById("execOut").textContent = s.out || "";
}

/* Find a variable's descriptor in a step, and format its value compactly. */
function getVar(step, name) { return (step.vars || []).find((v) => v.name === name); }
function fmtVal(v) {
  if (!v) return "";
  switch (v.kind) {
    case "list":   return `[${(v.items || []).join(", ")}${v.more ? `, +${v.more}` : ""}]`;
    case "tuple":  return `(${(v.items || []).join(", ")}${v.more ? `, +${v.more}` : ""})`;
    case "set":    return `{${(v.items || []).join(", ")}${v.more ? `, +${v.more}` : ""}}`;
    case "dict":   return `{${(v.pairs || []).map((p) => `${p[0]}: ${p[1]}`).join(", ")}${v.more ? ", …" : ""}}`;
    case "object": return v.attrs ? `${v.type}(${v.attrs.map((a) => `${a[0]}=${a[1]}`).join(", ")})` : v.type;
    default:       return v.value;   // scalar or str (repr)
  }
}

/* Turn one step into a friendly sentence about what Python just did. This is
   what makes the trace teach instead of just blink. */
function explainStep(prev, cur, changed, hlLine) {
  const code = (t) => `<code class="say-c">${escHtml(t)}</code>`;
  const chStr = changed.map((nm) => `${code(nm)} → ${code(fmtVal(getVar(cur, nm)))}`).join(", ");
  const say = (icon, html, bad) => `<span class="say-ic${bad ? " say-bad" : ""}">${icon}</span><span>${html}</span>`;

  if (cur.done) {
    const n = (cur.vars || []).length;
    return say("✓", n
      ? `<b>Done.</b> The program reached the end - these are the final values of every variable.`
      : `<b>Done.</b> The program ran to the end.`);
  }
  if (cur.error) {
    return say("✕", `<b>Python stopped here.</b> ${code(cur.error)} - the message names what went wrong on this line.`, true);
  }
  if (!prev) {
    return say("▶", `<b>The program starts.</b> Nothing has run yet, so there are no variables.`);
  }

  const src = (hlLine && traceCtx.lines[hlLine - 1]) ? traceCtx.lines[hlLine - 1].trim() : "";
  const outDelta = (cur.out || "").slice((prev.out || "").length).replace(/\n+$/, "");
  const outShown = () => code(outDelta.split("\n").join("  ⏎  "));
  let m;

  if (src.match(/^for\s+(.+?)\s+in\b/)) {
    return changed.length
      ? say("", `<b>Loop pass.</b> ${chStr} - the loop body now runs with that value.`)
      : say("", `<b>Loop finished.</b> There are no items left, so Python moves past the loop.`);
  }
  if (/^while\b/.test(src)) {
    const cond = src.replace(/^while\s+/, "").replace(/:\s*$/, "");
    return say("", `<b>Checks the condition</b> ${code(cond)}. While it stays True the loop repeats; once it's False Python moves on.`);
  }
  if ((m = src.match(/^(if|elif)\s+(.+?):\s*$/))) {
    return say("", `<b>Checks</b> ${code(m[2])} to decide which branch to take.`);
  }
  if (/^else\s*:/.test(src)) {
    return say("", `<b>Takes the ${code("else")} branch</b> - the earlier checks were all False.`);
  }
  if ((m = src.match(/^def\s+(\w+)/))) {
    return say("", `<b>Defines</b> the function ${code(m[1])}. It doesn't run yet - it waits until something calls it.`);
  }
  if (/^return\b/.test(src)) {
    const expr = src.replace(/^return\s*/, "");
    const who = prev.func && prev.func !== "<module>" ? ` out of ${code(prev.func + "()")}` : "";
    return say("", `<b>Returns</b> ${expr ? code(expr) : "a value"}${who} back to whoever called it.`);
  }
  if (/^(import|from)\b/.test(src)) {
    return say("", `<b>Imports</b> a module so its tools are ready to use.`);
  }
  if (outDelta && /\bprint\s*\(/.test(src)) {
    return say("", `<b>Prints</b> to the output: ${outShown()}.`);
  }
  if (/^[\w.\[\]]+\s*(\+=|-=|\*=|\/\/=|\/=|%=|\*\*=)/.test(src) && changed.length) {
    return say("", `<b>Updates</b> ${chStr}.`);
  }
  if (/^[\w.\[\], ]+=\s*[^=]/.test(src) && changed.length) {
    return say("", `<b>Sets</b> ${chStr}.`);
  }
  if (changed.length) return say("•", `Now ${chStr}.`);
  if (outDelta)       return say("", `<b>Prints</b> ${outShown()}.`);
  if (src)            return say("•", `Runs ${code(src)}.`);
  return say("•", `Runs the next line.`);
}

/* Render the step's variables as MEMORY BOXES: a labelled box per variable
   holding its value, with the just-changed value "landing" in its box. */
function renderVarsText(vars, changed) {
  if (!vars || !vars.length) return '<div class="mbox-empty">Nothing stored yet - boxes appear here as the code runs.</div>';
  return vars.map((v) => {
    const val = fmtVal(v);
    let dt, ty;
    if (v.kind === "list")        { dt = "list"; ty = "list"; }
    else if (v.kind === "tuple")  { dt = "list"; ty = "tuple"; }
    else if (v.kind === "set")    { dt = "list"; ty = "set"; }
    else if (v.kind === "dict")   { dt = "dict"; ty = "dict"; }
    else if (v.kind === "object") { dt = "object"; ty = v.type || "object"; }
    else if (v.kind === "str")    { dt = "str"; ty = "str"; }
    else {  // scalar
      if (val === "True" || val === "False") { dt = "bool"; ty = "bool"; }
      else if (val === "None") { dt = "none"; ty = "None"; }
      else if (/^-?\d+$/.test(val)) { dt = "num"; ty = "int"; }
      else if (/^-?\d*\.\d+/.test(val)) { dt = "num"; ty = "float"; }
      else { dt = "num"; ty = "num"; }
    }
    const on = changed.includes(v.name);
    return `<div class="mbox${on ? " on" : ""}" data-t="${dt}">` +
      `<div class="mbox-top"><span class="mbox-name">${escHtml(v.name)}</span><span class="mbox-ty">${escHtml(ty)}</span></div>` +
      `<div class="mbox-val">${escHtml(val)}</div>` +
      (on ? `<span class="mbox-land">just stored</span>` : ``) +
      `</div>`;
  }).join("");
}

function diffVars(prevVars, curVars) {
  const pm = new Map((prevVars || []).map((v) => [v.name, JSON.stringify(v)]));
  const changed = [];
  (curVars || []).forEach((v) => { if (pm.get(v.name) !== JSON.stringify(v)) changed.push(v.name); });
  return changed;
}

function startPlay() {
  if (!traceCtx) return;
  stopPlay();
  const pb = document.getElementById("execPlay");
  pb.textContent = "❚❚"; pb.classList.add("playing");
  playTimer = setInterval(() => {
    if (!traceCtx || traceCtx.i >= traceCtx.steps.length - 1) { stopPlay(); return; }
    gotoStep(traceCtx.i + 1);
  }, 850);
}
function stopPlay() {
  if (playTimer) { clearInterval(playTimer); playTimer = null; }
  const btn = document.getElementById("execPlay");
  if (btn) { btn.textContent = "▶"; btn.classList.remove("playing"); }
}
function togglePlay() {
  if (playTimer) { stopPlay(); return; }
  if (traceCtx && traceCtx.i >= traceCtx.steps.length - 1) gotoStep(0); // replay from start
  startPlay();
}

/* Build a line-numbered, highlightable listing of the source. */
function buildListing(lines) {
  return lines.map((ln, idx) => {
    const n = idx + 1;
    return `<div class="cl" id="cl-${n}"><span class="ln">${n}</span><span class="lc">${escHtml(ln) || " "}</span></div>`;
  }).join("");
}
function escHtml(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

function appendLine(el, text, cls) {
  const span = document.createElement("div");
  if (cls) span.className = cls;
  span.textContent = text;
  el.appendChild(span);
  el.scrollTop = el.scrollHeight;
}
function appendText(el, text, cls) {
  const span = document.createElement("span");
  if (cls) span.className = cls;
  span.textContent = text;
  el.appendChild(span);
  el.scrollTop = el.scrollHeight;
}

/* ---------- textarea niceties: Tab inserts 4 spaces ---------- */
function enableTextareaTabs(ta) {
  ta.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const s = ta.selectionStart, end = ta.selectionEnd;
      ta.value = ta.value.slice(0, s) + "    " + ta.value.slice(end);
      ta.selectionStart = ta.selectionEnd = s + 4;
    }
  });
}

/* ---------- mobile sidebar ---------- */
const menuToggle = document.getElementById("menuToggle");
const backdrop = document.getElementById("backdrop");
function openMobileSidebar() { sidebar.classList.add("open"); backdrop.classList.add("show"); }
function closeMobileSidebar() { sidebar.classList.remove("open"); backdrop.classList.remove("show"); }
menuToggle.addEventListener("click", () => sidebar.classList.contains("open") ? closeMobileSidebar() : openMobileSidebar());
backdrop.addEventListener("click", closeMobileSidebar);

/* ---------- render a reference topic (read-only knowledge page) ---------- */
function renderReference(id) {
  stopPlay();
  traceCtx = null;
  const idx = REFERENCE.findIndex((r) => r.id === id);
  const topic = REFERENCE[idx];
  const prev = REFERENCE[idx - 1];
  const next = REFERENCE[idx + 1];

  content.innerHTML = `
    <div class="crumbs"> Reference · ${topic.section}</div>
    <h1 class="lesson-title">${topic.title}</h1>
    <p class="lesson-sub">${topic.sub}</p>
    <div class="lesson-body ref-body">${topic.body}</div>

    <div class="ref-note">
      Reference pages are for reading - no playground here. Try the ideas back in any
      <a href="#${LESSONS[0].id}">practical lesson's</a> editor.
    </div>

    <div class="lesson-foot">
      <div class="foot-btn ${prev ? "" : "disabled"}" id="prevBtn">
        <small>← Previous</small><b>${prev ? prev.nav : ""}</b>
      </div>
      <div class="foot-btn next ${next ? "" : "disabled"}" id="nextBtn">
        <small>Next →</small><b>${next ? next.nav : "End of reference"}</b>
      </div>
    </div>
  `;

  if (prev) document.getElementById("prevBtn").addEventListener("click", () => { location.hash = prev.id; });
  if (next) document.getElementById("nextBtn").addEventListener("click", () => { location.hash = next.id; });

  refreshSidebarState();
  content.scrollTo?.(0, 0);
  window.scrollTo(0, 0);
}

/* ---------- boot ---------- */
function route() {
  const id = currentId();
  if (findRef(id)) renderReference(id);
  else renderLesson(id);
}
window.addEventListener("hashchange", route);

buildSidebar();
updateProgress();
syncJsToggle();
if (!location.hash) location.hash = LESSONS[0].id;
route();

// Warm up Python quietly after the page is idle, so the first Run feels fast.
window.addEventListener("load", () => {
  setTimeout(() => { initPython().catch(() => {}); }, 2500);
});

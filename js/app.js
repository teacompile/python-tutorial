/* ============================================================
   app.js - builds the UI, routes lessons, wires the playground.
   ============================================================ */
import { LESSONS, JS_COMPARISONS, QUIZZES } from "./lessons.js";
import { REFERENCE } from "./reference.js?v=6";
import { initPython, onStatus, traceRun, gradeRun, runWorld, runCanvas } from "./python.js";
import { CHALLENGES, CHALLENGE_HINTS } from "./challenges.js";
import { PRACTICALS } from "./practice.js";
import { QUEST_LEVELS, getQuestCleared, clearQuestLevel } from "./quest.js";
import { CANVAS_SPELLS, CANVAS_DEFAULT } from "./studio.js";
import {
  SECTION_REVIEWS, reviewForSection, reviewBySlug,
  getPassedReviews, isReviewPassed, markReviewPassed,
} from "./reviews.js";
import {
  levelInfo, addXP, claimLessonReward, evaluateBadges, getEarnedBadges, BADGES,
  isChallengePassed, markChallengePassed, getPassedChallenges,
  getPredicts, addPredict, touchStreak, getStreak,
  getChances, spendChance, CHANCES_MAX,
  getQuizState, setQuizState,
} from "./game.js?v=4";

// Strip marketing / tracking params (utm_*, gclid, fbclid, ...) from the URL on
// load so they don't linger in the address bar, bookmarks, or shared links. The
// app routes on the #hash, so removing the ?query never affects navigation.
(() => {
  try {
    const url = new URL(location.href);
    const junk = [...url.searchParams.keys()].filter(
      (k) => /^utm_/i.test(k) || ["gclid", "fbclid", "msclkid", "mc_eid", "mc_cid", "ref"].includes(k.toLowerCase())
    );
    if (junk.length) {
      junk.forEach((k) => url.searchParams.delete(k));
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  } catch {}
})();

const DONE_KEY = "py3d:done";
const sidebar = document.getElementById("sidebar");
const content = document.getElementById("content");
const progressPill = document.getElementById("progressPill");
const levelChip = document.getElementById("levelChip");
const toastWrap = document.getElementById("toastWrap");
const chancesChip = document.getElementById("chancesChip");

/* ---------- chances (hearts) UI ---------- */
function heartStr(n, max) { return "\u2665".repeat(n) + "\u2661".repeat(Math.max(0, max - n)); }
function fmtMMSS(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
function updateChances() {
  const c = getChances();
  if (chancesChip) {
    chancesChip.innerHTML =
      `<span class="ch-hearts">${heartStr(c.n, c.max)}</span>` +
      (c.n < c.max ? `<span class="ch-timer">${fmtMMSS(c.nextMs)}</span>` : "");
    chancesChip.title = c.n < c.max
      ? `${c.n} of ${c.max} chances - next in ${fmtMMSS(c.nextMs)}`
      : `${c.max} of ${c.max} chances`;
  }
  // in-page challenge indicator + submit lock
  const chBox = document.getElementById("chChances");
  if (chBox) {
    chBox.innerHTML =
      `<span class="ch-hearts">${heartStr(c.n, c.max)}</span>` +
      (c.n < c.max ? `<span class="ch-timer">renews in ${fmtMMSS(c.nextMs)}</span>` : "");
  }
  const submit = document.getElementById("chSubmit");
  if (submit && submit.dataset.busy !== "1") {
    const out = c.n <= 0;
    submit.disabled = out;
    submit.classList.toggle("locked", out);
    submit.textContent = out ? "Out of chances" : "Submit \u25B8";
  }
}

/* Render the pass/fail of a concept-clearing practical. */
function renderPracticeResults(res, resultsEl) {
  if (res.setupError) {
    resultsEl.innerHTML = `<div class="ch-fail"><b>Your code didn't run.</b> ${escHtml(res.setupError)}</div>`;
    return;
  }
  const rows = res.results.map((r) =>
    `<div class="ch-test ${r.pass ? "ok" : "no"}">
       <span class="ch-mark">${r.pass ? "✓" : "✕"}</span>
       <span class="ch-desc">${escHtml(r.desc)}</span>
       ${r.pass ? "" : `<span class="ch-msg">${escHtml(r.msg || "failed")}</span>`}
     </div>`).join("");
  if (res.passed) {
    resultsEl.innerHTML = `<div class="ch-pass"><b>Concept cleared.</b> Nice work - the quiz is open again, give it another go.</div>${rows}`;
  } else {
    const passedCount = res.results.filter((r) => r.pass).length;
    resultsEl.innerHTML = `<div class="ch-partial"><b>${passedCount} of ${res.results.length} tests passed.</b> Keep going - adjust your code and run again.</div>${rows}`;
  }
}

/* ---------- game context + shared UI updates ---------- */
function gameCtx() {
  return {
    done, challenges: getPassedChallenges(), predicts: getPredicts(), total: LESSONS.length,
    quest: getQuestCleared(), questTotal: QUEST_LEVELS.length,
    artist: localStorage.getItem("py3d:artist") === "1",
    reviews: getPassedReviews().size, reviewsTotal: SECTION_REVIEWS.length,
  };
}
function updateLevelChip() {
  if (!levelChip) return;
  const info = levelInfo();
  levelChip.innerHTML =
    `<span class="lc-lv">Lv ${info.level}</span>` +
    `<span class="lc-bar"><span class="lc-fill" style="width:${info.pct}%"></span></span>` +
    `<span class="lc-xp">${info.xp} XP</span>`;
  levelChip.title = `Level ${info.level} - ${info.toNext} XP to level ${info.level + 1}`;
}

/* ---------- toasts (XP / level-up / badge pops) ---------- */
function toast(html, kind = "") {
  if (!toastWrap) return;
  const el = document.createElement("div");
  el.className = "toast " + kind;
  el.innerHTML = html;
  toastWrap.appendChild(el);
  requestAnimationFrame(() => el.classList.add("show"));
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 400);
  }, 3200);
}
function awardXpToast(amount, reason) {
  const before = levelInfo().level;
  const res = addXP(amount);
  updateLevelChip();
  toast(`<b>+${amount} XP</b> ${reason}`, "xp");
  if (res.level > before) {
    setTimeout(() => toast(`<b>Level ${res.level}!</b> You levelled up.`, "level"), 500);
  }
}
/** Re-check badges and pop a toast for any newly earned. */
function checkBadges() {
  const fresh = evaluateBadges(gameCtx());
  fresh.forEach((b, i) =>
    setTimeout(() => toast(`<span class="toast-badge">★</span> <b>Badge unlocked:</b> ${b.name}`, "badge"), 900 + i * 700)
  );
}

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

/* ---------- coding challenge (auto-graded) ---------- */
function challengeBlock(lesson) {
  const ch = CHALLENGES[lesson.id];
  if (!ch) return "";
  const cleared = isChallengePassed(lesson.id);
  const hasHints = (CHALLENGE_HINTS[lesson.id] || []).length > 0;
  return `
    <div class="challenge ${cleared ? "cleared" : ""}" id="challenge" data-id="${lesson.id}">
      <div class="ch-head">
        <span class="ch-badge">Challenge</span>
        <span class="ch-xp">+${ch.xp} XP</span>
        <span class="ch-chances" id="chChances" title="Chances left"></span>
        ${cleared ? `<span class="ch-done">✓ Cleared</span>` : ""}
      </div>
      <div class="ch-prompt">${ch.prompt}</div>
      <div class="ch-editor-wrap">
        <div class="pg-head">
          <span class="pg-dots"><i></i><i></i><i></i></span>
          <span class="pg-title">challenge.py</span>
          <div class="pg-actions">
            ${hasHints ? `<button class="btn ghost" id="chHint">Hint</button>` : ""}
            <button class="btn ghost" id="chReset">Reset</button>
            <button class="btn run" id="chSubmit">Submit ▸</button>
          </div>
        </div>
        <textarea class="editor ch-editor" id="chEditor" spellcheck="false"></textarea>
      </div>
      <div class="ch-hints" id="chHints" hidden></div>
      <div class="ch-results" id="chResults" hidden></div>
    </div>`;
}

/* ---------- concept-clearing practical (shown after a failed quiz) ---------- */
function practiceBlock(lesson) {
  const p = PRACTICALS[lesson.id];
  if (!p) return "";
  return `
    <div class="practice" id="practice" hidden>
      <div class="pr-head">
        <span class="pr-badge">Practice to clear this concept</span>
      </div>
      <p class="pr-intro">No worries - the quickest way to lock this in is to <b>do it</b>. Solve this and the concept is cleared.</p>
      <div class="pr-prompt">${p.prompt}</div>
      <div class="ch-editor-wrap">
        <div class="pg-head">
          <span class="pg-dots"><i></i><i></i><i></i></span>
          <span class="pg-title">practice.py</span>
          <div class="pg-actions">
            <button class="btn ghost" id="prReset">Reset</button>
            <button class="btn run" id="prSubmit">Run tests ▸</button>
          </div>
        </div>
        <textarea class="editor pr-editor" id="prEditor" spellcheck="false"></textarea>
      </div>
      <div class="ch-results" id="prResults" hidden></div>
    </div>`;
}

/* ---------- end-of-section "Session review" CTA ---------- */
function reviewCtaBlock(lesson, idx) {
  const next = LESSONS[idx + 1];
  const isLast = !next || next.section !== lesson.section;
  if (!isLast) return "";
  const rv = reviewForSection(lesson.section);
  if (!rv) return "";
  const passed = isReviewPassed(rv.slug);
  return `
    <a class="review-cta ${passed ? "passed" : ""}" href="#${rv.slug}">
      <span class="rc-badge">${passed ? "✓" : "?"}</span>
      <span class="rc-text">
        <b>Session review: ${esc(lesson.section)}</b>
        <span>${passed ? "Passed - revisit any time." : `${rv.questions.length} applied questions. Can you use what this section taught?`}</span>
      </span>
      <span class="rc-go">${passed ? "Review again" : `Take it - +${rv.xp} XP`}</span>
    </a>`;
}

/* ---------- check-your-understanding quiz ---------- */
function quizBlock(lesson) {
  const q = QUIZZES[lesson.id];
  if (!q) return "";
  const opts = q.options.map((o, i) => `<button class="quiz-opt" data-i="${i}">${esc(o)}</button>`).join("");
  return `
    <div class="quiz" id="quiz" data-answer="${q.answer}">
      <div class="quiz-head"><h4> Check your understanding</h4><span class="quiz-tries" id="quizTries"></span></div>
      <p class="quiz-q">${q.q}</p>
      <div class="quiz-opts">${opts}</div>
      <div class="quiz-fb" id="quizFb" hidden></div>
    </div>`;
}

/* ---------- sidebar ---------- */
function buildSidebar() {
  sidebar.innerHTML = "";

  // Quest map entry (the game hub) sits above the lessons.
  const mapItem = document.createElement("div");
  mapItem.className = "nav-item nav-map";
  mapItem.dataset.id = "map";
  mapItem.innerHTML = `<span class="nav-num">◆</span><span class="nav-label">Quest map</span>`;
  mapItem.addEventListener("click", () => { location.hash = "map"; closeMobileSidebar(); });
  sidebar.appendChild(mapItem);

  // Python Quest - the learning game
  const gameItem = document.createElement("div");
  gameItem.className = "nav-item nav-game";
  gameItem.dataset.id = "game";
  gameItem.innerHTML = `<span class="nav-num">▶</span><span class="nav-label">Python Quest</span>`;
  gameItem.addEventListener("click", () => { location.hash = "game"; closeMobileSidebar(); });
  sidebar.appendChild(gameItem);

  // Creative Canvas - make art with Python
  const artItem = document.createElement("div");
  artItem.className = "nav-item nav-art";
  artItem.dataset.id = "canvas";
  artItem.innerHTML = `<span class="nav-num">✦</span><span class="nav-label">Creative Canvas</span>`;
  artItem.addEventListener("click", () => { location.hash = "canvas"; closeMobileSidebar(); });
  sidebar.appendChild(artItem);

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
    item.addEventListener("click", () => {
      if (!lessonUnlocked(lesson.id)) { toast("Complete the previous lesson first.", "no"); return; }
      location.hash = lesson.id; closeMobileSidebar();
    });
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
    el.classList.toggle("locked", !el.classList.contains("ref") && !lessonUnlocked(el.dataset.id));
  });
}

/* ---------- routing ---------- */
function findRef(id) { return REFERENCE.find((r) => r.id === id); }
function currentId() {
  const id = location.hash.replace(/^#/, "");
  if (id === "canvas" || id.startsWith("canvas=")) return "canvas";
  if (reviewBySlug(id)) return id;
  if (id === "map" || id === "game" || LESSONS.some((l) => l.id === id) || findRef(id)) return id;
  return LESSONS[0].id;
}
function lessonIndex(id) { return LESSONS.findIndex((l) => l.id === id); }
// A lesson is reachable only once the previous one is completed (the first is
// always open). This enforces "finish this lesson before moving to the next".
function lessonUnlocked(id) {
  const idx = LESSONS.findIndex((l) => l.id === id);
  if (idx < 0) return true;                 // not a lesson (reference, etc.) - always open
  if (idx === 0) return true;               // first lesson
  return done.has(LESSONS[idx - 1].id);
}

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
          <button class="predict-toggle" id="execPredict" title="Guess each value before it's revealed">Predict: off</button>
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
    ${challengeBlock(lesson)}
    ${quizBlock(lesson)}
    ${practiceBlock(lesson)}
    ${lesson.outro || ""}
    ${reviewCtaBlock(lesson, idx)}

    <button class="mark-done ${done.has(lesson.id) ? "is-done" : ""}" id="doneBtn">
      ${done.has(lesson.id) ? "✓ Completed" : "Mark complete"}
    </button>
    <div class="done-gate" id="doneGate" hidden>Answer the quick quiz correctly to complete this lesson.</div>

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
  document.getElementById("execPrev").addEventListener("click", () => { stopPlay(); clearPrediction(); gotoStep(traceCtx.i - 1); });
  document.getElementById("execNext").addEventListener("click", () => { stopPlay(); nextStep(); });
  document.getElementById("execPlay").addEventListener("click", togglePlay);
  document.getElementById("execSlider").addEventListener("input", (e) => { stopPlay(); clearPrediction(); gotoStep(+e.target.value); });

  // predict mode toggle
  const predictBtn = document.getElementById("execPredict");
  if (predictBtn) {
    predictBtn.classList.toggle("on", predictMode);
    predictBtn.textContent = predictMode ? "Predict: on" : "Predict: off";
    predictBtn.addEventListener("click", () => {
      predictMode = !predictMode;
      predictBtn.classList.toggle("on", predictMode);
      predictBtn.textContent = predictMode ? "Predict: on" : "Predict: off";
      if (!predictMode) clearPrediction();
    });
  }

  // coding challenge: submit runs hidden tests in Pyodide
  const chEl = document.getElementById("challenge");
  if (chEl) {
    const ch = CHALLENGES[lesson.id];
    const chEditor = document.getElementById("chEditor");
    chEditor.value = ch.starter;
    enableTextareaTabs(chEditor);
    const chResults = document.getElementById("chResults");
    const submitBtn = document.getElementById("chSubmit");

    document.getElementById("chReset").addEventListener("click", () => {
      chEditor.value = ch.starter; chResults.hidden = true; chResults.innerHTML = "";
    });
    chEditor.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); submitChallenge(lesson, ch, chEditor, chResults, submitBtn); }
    });
    submitBtn.addEventListener("click", () => submitChallenge(lesson, ch, chEditor, chResults, submitBtn));

    // progressive, Socratic hints - revealed one at a time, never the answer
    const hintBtn = document.getElementById("chHint");
    if (hintBtn) {
      const hints = CHALLENGE_HINTS[lesson.id] || [];
      const hintsBox = document.getElementById("chHints");
      let shown = 0;
      hintBtn.addEventListener("click", () => {
        if (shown >= hints.length) return;
        hintsBox.hidden = false;
        hintsBox.insertAdjacentHTML("beforeend",
          `<div class="ch-hint"><span class="ch-hint-n">Hint ${shown + 1}</span><span>${esc(hints[shown])}</span></div>`);
        shown++;
        if (shown >= hints.length) { hintBtn.disabled = true; hintBtn.textContent = "No more hints"; }
        else hintBtn.textContent = `Hint (${shown}/${hints.length})`;
      });
    }

    updateChances(); // reflect current chances + lock state on the submit button
  }

  // Completing a lesson is gated on answering its quiz correctly (or, if the
  // quiz was failed, on solving the concept-clearing practical).
  // "locked" (practical gate) is the only persisted quiz state; a quiz counts
  // as passed only when the lesson is actually completed (or has no quiz).
  let quizState = getQuizState(lesson.id);   // "locked" | null
  let quizPassed = !QUIZZES[lesson.id] || done.has(lesson.id);
  const doneBtnEl = document.getElementById("doneBtn");
  const doneGateEl = document.getElementById("doneGate");
  function syncDoneGate() {
    if (done.has(lesson.id)) { doneBtnEl.disabled = false; doneBtnEl.classList.remove("locked"); doneGateEl.hidden = true; return; }
    doneBtnEl.disabled = !quizPassed;
    doneBtnEl.classList.toggle("locked", !quizPassed);
    doneGateEl.hidden = quizPassed;
  }
  // Next stays locked until this lesson is completed
  function syncNextGate() {
    const nb = document.getElementById("nextBtn");
    if (!nb || !next) return;
    const ok = done.has(lesson.id);
    nb.classList.toggle("locked", !ok);
    nb.setAttribute("aria-disabled", ok ? "false" : "true");
    const hint = nb.querySelector("small");
    if (hint) hint.textContent = ok ? "Next →" : "Complete to unlock →";
  }
  syncDoneGate();

  // quiz: exactly 2 tries. First wrong locks the question (one retry); the
  // second wrong locks the quiz for good and reveals the concept-clearing
  // practical. The lock is persisted, so revisiting won't hand back fresh tries
  // - the only way to re-open is to solve the practical. Answer never shown.
  const quizEl = document.getElementById("quiz");
  let reopenQuiz = null;   // set below; the practical calls it to re-enable the quiz
  if (quizEl) {
    const answer = +quizEl.dataset.answer;
    const explain = (QUIZZES[lesson.id] || {}).explain || "";
    const fb = document.getElementById("quizFb");
    const triesEl = document.getElementById("quizTries");
    const opts = [...quizEl.querySelectorAll(".quiz-opt")];
    const MAX_TRIES = 2;
    let triesLeft = MAX_TRIES;

    const showTries = (txt) => {
      triesEl.textContent = txt != null ? txt : (quizPassed ? "passed" : `${triesLeft} ${triesLeft === 1 ? "try" : "tries"} left`);
      triesEl.className = "quiz-tries" + (quizPassed ? " ok" : (txt != null || triesLeft <= 1) ? " low" : "");
    };
    const revealPractice = (scroll) => {
      const pr = document.getElementById("practice");
      if (pr) { pr.hidden = false; if (scroll) pr.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
    };

    // enable a fresh, playable quiz (initial render, retry, and post-practical)
    const activate = () => {
      triesLeft = MAX_TRIES;
      quizEl.classList.remove("locked");
      opts.forEach((b) => { b.disabled = false; b.classList.remove("wrong", "correct"); });
      fb.hidden = true; fb.innerHTML = "";
      showTries();
    };

    // handlers are attached once; disabled options simply don't fire
    opts.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (quizPassed || quizEl.classList.contains("locked")) return;
        const chosen = +btn.dataset.i;
        if (chosen === answer) {
          quizPassed = true;   // unlocks "Mark complete"; persists once the lesson is completed
          opts.forEach((b) => { b.disabled = true; });
          btn.classList.add("correct");
          fb.hidden = false; fb.className = "quiz-fb ok";
          fb.innerHTML = `<b>Correct! ✓</b> ${explain}`;
          showTries(); syncDoneGate();
          return;
        }
        // wrong: lock the whole question (no clicking through), answer hidden
        triesLeft--;
        btn.classList.add("wrong");
        opts.forEach((b) => { b.disabled = true; });
        quizEl.classList.add("locked");
        fb.hidden = false; fb.className = "quiz-fb no";
        if (triesLeft > 0) {
          fb.innerHTML = `<b>Not quite.</b> One try left - think it through. <button class="btn ghost mini" id="quizRetry">Try again</button>`;
          document.getElementById("quizRetry").addEventListener("click", () => {
            quizEl.classList.remove("locked");
            opts.forEach((b) => { b.disabled = false; b.classList.remove("wrong", "correct"); });
            fb.hidden = true;
          });
        } else {
          setQuizState(lesson.id, "locked");   // persist: no more quiz tries until practical solved
          fb.innerHTML = `<b>Not quite - that's both tries.</b> The quiz is now locked. Clear the concept with the practical below, then take the quiz again.`;
          revealPractice(true);
        }
        showTries();
      });
    });

    // solving the practical re-opens the quiz for a fresh attempt
    reopenQuiz = () => {
      setQuizState(lesson.id, null);   // clear the persisted lock
      quizState = null;
      activate();
      fb.hidden = false; fb.className = "quiz-fb ok";
      fb.innerHTML = `<b>Concept cleared.</b> The quiz is open again - give it another go.`;
      quizEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    if (quizPassed) {
      // lesson already completed - show it as passed, no need to re-take
      opts.forEach((b) => { b.disabled = true; });
      showTries("passed");
    } else if (quizState === "locked") {
      // failed before: quiz stays disabled until the practical is solved
      opts.forEach((b) => { b.disabled = true; });
      quizEl.classList.add("locked");
      showTries("locked");
      fb.hidden = false; fb.className = "quiz-fb no";
      fb.innerHTML = `<b>Quiz locked.</b> Solve the practical below to clear this concept, then the quiz re-opens.`;
      revealPractice(false);
    } else {
      activate();
    }
  }

  // concept-clearing practical: revealed when the quiz is failed twice. Solving
  // it (real code, graded) clears the concept and unlocks completion.
  const prEl = document.getElementById("practice");
  if (prEl) {
    const p = PRACTICALS[lesson.id];
    const prEditor = document.getElementById("prEditor");
    prEditor.value = p.starter;
    enableTextareaTabs(prEditor);
    const prResults = document.getElementById("prResults");
    const prSubmit = document.getElementById("prSubmit");

    const runPractice = async () => {
      prSubmit.disabled = true;
      const lbl = prSubmit.textContent;
      prSubmit.textContent = "Checking…";
      prResults.hidden = false;
      prResults.innerHTML = `<div class="ch-running">Running your code…</div>`;
      try {
        await initPython();
        const res = await gradeRun(prEditor.value, p.tests);
        renderPracticeResults(res, prResults);
        if (res.passed) {
          prEl.classList.add("cleared");
          // concept cleared: re-enable the quiz so they can take it again
          if (reopenQuiz) reopenQuiz();
          else { quizPassed = true; syncDoneGate(); }
        }
      } catch (e) {
        prResults.innerHTML = `<div class="ch-fail">Could not run: ${escHtml(String(e.message || e))}</div>`;
      } finally {
        prSubmit.disabled = false;
        prSubmit.textContent = lbl;
      }
    };

    document.getElementById("prReset").addEventListener("click", () => {
      prEditor.value = p.starter; prResults.hidden = true; prResults.innerHTML = "";
    });
    prEditor.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runPractice(); }
    });
    prSubmit.addEventListener("click", runPractice);
  }

  // mark complete
  document.getElementById("doneBtn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    if (done.has(lesson.id)) {
      done.delete(lesson.id); btn.textContent = "Mark complete"; btn.classList.remove("is-done");
      saveDone(done); updateProgress(); refreshSidebarState();
    } else {
      if (!quizPassed) { syncDoneGate(); return; }   // can't complete without passing the quiz
      done.add(lesson.id); btn.textContent = "✓ Completed"; btn.classList.add("is-done");
      saveDone(done); updateProgress(); refreshSidebarState();
      const gained = claimLessonReward(lesson.id, 20);
      if (gained) awardXpToast(gained, "lesson complete");
      checkBadges();
    }
    syncDoneGate();
    syncNextGate();
  });

  // footer nav - Previous is always free; Next is gated on completing this lesson
  if (prev) document.getElementById("prevBtn").addEventListener("click", () => { location.hash = prev.id; });
  if (next) {
    const nb = document.getElementById("nextBtn");
    nb.addEventListener("click", () => {
      if (!done.has(lesson.id)) { toast("Complete this lesson to unlock the next one.", "no"); return; }
      location.hash = next.id;
    });
  }
  syncNextGate();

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

/* ---------- grading a coding challenge ---------- */
async function submitChallenge(lesson, ch, editor, resultsEl, btn) {
  // already cleared? let them keep tinkering without spending chances
  const alreadyCleared = isChallengePassed(lesson.id);
  if (!alreadyCleared && getChances().n <= 0) {
    resultsEl.hidden = false;
    resultsEl.innerHTML = `<div class="ch-fail"><b>Out of chances.</b> They refill over time - take a break, read the hints, and come back.</div>`;
    updateChances();
    return;
  }
  btn.dataset.busy = "1";
  btn.disabled = true;
  btn.textContent = "Checking…";
  resultsEl.hidden = false;
  resultsEl.innerHTML = `<div class="ch-running">Running Python and your hidden tests…</div>`;
  try {
    await initPython();
    const res = await gradeRun(editor.value, ch.tests);
    renderChallengeResults(lesson, ch, res, resultsEl);
    if (!res.passed && !alreadyCleared) {
      spendChance();   // a wrong attempt costs one chance
    }
  } catch (e) {
    resultsEl.innerHTML = `<div class="ch-fail">Could not run: ${escHtml(String(e.message || e))}</div>`;
  } finally {
    btn.dataset.busy = "";
    btn.textContent = "Submit \u25B8";
    updateChances();   // refresh hearts + re-lock the button if now empty
  }
}

function renderChallengeResults(lesson, ch, res, resultsEl) {
  if (res.setupError) {
    resultsEl.innerHTML =
      `<div class="ch-fail"><b>Your code didn't run.</b> ${escHtml(res.setupError)}</div>`;
    return;
  }
  const rows = res.results.map((r) =>
    `<div class="ch-test ${r.pass ? "ok" : "no"}">
       <span class="ch-mark">${r.pass ? "✓" : "✕"}</span>
       <span class="ch-desc">${escHtml(r.desc)}</span>
       ${r.pass ? "" : `<span class="ch-msg">${escHtml(r.msg || "failed")}</span>`}
     </div>`).join("");
  const passedCount = res.results.filter((r) => r.pass).length;

  if (res.passed) {
    const firstTime = markChallengePassed(lesson.id);
    resultsEl.innerHTML =
      `<div class="ch-pass"><b>All ${res.results.length} tests passed.</b> Challenge cleared.</div>${rows}`;
    const chEl = document.getElementById("challenge");
    if (chEl && !chEl.querySelector(".ch-done")) {
      chEl.classList.add("cleared");
      chEl.querySelector(".ch-head").insertAdjacentHTML("beforeend", `<span class="ch-done">✓ Cleared</span>`);
    }
    if (firstTime) {
      awardXpToast(ch.xp, "challenge cleared");
      // clearing a challenge also marks the lesson complete
      if (!done.has(lesson.id)) {
        done.add(lesson.id); saveDone(done); updateProgress(); refreshSidebarState();
        const btn = document.getElementById("doneBtn");
        if (btn) { btn.textContent = "✓ Completed"; btn.classList.add("is-done"); btn.disabled = false; btn.classList.remove("locked"); }
        const gate = document.getElementById("doneGate");
        if (gate) gate.hidden = true;
        const gained = claimLessonReward(lesson.id, 20);
        if (gained) setTimeout(() => awardXpToast(gained, "lesson complete"), 400);
      }
      checkBadges();
    }
  } else {
    resultsEl.innerHTML =
      `<div class="ch-partial"><b>${passedCount} of ${res.results.length} tests passed.</b> Tweak your code and submit again.</div>${rows}`;
  }
}

/* ---------- the execution-trace player ---------- */
let traceCtx = null;   // { steps, lines, i }
let playTimer = null;
let predictMode = false;
let pendingPredict = null;   // { stepIndex, varName }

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

/* ---------- Predict mode: guess a value before the trace reveals it ---------- */
function nextStep() {
  if (!traceCtx) return;
  if (pendingPredict) return;                 // answer the open question first
  const i = traceCtx.i;
  const nextI = i + 1;
  if (nextI >= traceCtx.steps.length) return;

  if (predictMode) {
    const cur = traceCtx.steps[i];
    const nxt = traceCtx.steps[nextI];
    if (!nxt.done && !nxt.error) {
      const changed = diffVars(cur.vars, nxt.vars);
      // only ask about a single, simply-valued variable (scalar or string)
      const name = changed.find((nm) => {
        const v = getVar(nxt, nm);
        return v && (v.kind === "scalar" || v.kind === "str");
      });
      if (name) { askPrediction(i, nextI, name); return; }
    }
  }
  gotoStep(nextI);
}

function normForCompare(s) {
  return String(s).trim().replace(/^['"]|['"]$/g, "").replace(/\s+/g, "").toLowerCase();
}

function askPrediction(curI, nextI, name) {
  const cur = traceCtx.steps[curI];
  const nxt = traceCtx.steps[nextI];
  const lineNo = cur.line;
  const src = (lineNo && traceCtx.lines[lineNo - 1]) ? traceCtx.lines[lineNo - 1].trim() : "the next line";
  pendingPredict = { nextI, name };

  const sayEl = document.getElementById("execSay");
  sayEl.innerHTML =
    `<span class="say-ic">?</span>` +
    `<span class="predict-q"><b>Predict:</b> after <code class="say-c">${escHtml(src)}</code> runs, ` +
    `what will <code class="say-c">${escHtml(name)}</code> hold? ` +
    `<input class="predict-in" id="predictIn" autocomplete="off" spellcheck="false" placeholder="your guess" /> ` +
    `<button class="btn mini" id="predictGo">Check</button> ` +
    `<button class="btn mini ghost" id="predictSkip">Skip</button>` +
    `<span class="predict-fb" id="predictFb"></span></span>`;

  // mask the real answer in the memory view: show "?" where that value would show
  const varsEl = document.getElementById("execVars");
  const box = [...varsEl.querySelectorAll(".mbox")].find((b) => b.querySelector(".mbox-name")?.textContent === name);
  if (box) { const vEl = box.querySelector(".mbox-val"); if (vEl) { box.classList.add("masked"); vEl.textContent = "?"; } }

  const input = document.getElementById("predictIn");
  input.focus();
  const resolve = () => revealPrediction(nextI, name);
  document.getElementById("predictGo").addEventListener("click", () => gradePrediction(nxt, name));
  document.getElementById("predictSkip").addEventListener("click", resolve);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); gradePrediction(nxt, name); } });
}

function gradePrediction(nextStepObj, name) {
  if (!pendingPredict) return;
  const input = document.getElementById("predictIn");
  const fb = document.getElementById("predictFb");
  const actual = fmtVal(getVar(nextStepObj, name));
  const correct = normForCompare(input.value) === normForCompare(actual);
  input.disabled = true;
  if (correct) {
    fb.className = "predict-fb ok";
    fb.textContent = "Correct!";
    addPredict();
    awardXpToast(10, "correct prediction");
    checkBadges();
  } else {
    fb.className = "predict-fb no";
    fb.innerHTML = `It's <code class="say-c">${escHtml(actual)}</code>`;
  }
  setTimeout(() => revealPrediction(pendingPredict.nextI, name), correct ? 650 : 1100);
}

function revealPrediction(nextI, name) {
  pendingPredict = null;
  gotoStep(nextI);
}

function clearPrediction() {
  if (pendingPredict) { pendingPredict = null; }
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

/* ---------- the quest map: progress, level, badges, lesson nodes ---------- */
function renderMap() {
  stopPlay();
  traceCtx = null;
  const info = levelInfo();
  const earned = getEarnedBadges();
  const passed = getPassedChallenges();
  const streak = getStreak();

  // group lessons by section, in order
  const groups = [];
  LESSONS.forEach((l, i) => {
    let g = groups.find((x) => x.name === l.section);
    if (!g) { g = { name: l.section, items: [] }; groups.push(g); }
    g.items.push({ lesson: l, idx: i });
  });

  const nodeHtml = ({ lesson, idx }) => {
    const isDone = done.has(lesson.id);
    // linear unlock: first lesson, or the one right after a completed lesson
    const unlocked = idx === 0 || done.has(LESSONS[idx - 1].id) || isDone;
    const state = isDone ? "done" : unlocked ? "open" : "locked";
    const hasCh = !!CHALLENGES[lesson.id];
    const chCleared = passed.has(lesson.id);
    return `
      <a class="map-node ${state}" ${unlocked ? `href="#${lesson.id}"` : ""} title="${unlocked ? "" : "Clear the previous lesson to unlock"}">
        <span class="mn-num">${isDone ? "✓" : unlocked ? (idx + 1) : "-"}</span>
        <span class="mn-label">${lesson.nav}</span>
        ${hasCh ? `<span class="mn-ch ${chCleared ? "on" : ""}" title="${chCleared ? "challenge cleared" : "has a coding challenge"}">challenge</span>` : ""}
      </a>`;
  };

  const passedReviews = getPassedReviews();
  const sections = groups.map((g) => {
    const cleared = g.items.filter((it) => done.has(it.lesson.id)).length;
    const rv = reviewForSection(g.name);
    const rvChip = rv
      ? `<a class="map-review ${passedReviews.has(rv.slug) ? "done" : ""}" href="#${rv.slug}">${passedReviews.has(rv.slug) ? "✓ review" : "review"}</a>`
      : "";
    return `
      <div class="map-section">
        <div class="map-sec-head"><span>${g.name}</span><span class="map-sec-right">${rvChip}<span class="map-sec-count">${cleared}/${g.items.length}</span></span></div>
        <div class="map-grid">${g.items.map(nodeHtml).join("")}</div>
      </div>`;
  }).join("");

  const badgeHtml = BADGES.map((b) => {
    const has = earned.has(b.id);
    return `<div class="badge-card ${has ? "earned" : "locked"}" title="${esc(b.desc)}">
       <span class="bc-star">${has ? "★" : "☆"}</span>
       <span class="bc-name">${b.name}</span>
       <span class="bc-desc">${b.desc}</span>
     </div>`;
  }).join("");

  const doneCount = done.size;
  const pctAll = Math.round((doneCount / LESSONS.length) * 100);

  content.innerHTML = `
    <div class="crumbs">Your journey</div>
    <h1 class="lesson-title">Quest map</h1>
    <p class="lesson-sub">Clear lessons to earn XP, level up and unlock what's next.</p>

    <div class="map-hero">
      <div class="mh-level">
        <div class="mh-lv">Level ${info.level}</div>
        <div class="mh-xp">${info.xp} XP</div>
        <div class="lc-bar big"><span class="lc-fill" style="width:${info.pct}%"></span></div>
        <div class="mh-next">${info.toNext} XP to level ${info.level + 1}</div>
      </div>
      <div class="mh-stats">
        <div class="mh-stat"><b>${doneCount}/${LESSONS.length}</b><span>lessons cleared</span></div>
        <div class="mh-stat"><b>${pctAll}%</b><span>complete</span></div>
        <div class="mh-stat"><b>${passed.size}</b><span>challenges</span></div>
        <div class="mh-stat"><b>${getPredicts()}</b><span>predictions</span></div>
        <div class="mh-stat"><b>${streak}</b><span>day streak</span></div>
        <div class="mh-stat"><b>${earned.size}/${BADGES.length}</b><span>badges</span></div>
      </div>
    </div>

    <a class="quest-cta" href="#game">
      <span class="qc-icon">▶</span>
      <span class="qc-text"><b>Python Quest: the Grid</b><span>Write real Python to guide an explorer through ${QUEST_LEVELS.length} puzzle levels.</span></span>
      <span class="qc-go">Play - ${getQuestCleared()}/${QUEST_LEVELS.length} cleared</span>
    </a>
    <a class="quest-cta art-cta" href="#canvas">
      <span class="qc-icon art">✦</span>
      <span class="qc-text"><b>Creative Canvas</b><span>Write Python that draws generative art, then share it by link.</span></span>
      <span class="qc-go">Create</span>
    </a>

    <h3 class="map-h3">Badges</h3>
    <div class="badge-grid">${badgeHtml}</div>

    <h3 class="map-h3">The path</h3>
    ${sections}
  `;

  refreshSidebarState();
  content.scrollTo?.(0, 0);
  window.scrollTo(0, 0);
}

/* ============================================================
   SESSION REVIEW - an applied end-of-section quiz. Questions
   ask you to trace / predict / compute, not to recite.
   ============================================================ */
function renderReview(slug) {
  stopPlay();
  stopQuestAnim();
  stopArt();
  traceCtx = null;

  const rv = reviewBySlug(slug);
  const rIdx = SECTION_REVIEWS.findIndex((r) => r.slug === slug);
  const total = rv.questions.length;
  const need = Math.ceil(total * 0.7);
  let resolved = 0;
  let score = 0;

  const firstLesson = LESSONS.find((l) => l.section === rv.section);
  const nextReview = SECTION_REVIEWS[rIdx + 1];
  const nextSection = nextReview ? LESSONS.find((l) => l.section === nextReview.section) : null;

  const questionsHtml = rv.questions.map((q, i) => {
    const opts = q.options.map((o, j) =>
      `<button class="rv-opt" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join("");
    return `
      <div class="rv-q" data-i="${i}" data-ans="${q.answer}">
        <div class="rv-qhead"><span class="rv-qn">Q${i + 1}</span><span class="rv-qtext">${esc(q.q)}</span></div>
        ${q.code ? `<pre class="rv-code">${escHtml(q.code)}</pre>` : ""}
        <div class="rv-opts">${opts}</div>
        <div class="rv-explain" hidden></div>
      </div>`;
  }).join("");

  content.innerHTML = `
    <div class="crumbs">Session review · ${esc(rv.section)}</div>
    <h1 class="lesson-title">${esc(rv.title)}</h1>
    <p class="lesson-sub">${esc(rv.intro)}</p>

    <div class="rv-meter" id="rvMeter">One answer per question - choose carefully. You need ${need} of ${total} right to pass (+${rv.xp} XP). A wrong pick is marked wrong without revealing the answer.</div>

    <div class="rv-list">${questionsHtml}</div>

    <div class="rv-result" id="rvResult" hidden></div>

    <div class="lesson-foot">
      <div class="foot-btn ${firstLesson ? "" : "disabled"}" id="prevBtn">
        <small>← Back to</small><b>${firstLesson ? esc(rv.section) : ""}</b>
      </div>
      <div class="foot-btn next ${nextSection ? "" : "disabled"}" id="nextBtn">
        <small>Next session →</small><b>${nextSection ? esc(nextReview.section) : "End of course"}</b>
      </div>
    </div>
  `;

  if (firstLesson) document.getElementById("prevBtn").addEventListener("click", () => { location.hash = firstLesson.id; });
  if (nextSection) document.getElementById("nextBtn").addEventListener("click", () => { location.hash = nextSection.id; });

  content.querySelectorAll(".rv-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qEl = btn.closest(".rv-q");
      if (qEl.classList.contains("answered")) return;   // one answer per question
      qEl.classList.add("answered");
      const correct = +qEl.dataset.ans;
      const chosen = +btn.dataset.o;
      const ex = qEl.querySelector(".rv-explain");
      qEl.querySelectorAll(".rv-opt").forEach((b) => { b.disabled = true; });

      if (chosen === correct) {
        btn.classList.add("correct");
        score++;
        ex.hidden = false;
        ex.className = "rv-explain ok";
        ex.innerHTML = `<b>Correct.</b> ${rv.questions[+qEl.dataset.i].explain}`;
      } else {
        // wrong: mark it wrong only - never reveal or highlight the right answer
        btn.classList.add("wrong");
        ex.hidden = false;
        ex.className = "rv-explain no";
        ex.innerHTML = `<b>Incorrect.</b>`;
      }
      resolved++;
      const meter = document.getElementById("rvMeter");
      if (meter) meter.textContent = `${resolved} / ${total} answered`;
      if (resolved >= total) finishReview(rv, score, need);
    });
  });

  refreshSidebarState();
  content.scrollTo?.(0, 0);
  window.scrollTo(0, 0);
}

function finishReview(rv, score, need) {
  const total = rv.questions.length;
  const passed = score >= need;
  const box = document.getElementById("rvResult");
  box.hidden = false;
  box.className = "rv-result " + (passed ? "pass" : "fail");
  let html = `<div class="rv-score">${score} / ${total}</div>`;
  if (passed) {
    html += `<div class="rv-msg"><b>Session cleared.</b> You can apply what this section taught, not just recall it.</div>`;
    const first = markReviewPassed(rv.slug);
    if (first) { awardXpToast(rv.xp, `review passed: ${rv.section}`); checkBadges(); }
  } else {
    html += `<div class="rv-msg"><b>Almost - you need ${need} to pass.</b> Read the explanations above, then retake it.</div>`;
  }
  html += `<button class="btn" id="rvRetry">Retake review</button>`;
  box.innerHTML = html;
  document.getElementById("rvRetry").addEventListener("click", () => renderReview(rv.slug));
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ============================================================
   PYTHON QUEST - the learning game (write real Python to move
   an explorer across a grid). Levels teach sequencing, turning,
   loops and conditionals, in order.
   ============================================================ */
let questIdx = null;     // which level is open (index into QUEST_LEVELS)
let questTimer = null;   // animation interval
let questCell = 48;      // px per grid cell (set per level)
const DIR_DEG = { E: 0, S: 90, W: 180, N: 270 };

function stopQuestAnim() { if (questTimer) { clearInterval(questTimer); questTimer = null; } }

function renderGame() {
  stopPlay();
  stopQuestAnim();
  traceCtx = null;

  const cleared = getQuestCleared();
  const maxUnlocked = Math.min(QUEST_LEVELS.length, cleared + 1); // level ids 1..maxUnlocked
  if (questIdx == null) questIdx = Math.min(cleared, QUEST_LEVELS.length - 1);
  // keep the open level within what's unlocked
  if (QUEST_LEVELS[questIdx].id > maxUnlocked) questIdx = maxUnlocked - 1;
  const level = QUEST_LEVELS[questIdx];

  // level picker
  const pills = QUEST_LEVELS.map((lv, i) => {
    const locked = lv.id > maxUnlocked;
    const done = lv.id <= cleared;
    const cls = ["quest-pill", i === questIdx ? "active" : "", locked ? "locked" : "", done ? "done" : ""].join(" ");
    return `<button class="${cls}" data-i="${i}" ${locked ? "disabled" : ""} title="${locked ? "Clear the level before this one" : esc(lv.name)}">
      ${done ? "✓" : lv.id}</button>`;
  }).join("");

  content.innerHTML = `
    <div class="crumbs">Python Quest</div>
    <h1 class="lesson-title">Python Quest: the Grid</h1>
    <p class="lesson-sub">Write real Python to guide the explorer to the flag. Your code runs for real.</p>

    <div class="quest-levels">${pills}</div>

    <div class="quest-top">
      <span class="quest-lv">Level ${level.id} - ${level.name}</span>
      <span class="quest-teaches">${level.teaches}</span>
      <span class="quest-xp">+${level.xp} XP</span>
    </div>
    <div class="quest-brief">${level.brief}</div>

    <div class="quest-main">
      <div class="quest-board-wrap">
        <div class="quest-board" id="questBoard"></div>
        <div class="quest-status" id="questStatus">Press <b>Run</b> to send the explorer.</div>
      </div>
      <div class="quest-code">
        <div class="quest-ref">
          <b>Commands</b>
          <code>move()</code><span>step forward</span>
          <code>turn_left()</code><span>rotate left</span>
          <code>turn_right()</code><span>rotate right</span>
          <code>can_move()</code><span>is the way ahead open?</span>
          <code>at_goal()</code><span>on the flag yet?</span>
        </div>
        <div class="pg-head">
          <span class="pg-dots"><i></i><i></i><i></i></span>
          <span class="pg-title">quest.py</span>
          <div class="pg-actions">
            <button class="btn ghost" id="questReset">Reset</button>
            <button class="btn run" id="questRun">▶ Run</button>
          </div>
        </div>
        <textarea class="editor quest-editor" id="qEditor" spellcheck="false"></textarea>
      </div>
    </div>
  `;

  const editor = document.getElementById("qEditor");
  editor.value = level.starter;
  enableTextareaTabs(editor);
  buildBoard(level);

  const runBtn = document.getElementById("questRun");
  runBtn.addEventListener("click", () => runQuest(level, editor, runBtn));
  editor.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runQuest(level, editor, runBtn); }
  });
  document.getElementById("questReset").addEventListener("click", () => {
    stopQuestAnim(); editor.value = level.starter; buildBoard(level);
    document.getElementById("questStatus").innerHTML = "Press <b>Run</b> to send the explorer.";
  });

  content.querySelectorAll(".quest-pill").forEach((b) => {
    if (b.disabled) return;
    b.addEventListener("click", () => { questIdx = +b.dataset.i; stopQuestAnim(); renderGame(); });
  });

  refreshSidebarState();
  content.scrollTo?.(0, 0);
  window.scrollTo(0, 0);
}

/* Draw the grid: walls, gems, goal, and the explorer at its start tile. */
function buildBoard(level) {
  const board = document.getElementById("questBoard");
  if (!board) return;
  questCell = Math.max(34, Math.min(56, Math.floor(520 / Math.max(level.w, level.h))));
  board.style.width = level.w * questCell + "px";
  board.style.height = level.h * questCell + "px";
  board.style.setProperty("--cell", questCell + "px");

  const wallSet = new Set(level.walls.map((c) => c.join(",")));
  const gemSet = new Set(level.gems.map((c) => c.join(",")));
  let cells = "";
  for (let y = 0; y < level.h; y++) {
    for (let x = 0; x < level.w; x++) {
      const key = x + "," + y;
      const isWall = wallSet.has(key);
      const isGoal = level.goal[0] === x && level.goal[1] === y;
      cells += `<div class="qcell ${isWall ? "wall" : ""} ${isGoal ? "goal" : ""}"
        style="left:${x * questCell}px;top:${y * questCell}px">${isGoal ? "<span class='qflag'>⚑</span>" : ""}</div>`;
      if (gemSet.has(key)) {
        cells += `<div class="qgem" data-k="${key}" style="left:${x * questCell}px;top:${y * questCell}px">◆</div>`;
      }
    }
  }
  cells += `<div class="qbot" id="qBot"><span class="qbot-eye">➤</span></div>`;
  board.innerHTML = cells;
  placeBot({ x: level.start[0], y: level.start[1], d: level.dir, collected: [], action: "start" });
}

function placeBot(frame) {
  const bot = document.getElementById("qBot");
  if (!bot) return;
  bot.style.width = questCell + "px";
  bot.style.height = questCell + "px";
  bot.style.transform = `translate(${frame.x * questCell}px, ${frame.y * questCell}px)`;
  const eye = bot.querySelector(".qbot-eye");
  if (eye) eye.style.transform = `rotate(${DIR_DEG[frame.d] || 0}deg)`;
  bot.classList.toggle("bump", frame.action === "blocked");
  // fade out collected gems
  const taken = new Set((frame.collected || []).map((c) => c.join(",")));
  document.querySelectorAll(".qgem").forEach((g) => g.classList.toggle("taken", taken.has(g.dataset.k)));
}

async function runQuest(level, editor, runBtn) {
  stopQuestAnim();
  runBtn.disabled = true;
  const label = runBtn.textContent;
  const status = document.getElementById("questStatus");
  status.innerHTML = "Thinking...";
  buildBoard(level); // reset to start before the run
  try {
    await initPython();
    const res = await runWorld(editor.value, level);
    animateQuest(level, res, runBtn, label, status);
  } catch (e) {
    status.innerHTML = `<span class="q-lose">Could not run: ${escHtml(String(e.message || e))}</span>`;
    runBtn.disabled = false; runBtn.textContent = label;
  }
}

function animateQuest(level, res, runBtn, label, status) {
  const frames = res.frames || [];
  if (!frames.length) {
    status.innerHTML = `<span class="q-lose">Nothing happened - did your code call move()?</span>`;
    runBtn.disabled = false; runBtn.textContent = label;
    return;
  }
  let i = 0;
  placeBot(frames[0]);
  status.innerHTML = "Running...";
  questTimer = setInterval(() => {
    i++;
    if (i >= frames.length) {
      stopQuestAnim();
      finishQuest(level, res, status);
      runBtn.disabled = false; runBtn.textContent = label;
      return;
    }
    placeBot(frames[i]);
  }, 300);
}

function finishQuest(level, res, status) {
  if (res.won) {
    const gemNote = res.gemsTotal ? ` and collected ${res.gemsGot}/${res.gemsTotal} gems` : "";
    status.innerHTML = `<span class="q-win">Level cleared in ${res.steps} moves${gemNote}.</span>`;
    const first = clearQuestLevel(level.id);
    if (first) {
      awardXpToast(level.xp, `Quest level ${level.id} cleared`);
      checkBadges();
    }
    const nextIdx = QUEST_LEVELS.findIndex((l) => l.id === level.id) + 1;
    if (nextIdx < QUEST_LEVELS.length) {
      status.innerHTML += ` <button class="btn mini" id="questNext">Next level ▸</button>`;
      const nb = document.getElementById("questNext");
      if (nb) nb.addEventListener("click", () => { questIdx = nextIdx; renderGame(); });
    } else {
      status.innerHTML += ` <b>You finished Python Quest!</b>`;
    }
  } else {
    status.innerHTML = `<span class="q-lose">Not yet - ${escHtml(res.reason || "try again")}.</span> Tweak your code and run again.`;
  }
}

/* ============================================================
   CREATIVE CANVAS - write real Python (turtle-style) that draws
   generative art, watch it draw itself, scrub the replay, and
   share the result by URL.
   ============================================================ */
let artSegs = [];
let artTF = null;
let artCursor = 0;
let artPlay = null;
let artCanvas = null, artCtx = null;
const ART_W = 560, ART_H = 560;

function stopArt() { if (artPlay) { clearInterval(artPlay); artPlay = null; } }

function decodeSharedArt() {
  const h = location.hash.replace(/^#/, "");
  if (!h.startsWith("canvas=")) return null;
  try { return decodeURIComponent(escape(atob(decodeURIComponent(h.slice(7))))); }
  catch { return null; }
}

function renderCanvas() {
  stopPlay();
  stopArt();
  traceCtx = null;
  const shared = decodeSharedArt();

  const spellBtns = CANVAS_SPELLS.map((s, i) =>
    `<button class="spell-btn" data-i="${i}">${esc(s.name)}</button>`).join("");

  content.innerHTML = `
    <div class="crumbs">Creative Canvas</div>
    <h1 class="lesson-title">Creative Canvas</h1>
    <p class="lesson-sub">Write real Python that draws. Watch it paint itself, then share your art by link.</p>

    <div class="art-spells"><span class="art-spells-lb">Spells:</span>${spellBtns}</div>

    <div class="art-main">
      <div class="art-stage">
        <canvas id="artCanvas" width="${ART_W}" height="${ART_H}"></canvas>
        <div class="art-scrub">
          <button class="art-ic" id="artReplay" title="Replay">▶</button>
          <input type="range" class="art-range" id="artSlider" min="0" max="0" value="0" />
          <span class="art-count" id="artCount"></span>
        </div>
      </div>
      <div class="art-code">
        <div class="art-ref">
          <b>Pen commands</b>
          <code>forward(d)</code><span>draw forward d steps</span>
          <code>left(deg) / right(deg)</code><span>turn</span>
          <code>pencolor("red")</code><span>or "#ff8800" or (r,g,b)</span>
          <code>width(w)</code><span>line thickness</span>
          <code>circle(r)</code><span>draw a circle</span>
          <code>jump(x, y)</code><span>move without drawing</span>
        </div>
        <div class="pg-head">
          <span class="pg-dots"><i></i><i></i><i></i></span>
          <span class="pg-title">art.py</span>
          <div class="pg-actions">
            <button class="btn ghost" id="artShare">Share</button>
            <button class="btn ghost" id="artPng">PNG</button>
            <button class="btn run" id="artRun">▶ Draw</button>
          </div>
        </div>
        <textarea class="editor art-editor" id="artEditor" spellcheck="false"></textarea>
        <div class="art-status" id="artStatus">Press <b>Draw</b> to run your code.</div>
      </div>
    </div>
  `;

  artCanvas = document.getElementById("artCanvas");
  artCtx = artCanvas.getContext("2d");
  // crisp on high-DPI screens
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  artCanvas.width = ART_W * dpr; artCanvas.height = ART_H * dpr;
  artCanvas.style.width = ART_W + "px"; artCanvas.style.height = ART_H + "px";
  artCtx.scale(dpr, dpr);
  artSegs = []; artTF = null; artCursor = 0;

  const editor = document.getElementById("artEditor");
  editor.value = shared || CANVAS_DEFAULT;
  enableTextareaTabs(editor);

  const runBtn = document.getElementById("artRun");
  const status = document.getElementById("artStatus");
  runBtn.addEventListener("click", () => runArt(editor, runBtn, status));
  editor.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runArt(editor, runBtn, status); }
  });

  content.querySelectorAll(".spell-btn").forEach((b) => {
    b.addEventListener("click", () => {
      editor.value = CANVAS_SPELLS[+b.dataset.i].code;
      runArt(editor, runBtn, status);
    });
  });

  document.getElementById("artReplay").addEventListener("click", () => {
    if (!artSegs.length) return;
    artCursor = 0; clearArt(); playArt();
  });
  document.getElementById("artSlider").addEventListener("input", (e) => {
    stopArt(); artCursor = +e.target.value; drawArtUpto(artCursor);
    document.getElementById("artCount").textContent = `${artCursor} / ${artSegs.length}`;
  });
  document.getElementById("artShare").addEventListener("click", () => shareArt(editor.value));
  document.getElementById("artPng").addEventListener("click", downloadArt);

  // auto-run so the page is never blank
  setTimeout(() => runArt(editor, runBtn, status), 60);

  refreshSidebarState();
  content.scrollTo?.(0, 0);
  window.scrollTo(0, 0);
}

function clearArt() { if (artCtx) artCtx.clearRect(0, 0, ART_W, ART_H); }

function canvasTransform(segs, W, H, pad) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const upd = (x, y) => { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; };
  segs.forEach((s) => { if (s.dot) upd(s.x, s.y); else { upd(s.x1, s.y1); upd(s.x2, s.y2); } });
  if (!isFinite(minX)) { minX = minY = -10; maxX = maxY = 10; }
  const bw = Math.max(1, maxX - minX), bh = Math.max(1, maxY - minY);
  const s = Math.min((W - 2 * pad) / bw, (H - 2 * pad) / bh);
  const midx = (minX + maxX) / 2, midy = (minY + maxY) / 2;
  return { s, fx: (x) => W / 2 + (x - midx) * s, fy: (y) => H / 2 - (y - midy) * s };
}

function drawSeg(s) {
  if (!artTF) return;
  if (s.dot) {
    artCtx.beginPath(); artCtx.fillStyle = s.c;
    artCtx.arc(artTF.fx(s.x), artTF.fy(s.y), Math.max(1.2, s.r * artTF.s), 0, 7); artCtx.fill(); return;
  }
  artCtx.beginPath(); artCtx.strokeStyle = s.c;
  artCtx.lineWidth = Math.max(0.6, Math.min(16, s.w * artTF.s)); artCtx.lineCap = "round";
  artCtx.moveTo(artTF.fx(s.x1), artTF.fy(s.y1)); artCtx.lineTo(artTF.fx(s.x2), artTF.fy(s.y2)); artCtx.stroke();
}

function drawArtUpto(n) {
  clearArt();
  for (let i = 0; i < n && i < artSegs.length; i++) drawSeg(artSegs[i]);
}

function playArt() {
  stopArt();
  const total = artSegs.length;
  const perTick = Math.max(1, Math.ceil(total / 130));
  const slider = document.getElementById("artSlider");
  const count = document.getElementById("artCount");
  if (artCursor >= total) { clearArt(); artCursor = 0; }
  artPlay = setInterval(() => {
    const next = Math.min(total, artCursor + perTick);
    for (let i = artCursor; i < next; i++) drawSeg(artSegs[i]);
    artCursor = next;
    if (slider) slider.value = String(next);
    if (count) count.textContent = `${next} / ${total}`;
    if (next >= total) stopArt();
  }, 16);
}

async function runArt(editor, runBtn, status) {
  stopArt();
  runBtn.disabled = true;
  const label = runBtn.textContent;
  runBtn.textContent = "Drawing…";
  status.innerHTML = "Running your code…";
  try {
    await initPython();
    const res = await runCanvas(editor.value);
    if (res.error) {
      status.innerHTML = `<span class="art-err">${escHtml(res.error)}</span>`;
      artSegs = []; clearArt();
      return;
    }
    artSegs = res.segs || [];
    artTF = canvasTransform(artSegs, ART_W, ART_H, 26);
    artCursor = 0;
    clearArt();
    const slider = document.getElementById("artSlider");
    slider.max = String(artSegs.length); slider.value = "0";
    if (artSegs.length) {
      try { localStorage.setItem("py3d:artist", "1"); } catch {}
      checkBadges();
      status.innerHTML = `Drew <b>${artSegs.length}</b> strokes.${res.truncated ? " (stopped early - lots of drawing!)" : ""} Drag the slider to replay.`;
      playArt();
    } else {
      status.innerHTML = "No strokes - try a command like <code class='say-c'>forward(100)</code>.";
    }
  } catch (e) {
    status.innerHTML = `<span class="art-err">Could not run: ${escHtml(String(e.message || e))}</span>`;
  } finally {
    runBtn.disabled = false; runBtn.textContent = label;
  }
}

function shareArt(code) {
  let link;
  try {
    const b64 = btoa(unescape(encodeURIComponent(code)));
    link = location.origin + location.pathname + "#canvas=" + encodeURIComponent(b64);
  } catch { toast("Could not build a share link.", "level"); return; }
  const done = () => toast("<b>Share link copied</b> - anyone who opens it sees your art.", "xp");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(link).then(done, () => { location.hash = "canvas=" + encodeURIComponent(btoa(unescape(encodeURIComponent(code)))); toast("Link is in your address bar - copy it to share.", "xp"); });
  } else {
    location.hash = link.split("#")[1];
    toast("Link is in your address bar - copy it to share.", "xp");
  }
}

function downloadArt() {
  if (!artCanvas) return;
  const a = document.createElement("a");
  a.download = "python-art.png";
  a.href = artCanvas.toDataURL("image/png");
  a.click();
}

/* ---------- boot ---------- */
function route() {
  const id = currentId();
  if (id === "map") renderMap();
  else if (id === "game") renderGame();
  else if (id === "canvas") renderCanvas();
  else if (reviewBySlug(id)) renderReview(id);
  else if (findRef(id)) renderReference(id);
  else renderLesson(id);
}
window.addEventListener("hashchange", route);

// Learning aid: block copy / cut / paste (and text drag-drop) across the app so
// learners type real code instead of pasting solutions or copying answers out.
// Programmatic clipboard writes (e.g. the canvas "copy link") don't fire these
// user events, so sharing still works.
["copy", "cut", "paste", "dragstart", "drop"].forEach((ev) =>
  document.addEventListener(ev, (e) => { e.preventDefault(); }, true)
);

buildSidebar();
updateProgress();
updateLevelChip();
updateChances();
setInterval(updateChances, 1000); // live hearts + refill countdown
syncJsToggle();

// daily streak + badge catch-up (for progress made before this layer existed)
const streak = touchStreak();
evaluateBadges(gameCtx());
if (streak.isNew && streak.count > 1) {
  setTimeout(() => toast(`<b>${streak.count}-day streak</b> - welcome back.`, "level"), 800);
}

if (!location.hash) location.hash = LESSONS[0].id;
route();

// Warm up Python quietly after the page is idle, so the first Run feels fast.
window.addEventListener("load", () => {
  setTimeout(() => { initPython().catch(() => {}); }, 2500);
});

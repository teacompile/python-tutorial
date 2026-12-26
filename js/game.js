/* ============================================================
   game.js - the game layer: XP, levels, badges, streaks, and
   tracking of passed challenges and correct predictions.
   Pure state + logic. Rendering lives in app.js.
   All progress is stored in localStorage (no backend).
   ============================================================ */

const XP_KEY      = "py3d:xp";          // total XP (number)
const XPDONE_KEY  = "py3d:xpawarded";   // lesson ids already granted completion XP
const BADGE_KEY   = "py3d:badges";      // earned badge ids
const STREAK_KEY  = "py3d:streak";      // { last: "YYYY-MM-DD", count }
const CH_KEY      = "py3d:challenges";  // lesson ids whose challenge is passed
const PRED_KEY    = "py3d:predicts";    // count of correct predictions (number)

/* ---------- tiny localStorage helpers ---------- */
function readJSON(key, fallback) {
  try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); }
  catch { return fallback; }
}
function writeJSON(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }

/* ---------- XP + levels ---------- */
export function getXP() { const n = +localStorage.getItem(XP_KEY); return Number.isFinite(n) ? n : 0; }
function setXP(n) { try { localStorage.setItem(XP_KEY, String(n)); } catch {} }

/** XP needed to *reach* a given level (level 1 = 0 XP). Quadratic curve. */
export function xpForLevel(level) { return 50 * (level - 1) * (level - 1); }
/** The level a given XP total sits at. */
export function levelFor(xp) { return Math.floor(Math.sqrt(Math.max(0, xp) / 50)) + 1; }

/** Rich info for the level bar. */
export function levelInfo() {
  const xp = getXP();
  const level = levelFor(xp);
  const base = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const span = Math.max(1, next - base);
  const into = xp - base;
  return { xp, level, into, span, toNext: next - xp, pct: Math.min(100, Math.round((into / span) * 100)) };
}

/** Add XP. Returns { gained, levelsUp, level }. */
export function addXP(amount) {
  const before = levelFor(getXP());
  const total = getXP() + amount;
  setXP(total);
  const after = levelFor(total);
  return { gained: amount, levelsUp: Math.max(0, after - before), level: after };
}

/**
 * Claim the one-time completion reward for a lesson. Does NOT add XP itself -
 * it only records that the reward was claimed and returns the amount, so the
 * caller adds the XP (and shows one toast). Returns 0 if already claimed.
 */
export function claimLessonReward(id, amount = 20) {
  const got = new Set(readJSON(XPDONE_KEY, []));
  if (got.has(id)) return 0;
  got.add(id); writeJSON(XPDONE_KEY, [...got]);
  return amount;
}

/* ---------- challenges passed ---------- */
export function getPassedChallenges() { return new Set(readJSON(CH_KEY, [])); }
export function isChallengePassed(id) { return getPassedChallenges().has(id); }
/** Mark a challenge passed. Returns true the first time (so caller can award XP). */
export function markChallengePassed(id) {
  const set = getPassedChallenges();
  if (set.has(id)) return false;
  set.add(id); writeJSON(CH_KEY, [...set]);
  return true;
}

/* ---------- chances (hearts): attempts that renew over time ----------
   A failed challenge submission costs one chance. When they run out you
   wait for them to refill - time renews them, never XP. */
const CHANCE_KEY = "py3d:chances";
export const CHANCES_MAX = 5;
export const CHANCE_REFILL_MS = 5 * 60 * 1000; // one chance every 5 minutes

function readChances() {
  let o;
  try { o = JSON.parse(localStorage.getItem(CHANCE_KEY)); } catch {}
  if (!o || typeof o.n !== "number" || typeof o.ts !== "number") o = { n: CHANCES_MAX, ts: Date.now() };
  return o;
}
function writeChances(o) { try { localStorage.setItem(CHANCE_KEY, JSON.stringify(o)); } catch {} }

/** Current chances after applying any time-based refills. { n, max, nextMs }. */
export function getChances() {
  const o = readChances();
  if (o.n >= CHANCES_MAX) return { n: CHANCES_MAX, max: CHANCES_MAX, nextMs: 0 };
  const elapsed = Date.now() - o.ts;
  const gained = Math.floor(elapsed / CHANCE_REFILL_MS);
  if (gained > 0) {
    o.n = Math.min(CHANCES_MAX, o.n + gained);
    o.ts = o.n >= CHANCES_MAX ? Date.now() : o.ts + gained * CHANCE_REFILL_MS;
    writeChances(o);
  }
  const nextMs = o.n >= CHANCES_MAX ? 0 : CHANCE_REFILL_MS - (Date.now() - o.ts);
  return { n: o.n, max: CHANCES_MAX, nextMs: Math.max(0, nextMs) };
}

/** Spend one chance (on a failed attempt). Returns the new state. */
export function spendChance() {
  getChances();            // apply refills + normalise first
  const o = readChances();
  const wasFull = o.n >= CHANCES_MAX;
  o.n = Math.max(0, o.n - 1);
  if (wasFull) o.ts = Date.now();   // start the refill clock now that we dropped below full
  writeChances(o);
  return getChances();
}

/* ---------- quiz state: "passed" or "locked" (must do the practical) ----------
   Persisted so that failing the quiz can't be undone by revisiting the lesson -
   the only way out of "locked" is to solve the concept-clearing practical. */
const QUIZ_STATE_KEY = "py3d:quizstate";
function readQuizState() {
  try { return JSON.parse(localStorage.getItem(QUIZ_STATE_KEY) || "{}") || {}; }
  catch { return {}; }
}
export function getQuizState(id) {
  // only the practical "locked" gate is honored; stale "passed" values (written
  // by older builds) are ignored, so a quiz is passed only when the lesson is done
  const v = readQuizState()[id];
  return v === "locked" ? v : null;
}
export function setQuizState(id, state) {
  const m = readQuizState();
  if (state) m[id] = state;
  else delete m[id];   // clearing a lock after the practical re-opens the quiz
  try { localStorage.setItem(QUIZ_STATE_KEY, JSON.stringify(m)); } catch {}
}

/* ---------- predictions ---------- */
export function getPredicts() { const n = +localStorage.getItem(PRED_KEY); return Number.isFinite(n) ? n : 0; }
export function addPredict() { const n = getPredicts() + 1; try { localStorage.setItem(PRED_KEY, String(n)); } catch {} return n; }

/* ---------- daily streak ---------- */
function today() { return new Date().toISOString().slice(0, 10); }
/** Call once per session on load. Returns { count, isNew }. */
export function touchStreak() {
  const s = readJSON(STREAK_KEY, { last: null, count: 0 });
  const t = today();
  if (s.last === t) return { count: s.count || 1, isNew: false };
  const yesterday = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  const count = s.last === yesterday ? (s.count || 0) + 1 : 1;
  writeJSON(STREAK_KEY, { last: t, count });
  return { count, isNew: true };
}
export function getStreak() { return readJSON(STREAK_KEY, { last: null, count: 0 }).count || 0; }

/* ---------- badges ---------- */
export const BADGES = [
  { id: "first-steps",  name: "First Steps",   desc: "Complete your first lesson",        test: (c) => c.done.size >= 1 },
  { id: "grounded",     name: "Grounded",      desc: "Finish all of Core Basics",         test: (c) => ["variables","datatypes","strings","numbers","booleans"].every((id) => c.done.has(id)) },
  { id: "collector",    name: "Collector",     desc: "Clear lists, tuples/sets and dicts",test: (c) => ["lists","tuples_sets","dicts"].every((id) => c.done.has(id)) },
  { id: "loop-master",  name: "Loop Master",   desc: "Clear the Loops lesson",            test: (c) => c.done.has("loops") },
  { id: "architect",   name: "Architect",     desc: "Clear Classes & objects",           test: (c) => c.done.has("classes") },
  { id: "challenger",   name: "Challenger",    desc: "Pass 3 coding challenges",          test: (c) => c.challenges.size >= 3 },
  { id: "code-warrior", name: "Code Warrior",  desc: "Pass 10 coding challenges",         test: (c) => c.challenges.size >= 10 },
  { id: "artist",       name: "Artist",        desc: "Make art in the Creative Canvas",     test: (c) => !!c.artist },
  { id: "explorer",     name: "Explorer",      desc: "Clear a Python Quest level",         test: (c) => (c.quest || 0) >= 1 },
  { id: "pathfinder",   name: "Pathfinder",    desc: "Clear every Python Quest level",      test: (c) => (c.quest || 0) >= (c.questTotal || 99) },
  { id: "sharp-eye",    name: "Sharp Eye",     desc: "Make 10 correct predictions",       test: (c) => c.predicts >= 10 },
  { id: "mind-reader",  name: "Mind Reader",   desc: "Make 30 correct predictions",       test: (c) => c.predicts >= 30 },
  { id: "halfway",      name: "Halfway There", desc: "Complete half the course",          test: (c) => c.done.size >= Math.ceil(c.total / 2) },
  { id: "quiz-whiz",    name: "Quiz Whiz",     desc: "Pass 3 session reviews",             test: (c) => (c.reviews || 0) >= 3 },
  { id: "scholar",      name: "Scholar",       desc: "Pass every session review",          test: (c) => c.reviewsTotal > 0 && (c.reviews || 0) >= c.reviewsTotal },
  { id: "pythonista",   name: "Pythonista",    desc: "Complete every lesson",             test: (c) => c.total > 0 && c.done.size >= c.total },
];

export function getEarnedBadges() { return new Set(readJSON(BADGE_KEY, [])); }

/**
 * Evaluate badge rules against the current game context and persist any new
 * ones. Returns the array of *newly* earned badge objects (for toasts).
 * ctx: { done:Set, challenges:Set, predicts:number, total:number }
 */
export function evaluateBadges(ctx) {
  const earned = getEarnedBadges();
  const fresh = [];
  for (const b of BADGES) {
    if (!earned.has(b.id) && b.test(ctx)) { earned.add(b.id); fresh.push(b); }
  }
  if (fresh.length) writeJSON(BADGE_KEY, [...earned]);
  return fresh;
}

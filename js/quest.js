/* ============================================================
   quest.js - "Python Quest: the Grid" level data + progress.
   The explorer is driven by REAL Python the learner writes:
     move()        step forward one tile
     turn_left()   rotate 90 degrees left
     turn_right()  rotate 90 degrees right
     can_move()    True if the tile ahead is open (sensing)
     at_goal()     True when standing on the flag
   Grid coords: x = column (0..w-1), y = row (0..h-1), y grows downward.
   ============================================================ */

export const QUEST_LEVELS = [
  {
    id: 1,
    name: "First Steps",
    teaches: "Commands run top to bottom",
    w: 5, h: 1, start: [0, 0], dir: "E", goal: [4, 0], walls: [], gems: [], budget: 40,
    xp: 30,
    brief: `Guide the explorer to the <b>flag</b>. Each <code class="inline">move()</code> steps
      one tile forward. The explorer faces <b>east</b> (right). You need four steps.`,
    starter: `# Each line runs in order, top to bottom.\nmove()\nmove()\n# add the rest...\n`,
  },
  {
    id: 2,
    name: "Around the Corner",
    teaches: "Turning changes direction",
    w: 4, h: 4, start: [0, 0], dir: "E", goal: [3, 3], walls: [], gems: [], budget: 40,
    xp: 40,
    brief: `The flag is in the far corner. Move east to the edge, then
      <code class="inline">turn_right()</code> to face <b>down</b>, and keep moving.`,
    starter: `move()\nmove()\nmove()\nturn_right()   # now facing down\n# keep going...\n`,
  },
  {
    id: 3,
    name: "The Long Hall",
    teaches: "Loops repeat work",
    w: 8, h: 1, start: [0, 0], dir: "E", goal: [7, 0], walls: [], gems: [], budget: 40,
    xp: 50,
    brief: `Seven tiles to the flag. Instead of typing <code class="inline">move()</code> seven
      times, use a <b>loop</b>: <code class="inline">for step in range(7):</code>.`,
    starter: `for step in range(7):\n    move()\n`,
  },
  {
    id: 4,
    name: "Gem Run",
    teaches: "Loop until a condition",
    w: 6, h: 1, start: [0, 0], dir: "E", goal: [5, 0], walls: [], gems: [[2, 0], [4, 0]], budget: 40,
    xp: 60,
    brief: `Collect <b>both gems</b> on your way to the flag - just walk over them. Try a
      <code class="inline">while</code> loop that runs until <code class="inline">at_goal()</code>
      is true.`,
    starter: `while not at_goal():\n    move()\n`,
  },
  {
    id: 5,
    name: "Feel the Walls",
    teaches: "Sensing with if / else",
    w: 5, h: 5, start: [0, 0], dir: "E", goal: [4, 4],
    // open path is an L-corridor: the top row and the right-hand column.
    walls: [
      [0, 1], [1, 1], [2, 1], [3, 1],
      [0, 2], [1, 2], [2, 2], [3, 2],
      [0, 3], [1, 3], [2, 3], [3, 3],
      [0, 4], [1, 4], [2, 4], [3, 4],
    ],
    gems: [], budget: 80, xp: 80,
    brief: `Walls block the way. <code class="inline">can_move()</code> tells you if the tile
      ahead is open. Keep going while you can; when you hit a wall,
      <code class="inline">turn_right()</code>. Loop until you reach the flag.`,
    starter: `while not at_goal():\n    if can_move():\n        move()\n    else:\n        turn_right()\n`,
  },
];

/* ---------- progress (highest level cleared) ---------- */
const QUEST_KEY = "py3d:quest";
export function getQuestCleared() {
  const n = +localStorage.getItem(QUEST_KEY);
  return Number.isFinite(n) ? n : 0;
}
/** Record that `level` is cleared. Returns true the first time (for XP). */
export function clearQuestLevel(level) {
  if (level <= getQuestCleared()) return false;
  try { localStorage.setItem(QUEST_KEY, String(level)); } catch {}
  return true;
}

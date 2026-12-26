# Python in 3D

A free, interactive course that teaches Python from **absolute beginner to intermediate** — by letting you **run real Python in your browser** and **watch your code execute line by line**, with every variable and value shown as it happens.

**▶ Live:** https://teacompile.github.io/python-tutorial/

![Python 3](https://img.shields.io/badge/Python-3-blue) ![No setup](https://img.shields.io/badge/no%20setup-100%25-brightgreen) ![Runs in browser](https://img.shields.io/badge/runs%20in-your%20browser-orange)

No installs, no accounts, no setup. Open the site and start writing Python.

---

## What's inside

- **27 lessons** across **8 sections**, from your first `print()` to decorators, generators, and context managers.
- **Real Python**, everywhere — powered by [Pyodide](https://pyodide.org) (CPython compiled to WebAssembly). Edit it, run it, break it, fix it.
- **A step-by-step execution trace** — press run and watch your program advance one line at a time, with a live **Memory** panel showing each variable, and the output building up beside it.
- **Predict mode** — guess each value *before* it's revealed, so you're thinking, not just reading.
- **Graded coding challenges** (20 of them) with **Socratic hints** that nudge you toward the answer instead of handing it over.
- **Applied end-of-section reviews** — questions that ask what it *takes* to answer, not just recall.
- **Concept-clearing practicals** — miss a quiz and you solve a small hands-on task that locks the idea in before you move on.
- **A reference "Python Journey"** — 23 connected pages that go from the plain-English words to shipping real software, each with a *"In the real world"* note on where the idea actually shows up.
- **Two things to play with:** **Python Quest** (write real Python to move an explorer across a grid) and the **Creative Canvas** (turtle-style drawing you can animate and share by link).
- **Light progress layer** — XP, levels, badges, and a daily streak, all saved in your browser (`localStorage`). Nothing leaves your machine.
- **For people coming from JavaScript** — a toggle shows side-by-side JS comparisons.
- **Dark / light themes** and keyboard-friendly (`Ctrl` / `Cmd` + `Enter` runs code).

## The curriculum

| # | Section | You'll learn |
|---|---------|--------------|
| 1 | **Getting Started** | Output and `print()` |
| 2 | **Core Basics** | Variables, data types, strings, numbers, booleans |
| 3 | **Collections** | Lists, tuples & sets, dictionaries |
| 4 | **Control Flow** | `if` / `elif` / `else`, loops |
| 5 | **Functions & Beyond** | Functions, comprehensions, errors, classes & objects |
| 6 | **Capstone** | A small project that ties it together |
| 7 | **Intermediate → Advanced** | Comprehensions in depth, `map`/`filter`/`sorted`/`lambda`, `*args`/`**kwargs`, generators, exceptions done right |
| 8 | **Advanced → Master** | Closures, decorators, context managers, and more |

Each lesson unlocks the next once you complete it, so the path stays in order.

## Wonderful ways to keep learning Python

The course gives you a solid spine; these are the resources worth reading alongside it and after it.

**Start here — free, beginner-friendly**
- [The Official Python Tutorial](https://docs.python.org/3/tutorial/) — the canonical first read, straight from the source.
- [Automate the Boring Stuff with Python](https://automatetheboringstuff.com/) — Al Sweigart. Practical, project-driven, free to read online.
- [Python for Everybody](https://www.py4e.com/) — Dr. Charles Severance's gentle, hugely popular course (free book + videos).
- [Think Python, 2e](https://greenteapress.com/wp/think-python-2e/) — Allen B. Downey. A clear computer-science-flavored intro, free online.
- [A Byte of Python](https://python.swaroopch.com/) — Swaroop C. H. Short, friendly, free.

**Go deeper — intermediate to advanced**
- [Real Python](https://realpython.com/) — a huge library of well-edited tutorials on nearly every topic.
- [Fluent Python, 2e](https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/) — Luciano Ramalho. The book that turns "I know Python" into "I understand Python."
- [The Hitchhiker's Guide to Python](https://docs.python-guide.org/) — opinionated best practices for writing and shipping real code.
- [Python Module of the Week (PyMOTW-3)](https://pymotw.com/3/) — a guided tour of the standard library, one module at a time.

**Practice until it's muscle memory**
- [Exercism — Python track](https://exercism.org/tracks/python) — bite-size exercises with real mentor feedback, free.
- [Advent of Code](https://adventofcode.com/) — a yearly set of delightful puzzles; great for building fluency.
- [Codewars](https://www.codewars.com/) · [Project Euler](https://projecteuler.net/) — kata and math-flavored challenges.

**Keep nearby — reference & style**
- [Python documentation](https://docs.python.org/3/) — the standard library reference you'll return to forever.
- [PEP 8](https://peps.python.org/pep-0008/) — the style guide every Python team follows.
- [The Zen of Python (PEP 20)](https://peps.python.org/pep-0020/) — the philosophy, in 19 lines (`import this`).

**Watch**
- [Corey Schafer](https://www.youtube.com/@coreyms) — superb, clear tutorials for every level.
- [mCoding](https://www.youtube.com/@mCoding) · [ArjanCodes](https://www.youtube.com/@ArjanCodes) — sharp takes on writing idiomatic, well-designed Python.

## Built with

Open-source shoulders: **[Pyodide](https://pyodide.org)** (CPython → WebAssembly) and **[CPython](https://www.python.org/)** itself. The whole app is a plain static site — HTML, CSS, and vanilla JavaScript ES modules — with **no build step and no backend**. Pyodide loads from a CDN, so the files it hosts are tiny.

## Make it your own

All the course content is **data**, so adding or editing lessons is just editing an array — open [`js/lessons.js`](js/lessons.js) and add an object to `LESSONS`:

```js
{
  id: "my-topic",          // unique, used in the URL hash (#my-topic)
  section: "Core Basics",  // grouping in the sidebar
  nav: "My topic",         // sidebar label
  title: "My topic",
  sub: "One-line summary.",
  body: `<p>Explanation HTML…</p>`,
  code: `print("starter code")`,
  task: `What the learner should try.`,
}
```

Challenges, quizzes, reviews, the reference pages, and the games each live in their own data file under [`js/`](js/) — change the content without touching the engine.

---

Made for learners. Fork it, remix it, teach with it.

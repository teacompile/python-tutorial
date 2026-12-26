# 🐍 Python in 3D

A free, interactive course that teaches Python from **absolute beginner to intermediate** —
by letting you **run real Python in the browser** and **see the core ideas as interactive 3D models**.

Built as a plain static site (HTML + CSS + vanilla JS). No build step, no backend.
Perfect for **GitHub Pages**.

![badge](https://img.shields.io/badge/Python-3-blue) ![badge](https://img.shields.io/badge/no%20setup-100%25-brightgreen)

## ✨ What's inside

- **17 lessons** across 6 sections: Getting Started → Core Basics → Collections → Control Flow → Functions & Beyond → Capstone.
- **Real Python** in every lesson via [Pyodide](https://pyodide.org) (CPython compiled to WebAssembly). Edit, run, break, fix.
- **Interactive 3D visualizations** via [Three.js](https://threejs.org): variables as labelled boxes, lists as indexed cubes, dictionaries as key→value links, loops with a stepping pointer, functions as machines, classes as blueprints, and more. Drag to rotate, scroll to zoom.
- **Progress tracking** saved in your browser (`localStorage`).
- Responsive, dark, keyboard-friendly (`Ctrl/Cmd + Enter` runs code).

Both Pyodide and Three.js load from a CDN, so the only files you host are tiny.

## 🚀 Host it on GitHub Pages (2 minutes)

1. Create a new repository on GitHub (e.g. `python-in-3d`).
2. Push these files to it:
   ```bash
   cd python            # this folder
   git init
   git add .
   git commit -m "Python in 3D — interactive course"
   git branch -M main
   git remote add origin https://github.com/<your-username>/python-in-3d.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: `Deploy from a branch`**,
   pick **`main`** / **`/ (root)`**, Save.
4. Wait ~1 minute. Your site is live at
   `https://<your-username>.github.io/python-in-3d/`

That's it. (The included `.nojekyll` file tells GitHub Pages to serve everything as-is.)

## 🧪 Run it locally

The site uses ES modules, so open it through a tiny web server (not `file://`):

```bash
cd python
python3 -m http.server 8000
# then visit http://localhost:8000
```

## 🗂 Project structure

```
python/
├── index.html          # app shell
├── .nojekyll           # let GitHub Pages serve js/ untouched
├── css/
│   └── styles.css
└── js/
    ├── app.js          # UI, routing, playground wiring, progress
    ├── lessons.js      # ← all course content lives here (easy to edit!)
    ├── python.js       # Pyodide loader + stdout/stderr capture
    └── three-viz.js    # the 3D scenes (one per concept)
```

## ✏️ Add or edit lessons

All content is data. Open [`js/lessons.js`](js/lessons.js) and add an object to the `LESSONS`
array:

```js
{
  id: "my-topic",            // unique, used in the URL (#my-topic)
  section: "Core Basics",    // grouping in the sidebar
  nav: "My topic",           // sidebar label
  title: "My topic — a headline",
  sub: "One-line summary.",
  viz: "list",               // hero|variable|datatypes|list|dict|loop|conditional|function|class
  body: `<p>Explanation HTML…</p>`,
  code: `print("starter code")`,
  task: `What the learner should try.`
}
```

To add a **new 3D scene**, add a builder to the `BUILDERS` map in
[`js/three-viz.js`](js/three-viz.js) and reference its key from a lesson's `viz`.

## 📚 Credits & where to go next

The curriculum distills the approach of the best free Python resources — *Python for Everybody*,
*Automate the Boring Stuff*, *Think Python*, the official Python Tutorial, Real Python, and Exercism.
Links to all of them appear in the final lesson.

Runs on open-source shoulders: **Pyodide**, **Three.js**, **CPython**.

---

Made for learners. Fork it, remix it, teach with it.

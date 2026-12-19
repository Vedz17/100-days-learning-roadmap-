# System Design & Agentic AI Roadmap Tracker

A clean, local-first static web app for tracking a **100-Day System Design** roadmap alongside a **42-Day Python & Agentic AI** plan—built with pure HTML5, CSS3, and Vanilla JavaScript (zero backend, zero build step).

**Live Demo:** https://vedz17.github.io/100-days-learning-roadmap-/

---

## Features

- **Two Independent Tracks**
  - **System Design (100 Days):** 7 phases covering Padho with Pratyush (Ep 1–13), `roadmap.sh` architecture/resilience/data/messaging/observability topics, 21 real-world HLD case studies, AI System Design, 4 timed mocks, and every 7th day as a Sunday Revision Day.
  - **Python & Agentic AI Plan (42 Days):** 4 phases covering Python Bridge (No AI), Andrew Ng's Agentic AI Course, a Week 4 framework-free build, and the Google × Kaggle 5-Day AI Agents Intensive.
- **Dynamic Progress Dashboard**
  - Real-time completion percentage (`Completed / Total`) that automatically recalculates whenever custom topics are added or deleted.
  - Tracks `Completed / Total`, `Current Streak`, `Phase Progress`, and `Custom Topics Added`.
- **Collapsible Phases & Instant Filtering**
  - Phase-wise accordions with mini progress bars and direct course links (`DeepLearning.AI` & `Kaggle`).
  - Filter by `All`, `Pending`, `Completed`, `Revision Days`, or `Custom Added`, plus instant keyword search across titles, tasks, sources, and notes.
- **Interactive Topic Cards & Auto-Saving Notes**
  - Animated completion checkboxes, Day/Week/Source badges, and expandable **Notes & What I Did** drawers that auto-save to `localStorage`.
- **Custom Topics & Daily Logs**
  - Add, edit, and delete custom topics in any phase or under `Custom / Extra Practice`.
- **Cross-Device Sync & Export**
  - **Copy Backup Code** / **Restore from Code** (UTF-8 safe Base64 state export/import for syncing between laptop and phone).
  - **Export JSON** & **Export CSV** downloads, plus **Reset Progress** with confirmation.
- **Dark & Light Themes**
  - Obsidian dark mode by default with a one-click Light/Dark theme toggle.

---

## Project Structure

```text
├── index.html   # App layout, sticky dashboard, filters, and modals
├── style.css    # Obsidian dark-first theme, light mode, and responsive styles
├── data.js      # Structured 100-day System Design & 42-day Python/Agentic AI data
├── app.js       # State management, localStorage persistence, filters, and backup/export
└── README.md    # Project documentation
```

---

## Running Locally

No installation or build tools required—just open `index.html` in any modern browser, or serve it with a simple static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

---

## Privacy & Persistence

All progress, notes, custom topics, active tab, and theme preferences are stored locally in your browser's `localStorage` (`roadmap_tracker_v1`). Use **Copy Backup Code** in the bottom bar to move or back up your progress across devices.

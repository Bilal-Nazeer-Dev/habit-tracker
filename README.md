# 🎯 Habit Tracker with Weekly Streaks

A polished single-page habit tracker built with **React + Vite + plain CSS**. Track daily habits, view weekly progress in a grid layout, and build consistency with streak counters.

🔗 **Live Demo:** [https://habit-tracker-beta-six-16.vercel.app](https://habit-tracker-beta-six-16.vercel.app/)

![React](https://img.shields.io/badge/React-18-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite)
![CSS](https://img.shields.io/badge/CSS-Plain-264de4?logo=css3)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-000?logo=vercel)](https://habit-tracker-beta-six-16.vercel.app/)

---

## ✨ Features

- **Add / Rename / Delete** habits
- **Weekly grid** — habits as rows, 7 days (Mon–Sun) as columns
- **Toggleable checkmarks** for each day
- **Today's column** visually highlighted
- **Current streak counter** beside each habit
- **Week navigation** — previous / next / jump to current week
- **Historical data** — past weeks preserve checkmarks
- **localStorage persistence** — survives full page reload
- **Empty state** with guidance when no habits exist
- **Responsive** — works from 360px mobile to 1440px desktop
- **Accessible** — aria-labels, keyboard focus states, good contrast

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (comes with Node.js)

### Install & Run

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🏗 Project Structure

```
Habit-tracker/
├── package.json          # Dependencies & scripts
├── vite.config.js        # Vite configuration
├── index.html            # HTML entry point
├── src/
│   ├── main.jsx          # React entry point
│   ├── App.jsx           # Main application component
│   └── styles.css        # All styles (plain CSS)
├── README.md             # This file
└── ANSWERS.md            # Assessment answers
```

---

## 📝 License

MIT

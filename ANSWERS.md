# ANSWERS — Habit Tracker with Weekly Streaks

---

## 1. How to Run

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (default: `http://localhost:5173`).  
For a production build: `npm run build && npm run preview`.

---

## 2. Stack & Design Choices

### Stack

| Layer     | Choice     | Reason |
|-----------|------------|--------|
| Framework | **React 18** | Component-driven architecture makes it easy to manage interactive UI state (toggles, inline editing, navigation) with hooks. React's declarative model keeps the habit grid, streak logic, and persistence cleanly separated. |
| Bundler   | **Vite 6**   | Near-instant HMR and zero-config setup. Starts in under a second vs. CRA's 10+ second cold starts. |
| Styling   | **Plain CSS** | Full control with CSS custom properties for theming. No build-time dependency. Responsive breakpoints and animations are straightforward in vanilla CSS. |

### Key design decisions

- **Monday as week start** — Most professional and international calendars (ISO 8601) use Monday as the first day of the week. This groups weekdays together and places the weekend at the end, which is more intuitive for tracking daily habits.

- **Today's column highlighted** — A subtle purple background on today's column gives immediate visual context. Users can see "where they are" in the week at a glance without reading dates.

- **Streak logic** — The current streak counts consecutive completed days going backwards from the most recent day:
  - If **today is checked**, streak counts today + all consecutive completed days before it.
  - If **today is unchecked**, streak counts consecutive completed days ending at yesterday.
  - This avoids penalizing users who haven't yet completed today's habit.

- **Week offset navigation** — Instead of storing full date objects for navigation, we use a simple integer offset from the current week's Monday. This makes "jump to today" trivial (`offset = 0`) and avoids timezone edge cases.

- **localStorage persistence** — Habits and completions are stored as JSON under separate keys (`ht_habits`, `ht_comp`). Each `useEffect` syncs state → storage on change. Completions are stored as `{ habitId: { "YYYY-MM-DD": true } }`, which is sparse and efficient.

- **Dark theme** — Chosen for a modern, professional feel. Uses CSS custom properties for consistent theming with carefully selected color contrasts.

---

## 3. Responsive & Accessibility

### Responsive Design

| Viewport | Behavior |
|----------|----------|
| **360px (mobile)** | Header stacks vertically. Week navigation wraps to two rows. The habit grid scrolls horizontally inside a container with `-webkit-overflow-scrolling: touch`. Action buttons are always visible (no hover needed). Font size scales down slightly. |
| **768px (tablet)** | "Add Habit" button text hides; icon remains. Grid column widths reduce. Habit name column narrows. |
| **1440px+ (desktop)** | Clean dashboard layout. Wider grid columns (80px day cells). More generous spacing. Full "Add Habit" label visible. |

The grid uses `min-width: 640px` on the table so it never collapses — it scrolls horizontally on narrow viewports. This preserves the 7-column structure at all sizes.

### Accessibility

- **`aria-label`** on every interactive element:
  - Checkmark buttons: `"Mark [habit name] as complete for [full day name], [date]"`
  - Navigation buttons: `"Previous week"`, `"Next week"`, `"Go to current week"`
  - Add / rename / delete: descriptive labels including the habit name
- **`aria-hidden="true"`** on decorative icons (emojis, SVGs)
- **Visible keyboard focus states**: All buttons and inputs show a purple outline with glow (`outline: 2px solid var(--accent)` + `box-shadow`) on `:focus-visible`
- **Color contrast**: Text uses `#f1f5f9` on dark backgrounds — WCAG AAA compliant. The green checkmark (#22c55e on white) passes AA. The accent purple (#7c3aed) is used for interactive highlights, not for essential text.
- **Semantic HTML**: `<header>`, `<main>`, `<nav>`, `<footer>`, `<table>` with `role="grid"`, `<form>` for habit input
- **Region labeling**: Grid scroll area has `role="region"` and `aria-label`
- **Unique IDs**: All interactive elements have unique, descriptive `id` attributes for testing

---

## 4. AI Usage

AI (Claude) was used as a pair-programming partner throughout this project:

- **Architecture planning** — Discussed data structure design (sparse completion map, week offset vs. date storage) and component layout before writing code.
- **Code generation** — AI generated the initial implementation of all files: `App.jsx`, `styles.css`, `main.jsx`, and configuration files. Each file was reviewed and refined.
- **Streak logic** — The streak algorithm was designed collaboratively. We discussed edge cases (today unchecked, habit created mid-week, no completions) and iterated on the logic.
- **CSS design system** — AI created the dark theme with custom properties, responsive breakpoints, and animations. Visual polish (glassmorphism, gradients, micro-animations) was guided by design principles.
- **Accessibility** — AI ensured aria-labels were descriptive and context-specific, focus states were visible, and color contrast met WCAG guidelines.
- **Documentation** — README and this ANSWERS file were drafted by AI and reviewed for accuracy.

All generated code was reviewed, tested, and validated to ensure correctness before submission.

---

## 5. Honest Gap

### What was skipped

- **Unit tests** — No test files (Jest, React Testing Library) were added. In a production project, I would test streak calculation logic, localStorage persistence, and component interactions.
- **Drag-and-drop reordering** — Habits are listed in creation order. Drag-to-reorder would improve UX for users with many habits.
- **Data export/import** — No way to back up or transfer data between devices. localStorage is browser-specific.
- **Undo on delete** — Deleting a habit is immediate and irreversible. A toast with "Undo" would be safer.
- **Animations on row add/remove** — New habits appear instantly. CSS transitions on list changes (e.g., `layout` animations or `Framer Motion`) would feel smoother.
- **PWA support** — No service worker or manifest. Adding offline support would make it a true mobile-installable app.

### One honest improvement for the future

**Weekly/monthly analytics view.** Currently the app shows one week at a time. A chart or heatmap showing completion rates over weeks or months would give users real motivation. Seeing a visual "wall of green" (similar to GitHub's contribution graph) reinforces the habit loop much more powerfully than a single streak number. This would be my first addition in a v2.

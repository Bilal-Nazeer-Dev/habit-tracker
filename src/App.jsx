import { useState, useEffect, useRef } from 'react';

/* ─── Utilities ─── */
const genId = () => Math.random().toString(36).slice(2, 12);

const fmt = (d) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const getMonday = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const dow = d.getDay();
  d.setDate(d.getDate() - (dow === 0 ? 6 : dow - 1));
  return d;
};

const weekDaysFrom = (mon) =>
  Array.from({ length: 7 }, (_, i) => {
    const d = new Date(mon);
    d.setDate(d.getDate() + i);
    return d;
  });

const DAY = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAYF = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const load = (key, fb) => {
  try {
    const d = localStorage.getItem(key);
    return d ? JSON.parse(d) : fb;
  } catch {
    return fb;
  }
};

/* ─── App ─── */
export default function App() {
  const [habits, setHabits] = useState(() => load('ht_habits', []));
  const [completions, setCompletions] = useState(() => load('ht_comp', {}));
  const [weekOffset, setWeekOffset] = useState(0);
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null);
  const [editVal, setEditVal] = useState('');
  const [theme, setTheme] = useState(() => load('ht_theme', 'dark'));
  const inputRef = useRef(null);
  const editRef = useRef(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = fmt(today);
  const thisMon = getMonday(today);
  const curMon = new Date(thisMon);
  curMon.setDate(curMon.getDate() + weekOffset * 7);
  const days = weekDaysFrom(curMon);
  const isCurWeek = weekOffset === 0;

  /* Persist */
  useEffect(() => { localStorage.setItem('ht_habits', JSON.stringify(habits)); }, [habits]);
  useEffect(() => { localStorage.setItem('ht_comp', JSON.stringify(completions)); }, [completions]);
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ht_theme', JSON.stringify(theme));
  }, [theme]);
  useEffect(() => {
    if (editId && editRef.current) { editRef.current.focus(); editRef.current.select(); }
  }, [editId]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  /* Handlers */
  const addHabit = (e) => {
    e.preventDefault();
    const name = input.trim();
    if (!name) return;
    setHabits((p) => [...p, { id: genId(), name }]);
    setInput('');
    inputRef.current?.focus();
  };

  const deleteHabit = (id) => {
    setHabits((p) => p.filter((h) => h.id !== id));
    setCompletions((p) => { const n = { ...p }; delete n[id]; return n; });
  };

  const startRename = (h) => { setEditId(h.id); setEditVal(h.name); };
  const saveRename = () => {
    const n = editVal.trim();
    if (n) setHabits((p) => p.map((h) => (h.id === editId ? { ...h, name: n } : h)));
    setEditId(null);
  };
  const renameKey = (e) => {
    if (e.key === 'Enter') saveRename();
    if (e.key === 'Escape') setEditId(null);
  };

  const toggle = (hid, ds) => {
    setCompletions((p) => {
      const hd = { ...(p[hid] || {}) };
      if (hd[ds]) delete hd[ds]; else hd[ds] = true;
      return { ...p, [hid]: hd };
    });
  };

  const streak = (hid) => {
    const hd = completions[hid] || {};
    let count = 0;
    const d = new Date(today);
    if (!hd[todayStr]) d.setDate(d.getDate() - 1);
    while (hd[fmt(d)]) { count++; d.setDate(d.getDate() - 1); }
    return count;
  };

  const weekLabel = () => {
    const s = days[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const e = days[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return `${s} – ${e}`;
  };

  const isToday = (d) => fmt(d) === todayStr;

  /* Completion stats */
  const totalCells = habits.length * 7;
  const checkedCells = habits.reduce((sum, h) => {
    const hd = completions[h.id] || {};
    return sum + days.filter((d) => hd[fmt(d)]).length;
  }, 0);
  const pct = totalCells > 0 ? Math.round((checkedCells / totalCells) * 100) : 0;

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-icon" aria-hidden="true">🎯</span>
            <div>
              <h1 className="brand-title">Habit Tracker</h1>
              <p className="brand-sub">Build consistency, one day at a time</p>
            </div>
          </div>
          <div className="header-right">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              id="theme-toggle-btn"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <svg className="theme-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="2"/>
                  <path d="M10 1v2M10 17v2M1 10h2M17 10h2M4.22 4.22l1.42 1.42M14.36 14.36l1.42 1.42M4.22 15.78l1.42-1.42M14.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              ) : (
                <svg className="theme-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M17.39 13.35A8 8 0 016.65 2.61a8 8 0 1010.74 10.74z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
            {habits.length > 0 && (
              <div className="header-stat">
                <span className="stat-pct">{pct}%</span>
                <span className="stat-label">this week</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="main">
        {/* Add Form */}
        <form className="add-form" onSubmit={addHabit}>
          <input
            ref={inputRef}
            id="new-habit-input"
            className="add-input"
            type="text"
            placeholder="e.g. Read for 30 minutes..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="New habit name"
          />
          <button type="submit" className="add-btn" id="add-habit-btn" aria-label="Add habit">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>
            <span>Add Habit</span>
          </button>
        </form>

        {/* Week Nav */}
        <nav className="week-nav" aria-label="Week navigation">
          <button className="nav-btn" id="prev-week-btn" onClick={() => setWeekOffset((o) => o - 1)} aria-label="Previous week">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span>Prev</span>
          </button>
          <div className="week-center">
            <span className="week-range">{weekLabel()}</span>
            {isCurWeek && <span className="cur-badge">Current Week</span>}
          </div>
          <button className="nav-btn" id="next-week-btn" onClick={() => setWeekOffset((o) => o + 1)} aria-label="Next week">
            <span>Next</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          {!isCurWeek && (
            <button className="nav-btn today-btn" id="today-btn" onClick={() => setWeekOffset(0)} aria-label="Go to current week">
              Today
            </button>
          )}
        </nav>

        {/* Content */}
        {habits.length === 0 ? (
          <section className="empty" id="empty-state" aria-label="No habits added">
            <div className="empty-icon" aria-hidden="true">📋</div>
            <h2 className="empty-title">No habits yet</h2>
            <p className="empty-desc">Start building better routines by adding your first habit above.</p>
            <div className="empty-hint">
              <span>💡</span> Try something small like "Drink 8 glasses of water"
            </div>
          </section>
        ) : (
          <section className="grid-section">
            <div className="grid-scroll" role="region" aria-label="Habit tracking grid" tabIndex={0}>
              <table className="grid" role="grid">
                <thead>
                  <tr>
                    <th className="th-habit">Habit</th>
                    {days.map((d, i) => (
                      <th key={i} className={`th-day${isToday(d) ? ' th-today' : ''}`}>
                        <span className="day-name">{DAY[i]}</span>
                        <span className="day-num">{d.getDate()}</span>
                      </th>
                    ))}
                    <th className="th-streak">🔥</th>
                  </tr>
                </thead>
                <tbody>
                  {habits.map((h) => {
                    const s = streak(h.id);
                    const hd = completions[h.id] || {};
                    return (
                      <tr key={h.id} className="row">
                        {/* Habit name cell */}
                        <td className="cell-habit">
                          {editId === h.id ? (
                            <input
                              ref={editRef}
                              className="rename-input"
                              value={editVal}
                              onChange={(e) => setEditVal(e.target.value)}
                              onBlur={saveRename}
                              onKeyDown={renameKey}
                              aria-label={`Rename habit: ${h.name}`}
                            />
                          ) : (
                            <span className="habit-name">{h.name}</span>
                          )}
                          <div className="habit-actions">
                            <button
                              className="act-btn edit-btn"
                              onClick={() => startRename(h)}
                              aria-label={`Rename ${h.name}`}
                              title="Rename"
                            >
                              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M10.5 1.5l2 2L4 12H2v-2L10.5 1.5z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            </button>
                            <button
                              className="act-btn del-btn"
                              onClick={() => deleteHabit(h.id)}
                              aria-label={`Delete ${h.name}`}
                              title="Delete"
                            >
                              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 4h10M5 4V2.5a.5.5 0 01.5-.5h3a.5.5 0 01.5.5V4m1.5 0v7.5a1 1 0 01-1 1h-5a1 1 0 01-1-1V4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            </button>
                          </div>
                        </td>
                        {/* Day cells */}
                        {days.map((d, i) => {
                          const ds = fmt(d);
                          const done = !!hd[ds];
                          const tdy = isToday(d);
                          return (
                            <td key={i} className={`cell-day${tdy ? ' cell-today' : ''}`}>
                              <button
                                className={`check-btn${done ? ' checked' : ''}`}
                                onClick={() => toggle(h.id, ds)}
                                aria-label={`${done ? 'Unmark' : 'Mark'} ${h.name} as complete for ${DAYF[i]}, ${d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}`}
                                id={`check-${h.id}-${ds}`}
                              >
                                {done && (
                                  <svg className="check-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                    <path d="M4 9.5l3.5 3.5L14 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                                  </svg>
                                )}
                              </button>
                            </td>
                          );
                        })}
                        {/* Streak */}
                        <td className="cell-streak">
                          <span className={`streak-badge${s > 0 ? ' active' : ''}`}>
                            {s > 0 ? `${s}d` : '–'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>Habit Tracker © {new Date().getFullYear()} · Built by Bilal Nazeer · React + Vite</p>
      </footer>
    </div>
  );
}

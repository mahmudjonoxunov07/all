import { StrictMode, useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './portfolio-widget.css';

/* Week 13.1 — "Implement the relevant React element within your personal pages".
   This widget mounts into all/portfolio.html and turns the static skills list into
   something interactive: search, a level filter, and a live local clock. */

const SKILLS = [
  { name: 'Semantic HTML', level: 'Markup', where: 'Every week' },
  { name: 'Modern CSS', level: 'Layout', where: 'Weeks 3, 9' },
  { name: 'JavaScript', level: 'Logic', where: 'Weeks 4–10' },
  { name: 'Fetch & REST APIs', level: 'Data', where: 'Weeks 6, 7, 12' },
  { name: 'React', level: 'UI', where: 'Weeks 11–13' },
  { name: 'React Router', level: 'UI', where: 'Week 13' },
  { name: 'Forms & validation', level: 'UI', where: 'Weeks 8, 13' },
  { name: 'Accessibility', level: 'Craft', where: 'Week 9' },
  { name: 'Git & GitHub Pages', level: 'Workflow', where: 'Week 10' },
];

const LEVELS = ['All', 'Markup', 'Layout', 'Logic', 'Data', 'UI', 'Craft', 'Workflow'];

function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="pw-clock">
      <span aria-hidden="true">◷</span>
      Seongnam, KR ·{' '}
      <time dateTime={now.toISOString()}>
        {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </time>
    </p>
  );
}

function SkillWidget() {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('All');

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return SKILLS.filter((skill) => {
      const matchesLevel = level === 'All' || skill.level === level;
      const matchesQuery =
        !needle ||
        skill.name.toLowerCase().includes(needle) ||
        skill.where.toLowerCase().includes(needle);
      return matchesLevel && matchesQuery;
    });
  }, [query, level]);

  return (
    <div className="pw-shell">
      <div className="pw-head">
        <div>
          <p className="pw-label">REACT WIDGET · LIVE</p>
          <h3>Skills, filtered</h3>
        </div>
        <Clock />
      </div>

      <div className="pw-controls">
        <label className="pw-search">
          <span className="visually-hidden">Search skills</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a skill or a week…"
          />
        </label>
        <div className="pw-levels" role="group" aria-label="Filter by area">
          {LEVELS.map((item) => (
            <button
              key={item}
              type="button"
              className={item === level ? 'pw-chip is-active' : 'pw-chip'}
              aria-pressed={item === level}
              onClick={() => setLevel(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="pw-count" role="status">
        {visible.length} of {SKILLS.length} skills
      </p>

      {visible.length === 0 ? (
        <p className="pw-empty">
          Nothing matches “{query}”.{' '}
          <button type="button" onClick={() => { setQuery(''); setLevel('All'); }}>Reset</button>
        </p>
      ) : (
        <ul className="pw-grid">
          {visible.map((skill) => (
            <li key={skill.name}>
              <strong>{skill.name}</strong>
              <span>{skill.where}</span>
              <em>{skill.level}</em>
            </li>
          ))}
        </ul>
      )}

      <p className="pw-note">
        Built with <code>useState</code>, <code>useMemo</code>, and a <code>useEffect</code>{' '}
        interval — the same patterns as the Week 12–13 exercises.
      </p>
    </div>
  );
}

const mount = document.getElementById('react-skills-widget');
if (mount) {
  createRoot(mount).render(
    <StrictMode>
      <SkillWidget />
    </StrictMode>,
  );
}

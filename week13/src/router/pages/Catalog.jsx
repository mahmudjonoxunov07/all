import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { courses } from '../data/courses.js';

const LEVELS = ['All', 'Core', 'Elective'];

function Catalog() {
  const [level, setLevel] = useState('All');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesLevel = level === 'All' || course.level === level;
      const matchesQuery =
        !needle ||
        course.title.toLowerCase().includes(needle) ||
        course.code.toLowerCase().includes(needle) ||
        course.topics.some((topic) => topic.toLowerCase().includes(needle));
      return matchesLevel && matchesQuery;
    });
  }, [level, query]);

  return (
    <section className="section catalog-page" aria-labelledby="catalog-title">
      <div className="section-head section-head-wide">
        <div>
          <p className="eyebrow">Code challenge · useParams</p>
          <h1 id="catalog-title">Course catalog</h1>
        </div>
        <p className="section-note">
          One array, two routes. Every card links to <code>/courses/:code</code> and the
          detail page reads the code with <code>useParams()</code>.
        </p>
      </div>

      <div className="catalog-controls">
        <label className="catalog-search">
          <span>Search</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Title, code, or topic…"
            type="search"
          />
        </label>
        <div className="filter-bar" role="group" aria-label="Filter by level">
          {LEVELS.map((item) => (
            <button
              key={item}
              type="button"
              className={item === level ? 'filter-chip is-active' : 'filter-chip'}
              onClick={() => setLevel(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="result-count" role="status">
        {visible.length} {visible.length === 1 ? 'course' : 'courses'}
      </p>

      {visible.length === 0 ? (
        <div className="empty-state">
          <p>No course matches “{query}”.</p>
          <button type="button" className="button button-ghost" onClick={() => { setQuery(''); setLevel('All'); }}>
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="course-grid">
          {visible.map((course) => (
            <li className="course-card" key={course.code}>
              <div className="course-card-top">
                <span className="course-code">{course.code}</span>
                <span className="course-credits">{course.credits} cr</span>
              </div>
              <h2 className="course-title">
                <Link to={`/courses/${course.code}`}>{course.title}</Link>
              </h2>
              <p className="course-meta">{course.instructor} · {course.term}</p>
              <p className="course-summary">{course.summary}</p>
              <div className="chip-row">
                {course.topics.slice(0, 3).map((topic) => (
                  <span className="chip" key={topic}>{topic}</span>
                ))}
              </div>
              <Link className="project-cta" to={`/courses/${course.code}`}>
                Open course <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Catalog;

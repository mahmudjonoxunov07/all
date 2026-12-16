import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GITHUB_USER,
  languageColor,
  timeAgo,
  useDocumentTitle,
  useGitHub,
} from '../lib/github.js';

export default function Projects({ Crumbs }) {
  useDocumentTitle('Projects · GitHub API portfolio | Mahmudjon Okhunov');

  const { data: repos, loading, error } = useGitHub(
    `/users/${GITHUB_USER}/repos?per_page=10&sort=updated`,
  );
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const { list, languages } = useMemo(() => {
    const all = Array.isArray(repos) ? repos : [];
    const counts = new Map();
    all.forEach((repo) => {
      const language = repo.language || 'Other';
      counts.set(language, (counts.get(language) || 0) + 1);
    });
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    /* Keep the three languages named in the challenge visible even when the
       ten newest repositories do not use one of them (the count reads 0). */
    ['JavaScript', 'CSS', 'Python'].forEach((language) => {
      if (!counts.has(language)) sorted.push([language, 0]);
    });
    return { list: all, languages: sorted };
  }, [repos]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return list.filter((repo) => {
      const language = repo.language || 'Other';
      if (filter !== 'All' && language !== filter) return false;
      if (!needle) return true;
      return (
        repo.name.toLowerCase().includes(needle) ||
        (repo.description || '').toLowerCase().includes(needle) ||
        language.toLowerCase().includes(needle)
      );
    });
  }, [list, filter, query]);

  const shown = visible;

  return (
    <>
      <Crumbs part="Part 1 · Projects" />

      <section className="hero" style={{ paddingBottom: 0 }}>
        <p className="kicker">Live data · {GITHUB_USER}</p>
        <h1 className="display" style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.3rem)' }}>
          Ten newest <em>repositories</em>.
        </h1>
        <p className="lead">
          Sorted by the API itself, filtered by language in the browser, and linked to a detail
          page per repository. Nothing here is typed by hand.
        </p>
      </section>

      <section className="section" aria-labelledby="repo-list-title">
        <div className="section-head">
          <h2 id="repo-list-title">Repositories</h2>
          <p>
            {loading ? 'loading…' : `${shown.length} shown · ${list.length} total`}
          </p>
        </div>

        <div className="toolbar">
          <div className="chips" role="group" aria-label="Filter repositories by language">
            <button
              type="button"
              className="chip"
              aria-pressed={filter === 'All'}
              onClick={() => setFilter('All')}
            >
              ALL <span className="count">{list.length}</span>
            </button>
            {languages.map(([language, count]) => (
              <button
                key={language}
                type="button"
                className="chip"
                aria-pressed={filter === language}
                onClick={() => setFilter(language)}
              >
                {language.toUpperCase()} <span className="count">{count}</span>
              </button>
            ))}
          </div>

          <label className="search">
            <span aria-hidden="true">/</span>
            <span className="visually-hidden">Search repositories</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="search name or description"
            />
          </label>
        </div>

        {error && (
          <div className="error-box" role="alert">
            <strong>Could not load repositories</strong>
            {error}
          </div>
        )}

        {loading && (
          <div className="skeleton" aria-hidden="true">
            <div />
            <div />
            <div />
          </div>
        )}

        {!loading && !error && (
          <>
            {shown.length === 0 ? (
              <div className="state">
                No repository matches that filter.
                <div className="btn-row" style={{ justifyContent: 'center' }}>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      setFilter('All');
                      setQuery('');
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              </div>
            ) : (
              <div className="repo-grid">
                {shown.map((repo) => (
                  <Link className="repo" key={repo.id} to={`/projects/${repo.name}`}>
                    <div className="repo-top">
                      <span className="repo-name">{repo.name}</span>
                      <span className="lang">
                        <i
                          aria-hidden="true"
                          style={{ background: languageColor(repo.language || 'Other') }}
                        />
                        {repo.language || 'Other'}
                      </span>
                    </div>
                    <p>
                      {repo.description ||
                        'No description on GitHub yet — open the repository to see what is inside.'}
                    </p>
                    {Array.isArray(repo.topics) && repo.topics.length > 0 && (
                      <div className="topics">
                        {repo.topics.slice(0, 3).map((topic) => (
                          <span key={topic}>{topic}</span>
                        ))}
                      </div>
                    )}
                    <div className="repo-foot">
                      <span>updated {timeAgo(repo.pushed_at || repo.updated_at)}</span>
                      <span>★ {repo.stargazers_count}</span>
                      <span>⑂ {repo.forks_count}</span>
                      <span>{repo.private ? 'private' : 'public'}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}

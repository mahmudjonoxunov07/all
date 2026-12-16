import { useMemo, useState } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { languageColor, timeAgo, useDocumentTitle } from '../lib/github.js';

const DEFAULT_USER = 'mahmudjonoxunov07';

/* The challenge asks for All | JavaScript | CSS | Python; any other language
   returned by the API is added to the dropdown as well. */
const CORE_LANGUAGES = ['JavaScript', 'CSS', 'Python'];

const TRIES = [
  { value: 'mahmudjonoxunov07', label: 'mahmudjonoxunov07' },
  { value: 'rootlab-2404', label: 'rootlab-2404' },
  { value: 'octocat', label: 'octocat' },
  { value: 'this-user-does-not-exist-404', label: 'invalid name → 404' },
];

function explorerError(username) {
  return (status) => {
    if (status === 404) {
      return `GitHub has no user named "${username}". Check the spelling and try again.`;
    }
    if (status === 403 || status === 429) {
      return 'GitHub rate limit reached: 60 anonymous requests an hour. Wait a few minutes and press Explore again.';
    }
    return `GitHub answered with status ${status}. Nothing was changed; try another username.`;
  };
}

export default function Explorer({ Crumbs }) {
  useDocumentTitle('Practice Challenge · GitHub Repository Explorer | Mahmudjon Okhunov');

  const [input, setInput] = useState(DEFAULT_USER);
  const [username, setUsername] = useState(DEFAULT_USER);
  const [language, setLanguage] = useState('All');

  const activeUser = username.trim();
  const url = activeUser
    ? `https://api.github.com/users/${encodeURIComponent(activeUser)}/repos?per_page=10&sort=updated`
    : null;

  const { data: repos, loading, error } = useFetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
    describeError: explorerError(activeUser),
    networkError: 'No connection to GitHub. Check your internet and try again.',
    cacheKey: null, // always show a fresh answer for the explorer
  });

  const list = Array.isArray(repos) ? repos : [];

  const languages = useMemo(() => {
    const present = list.map((repo) => repo.language || 'Other');
    return [...new Set([...CORE_LANGUAGES, ...present])].sort((a, b) => a.localeCompare(b));
  }, [list]);

  const visible = useMemo(
    () => (language === 'All' ? list : list.filter((repo) => (repo.language || 'Other') === language)),
    [list, language],
  );

  const explore = (nextName) => {
    const clean = nextName.trim();
    if (!clean) return;
    setInput(clean);
    setUsername(clean);
    setLanguage('All');
  };

  return (
    <>
      <Crumbs part="Part 1 · Explorer" />

      <section className="hero" style={{ paddingBottom: 0 }}>
        <p className="kicker">Practice Challenge · GitHub Repository Explorer</p>
        <h1 className="display" style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.3rem)' }}>
          Type a username, <em>see the repos</em>.
        </h1>
        <p className="lead">
          A React app built for the practice challenge: a text input for any GitHub username, a
          loading spinner, an error message for names that do not exist, repo cards with name,
          description, stars, language and last update, and a bonus language filter. Click a card
          to open the repository on GitHub.
        </p>
      </section>

      <section className="section" aria-labelledby="explorer-title">
        <div className="section-head">
          <h2 id="explorer-title">GitHub Repository Explorer</h2>
          <p>GET /users/&#123;username&#125;/repos?per_page=10&amp;sort=updated</p>
        </div>

        <form
          className="explorer-form"
          onSubmit={(event) => {
            event.preventDefault();
            explore(input);
          }}
        >
          <label className="field-label" htmlFor="explorer-username">
            GitHub username
          </label>
          <div className="explorer-controls">
            <input
              id="explorer-username"
              className="text-input"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="octocat"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
            />
            <button className="btn primary" type="submit" disabled={!input.trim()}>
              Explore repos
            </button>
          </div>
        </form>

        <div className="explorer-tries">
          <span className="tagline">Try:</span>
          {TRIES.map((item) => (
            <button
              key={item.value}
              type="button"
              className="chip"
              onClick={() => explore(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {loading && (
          <div className="state loading-state" role="status">
            <span className="spinner" aria-hidden="true" />
            <span>Loading repositories for @{activeUser}…</span>
          </div>
        )}

        {error && (
          <div className="error-box" role="alert">
            <strong>Could not load repositories</strong>
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="toolbar" style={{ marginTop: '22px' }}>
              <p className="tagline">
                {list.length === 0
                  ? `@${activeUser} has no public repositories.`
                  : `${visible.length} of ${list.length} repositories · 10 newest updated · @${activeUser}`}
              </p>

              {list.length > 0 && (
                <label className="select-field" htmlFor="explorer-language">
                  <span>Language filter</span>
                  <select
                    id="explorer-language"
                    value={language}
                    onChange={(event) => setLanguage(event.target.value)}
                  >
                    <option value="All">All languages</option>
                    {languages.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            {list.length === 0 ? (
              <div className="state">
                This GitHub account exists but has no public repositories yet.
              </div>
            ) : visible.length === 0 ? (
              <div className="state">
                No repository in the ten newest uses {language}.
                <div className="btn-row" style={{ justifyContent: 'center' }}>
                  <button type="button" className="btn" onClick={() => setLanguage('All')}>
                    Show all languages
                  </button>
                </div>
              </div>
            ) : (
              <div className="repo-grid">
                {visible.map((repo) => (
                  <a
                    className="repo"
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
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
                      <span>★ {repo.stargazers_count}</span>
                      <span>⑂ {repo.forks_count}</span>
                      <span>updated {timeAgo(repo.pushed_at || repo.updated_at)}</span>
                      <span>open on GitHub ↗</span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}

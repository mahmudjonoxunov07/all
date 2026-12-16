import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  GITHUB_USER,
  formatDate,
  languageColor,
  timeAgo,
  useDocumentTitle,
  useGitHub,
} from '../lib/github.js';

function CommitRow({ commit }) {
  const message = commit.commit.message.split('\n')[0];
  const author = commit.commit.author || {};
  const name = author.name || 'Unknown author';
  return (
    <li className="commit">
      {commit.author ? (
        <img src={commit.author.avatar_url} alt="" width="36" height="36" loading="lazy" />
      ) : (
        <span className="avatar-fallback" aria-hidden="true">
          {name.slice(0, 1).toUpperCase()}
        </span>
      )}
      <div>
        <strong>{message}</strong>
        <span>
          {name} · {formatDate(author.date)} ·{' '}
          <a className="sha" href={commit.html_url} target="_blank" rel="noopener noreferrer">
            {commit.sha.slice(0, 7)}
          </a>
        </span>
      </div>
    </li>
  );
}

export default function RepoDetail({ Crumbs }) {
  const { name = '' } = useParams();
  const navigate = useNavigate();
  const encoded = encodeURIComponent(name);

  const repo = useGitHub(`/repos/${GITHUB_USER}/${encoded}`);
  const commits = useGitHub(`/repos/${GITHUB_USER}/${encoded}/commits?per_page=3`);

  useDocumentTitle(
    repo.data
      ? `${repo.data.name} · GitHub API portfolio | Mahmudjon Okhunov`
      : 'Repository · GitHub API portfolio | Mahmudjon Okhunov',
  );

  return (
    <>
      <Crumbs part={`Part 1 · ${name || 'Repository'}`} />

      <section className="hero" style={{ paddingBottom: 0 }}>
        <button type="button" className="back" onClick={() => navigate(-1)}>
          ← Back
        </button>

        {repo.loading && (
          <div className="skeleton" aria-hidden="true" style={{ marginTop: '8px' }}>
            <div />
            <div />
          </div>
        )}

        {repo.error && (
          <div className="error-box" role="alert">
            <strong>Repository unavailable</strong>
            {repo.error}
            <div className="btn-row">
              <Link className="btn" to="/projects">
                All repositories
              </Link>
            </div>
          </div>
        )}

        {repo.data && (
          <>
            <p className="kicker">Repository · {repo.data.visibility || 'public'}</p>
            <h1 className="detail-title">{repo.data.name}.</h1>
            <p className="lead">
              {repo.data.description ||
                'No description on GitHub yet. The facts on the right and the commits below still come straight from the API.'}
            </p>

            <div className="meta-row">
              <span className="meta-chip">
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-block',
                    width: '8px',
                    height: '8px',
                    marginRight: '7px',
                    borderRadius: '50%',
                    background: languageColor(repo.data.language || 'Other'),
                  }}
                />
                {repo.data.language || 'Other'}
              </span>
              <span className="meta-chip">★ {repo.data.stargazers_count}</span>
              <span className="meta-chip">⑂ {repo.data.forks_count}</span>
              <span className="meta-chip">updated {timeAgo(repo.data.pushed_at)}</span>
            </div>

            {Array.isArray(repo.data.topics) && repo.data.topics.length > 0 && (
              <div className="topics" aria-label="Repository topics">
                {repo.data.topics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
            )}

            <div className="btn-row">
              <a
                className="btn primary"
                href={repo.data.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open on GitHub ↗
              </a>
              {repo.data.homepage && (
                <a
                  className="btn"
                  href={repo.data.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live site ↗
                </a>
              )}
              <Link className="btn ghost" to="/projects">
                ← All repositories
              </Link>
            </div>
          </>
        )}
      </section>

      {repo.data && (
        <section className="section" aria-labelledby="commits-title">
          <div className="section-head">
            <h2 id="commits-title">Recent commits</h2>
            <p>commits?per_page=3</p>
          </div>

          <div className="detail-grid">
            <div className="panel">
              {commits.loading && (
                <div className="state">Loading the last three commits…</div>
              )}
              {commits.error && (
                <div className="error-box" role="alert" style={{ border: 0 }}>
                  <strong>Commits unavailable</strong>
                  {commits.error}
                </div>
              )}
              {commits.data && (
                commits.data.length ? (
                  <ul className="commits">
                    {commits.data.map((commit) => (
                      <CommitRow key={commit.sha} commit={commit} />
                    ))}
                  </ul>
                ) : (
                  <div className="state">No commits yet.</div>
                )
              )}
            </div>

            <aside className="panel" aria-label="Repository facts">
              <dl className="facts">
                <div>
                  <dt>Repo ID</dt>
                  <dd>{repo.data.id}</dd>
                </div>
                <div>
                  <dt>Default branch</dt>
                  <dd>{repo.data.default_branch}</dd>
                </div>
                <div>
                  <dt>Size</dt>
                  <dd>{(repo.data.size / 1024).toFixed(1)} MB</dd>
                </div>
                <div>
                  <dt>Created</dt>
                  <dd>{formatDate(repo.data.created_at)}</dd>
                </div>
                <div>
                  <dt>Last push</dt>
                  <dd>{formatDate(repo.data.pushed_at)}</dd>
                </div>
                <div>
                  <dt>Open issues</dt>
                  <dd>{repo.data.open_issues_count}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>
      )}
    </>
  );
}

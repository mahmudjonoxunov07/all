import { Link } from 'react-router-dom';
import {
  GITHUB_USER,
  repoSummary,
  timeAgo,
  useDocumentTitle,
  useGitHub,
} from '../lib/github.js';

const requests = [
  { path: `/users/${GITHUB_USER}`, note: 'profile · About page' },
  { path: `/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, note: 'projects · Brief stats' },
  { path: `/repos/${GITHUB_USER}/:name`, note: 'one repository' },
  { path: `/repos/${GITHUB_USER}/:name/commits?per_page=3`, note: 'last three commits' },
];

export default function Brief({ Crumbs }) {
  useDocumentTitle('Week 14_1 — GitHub API portfolio | Mahmudjon Okhunov');

  const { data: repos, loading, error } = useGitHub(
    `/users/${GITHUB_USER}/repos?per_page=100&sort=updated`,
  );
  const summary = repoSummary(repos);

  return (
    <>
      <Crumbs part="Part 1 · GitHub API" />

      <section className="hero">
        <div className="hero-grid">
          <div>
            <p className="kicker">Homework · REST API</p>
            <h1 className="display">
              A portfolio wired to <em>GitHub</em>.
            </h1>
            <p className="lead">
              Every number on this page is fetched at runtime from the GitHub REST API: my
              public repositories, their languages, stars and the last three commits of any
              project. One custom <code>useFetch</code> hook in{' '}
              <code>src/hooks/useFetch.js</code> owns loading, errors, aborts and cleanup for
              every screen.
            </p>
            <div className="btn-row">
              <Link className="btn primary" to="/projects">
                Browse repositories →
              </Link>
              <a className="btn" href="../14.2/index.html">
                Part 2 · Node.js
              </a>
            </div>
          </div>

          <aside className="hero-note">
            <strong>Read-only, no key</strong>
            The app talks to <code>api.github.com</code> with no token, so it stays inside the
            anonymous limit of 60 requests an hour. Answers are cached in{' '}
            <code>sessionStorage</code> for five minutes and every request is aborted when you
            leave the page.
          </aside>
        </div>

        {error ? (
          <div style={{ marginTop: '32px' }}>
            <div className="error-box" role="alert">
              <strong>Request failed</strong>
              {error}
            </div>
          </div>
        ) : (
          <dl className="stats">
            <div className="stat accent">
              <dt>Public repositories</dt>
              <dd>
                {loading ? '—' : summary.count}
                <small>as returned by /users/{GITHUB_USER}/repos</small>
              </dd>
            </div>
            <div className="stat">
              <dt>Languages in use</dt>
              <dd>
                {loading ? '—' : summary.languageCount}
                <small>counted with a Set over the live list</small>
              </dd>
            </div>
            <div className="stat">
              <dt>Stars · forks</dt>
              <dd>
                {loading ? '—' : `${summary.stars} · ${summary.forks}`}
                <small>summed with reduce()</small>
              </dd>
            </div>
            <div className="stat">
              <dt>Last push</dt>
              <dd style={{ fontSize: '1.05rem' }}>
                {loading ? '—' : timeAgo(summary.lastPush)}
                <small>newest pushed_at across the account</small>
              </dd>
            </div>
          </dl>
        )}
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Four requests, all cached</h2>
          <p>60 / hour anonymous</p>
        </div>
        <div className="panel log">
          {requests.map((request) => (
            <div className="log-line" key={request.path}>
              <span className="method">GET</span>
              <span className="log-path">{request.path}</span>
              <span className="log-note">{request.note}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="deliverables-title">
        <div className="section-head">
          <h2 id="deliverables-title">Monday&rsquo;s deliverables</h2>
          <p>grading slide · 30% + 30% + 40%</p>
        </div>
        <div className="deliverable-grid">
          <Link className="deliverable" to="/explorer">
            <span className="deliverable-weight">30%</span>
            <strong>Practice Challenge</strong>
            <span>
              GitHub Repository Explorer: type any username, see a loading spinner, a 404 error
              message, repo cards with stars and language, and a bonus language filter.
            </span>
            <span className="deliverable-open">Open explorer →</span>
          </Link>

          <Link className="deliverable" to="/exercises">
            <span className="deliverable-weight">30%</span>
            <strong>Practice Exercises 1–4</strong>
            <span>
              async useEffect callbacks, a PostDetail component, response.json() vs JSON.parse,
              and checking status plus content-type — with live demos.
            </span>
            <span className="deliverable-open">Open exercises →</span>
          </Link>

          <div className="deliverable">
            <span className="deliverable-weight">40%</span>
            <strong>Homework · GitHub-powered portfolio</strong>
            <span>
              Deployed on GitHub Pages: ten newest repositories filterable by language, a
              <code> /projects/:name</code> detail page with the last three commits, an About
              page from the profile endpoint, and one <code>useFetch</code> hook throughout.
            </span>
            <span className="deliverable-open">
              <Link to="/projects">Projects →</Link> · <Link to="/about">About →</Link> ·{' '}
              <code>src/hooks/useFetch.js</code>
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>What the brief asked for</h2>
          <p>4 of 4</p>
        </div>
        <div className="panel log">
          <div className="log-line">
            <span className="method">01</span>
            <span className="log-path">Projects page: ten newest repositories, filter by language</span>
            <span className="log-note">done</span>
          </div>
          <div className="log-line">
            <span className="method">02</span>
            <span className="log-path">Repository page: name from the URL, last three commits</span>
            <span className="log-note">done</span>
          </div>
          <div className="log-line">
            <span className="method">03</span>
            <span className="log-path">About page: avatar, bio, followers and repository count</span>
            <span className="log-note">done</span>
          </div>
          <div className="log-line">
            <span className="method">04</span>
            <span className="log-path">One useFetch-style hook: loading, errors, abort on cleanup</span>
            <span className="log-note">done</span>
          </div>
        </div>
      </section>
    </>
  );
}

import {
  GITHUB_USER,
  formatDate,
  useDocumentTitle,
  useGitHub,
} from '../lib/github.js';

export default function About({ Crumbs }) {
  useDocumentTitle('About · GitHub API portfolio | Mahmudjon Okhunov');

  const { data: user, loading, error } = useGitHub(`/users/${GITHUB_USER}`);

  return (
    <>
      <Crumbs part="Part 1 · About" />

      <section className="hero" style={{ paddingBottom: 0 }}>
        <p className="kicker">Profile endpoint</p>
        <h1 className="display" style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.3rem)' }}>
          The person behind <em>the code</em>.
        </h1>
        <p className="lead">
          This page reads <code>/users/{GITHUB_USER}</code> once. The avatar, the counts and the
          join date are whatever GitHub reported a moment ago, not a copy in my repository.
        </p>
      </section>

      <section className="section" aria-labelledby="about-title">
        <div className="section-head">
          <h2 id="about-title">Profile</h2>
          <p>{loading ? 'loading…' : 'GET /users/:login'}</p>
        </div>

        {error && (
          <div className="error-box" role="alert">
            <strong>Profile unavailable</strong>
            {error}
          </div>
        )}

        {loading && (
          <div className="skeleton" aria-hidden="true">
            <div />
          </div>
        )}

        {user && (
          <>
            <div className="profile">
              <img
                src={user.avatar_url}
                alt={`GitHub avatar of ${user.login}`}
                width="132"
                height="132"
              />
              <div>
                <h2>{user.name || user.login}</h2>
                <p className="handle">@{user.login}</p>
                <p>
                  {user.bio ||
                    'No bio on GitHub yet. What the profile does say: this account is public, it is used for coursework, and the repositories below are the proof of work.'}
                </p>
                <div className="btn-row" style={{ marginTop: '18px' }}>
                  <a
                    className="btn primary"
                    href={user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open GitHub profile ↗
                  </a>
                </div>
              </div>
            </div>

            <dl className="about-stats">
              <div>
                <dt>Public repositories</dt>
                <dd>{user.public_repos}</dd>
              </div>
              <div>
                <dt>Followers</dt>
                <dd>{user.followers}</dd>
              </div>
              <div>
                <dt>Joined GitHub</dt>
                <dd style={{ fontSize: '1rem' }}>{formatDate(user.created_at)}</dd>
              </div>
            </dl>
          </>
        )}
      </section>
    </>
  );
}

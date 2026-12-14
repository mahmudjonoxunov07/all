import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Exercise 1 — <a> reloads the document, <Link> lets the router take over.
function LinkVsAnchor() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="lab-demo-box">
      <p className="lab-demo-label">Click count — resets on a full reload</p>
      <p className="lab-counter" aria-live="polite">{clicks}</p>
      <div className="lab-demo-actions">
        <button type="button" className="button button-ghost" onClick={() => setClicks((n) => n + 1)}>
          Count +1
        </button>
        <Link className="button button-solid" to="/about">
          &lt;Link&gt; to About
        </Link>
        <a className="button button-ghost" href="./week13_2.html#/about">
          &lt;a href&gt; to About
        </a>
      </div>
      <p className="lab-demo-note">
        Press “Count +1” a few times, then try each link and come back. <code>&lt;Link&gt;</code>{' '}
        keeps the count (and the app) mounted; the plain anchor asks the server for a new
        document, so React starts from zero.
      </p>
    </div>
  );
}

// Exercise 3 — navigate with the replace flag.
function ReplaceNavigation() {
  const navigate = useNavigate();
  const [code, setCode] = useState('K0126002');

  return (
    <form
      className="lab-demo-box"
      onSubmit={(event) => {
        event.preventDefault();
        navigate(`/courses/${code.trim().toUpperCase()}`, { replace: true });
      }}
    >
      <label className="lab-field">
        <span>Course code</span>
        <input value={code} onChange={(event) => setCode(event.target.value)} />
      </label>
      <div className="lab-demo-actions">
        <button type="submit" className="button button-solid">
          Open with replace
        </button>
        <button
          type="button"
          className="button button-ghost"
          onClick={() => navigate(`/courses/${code.trim().toUpperCase()}`)}
        >
          Open without replace
        </button>
      </div>
      <p className="lab-demo-note">
        With <code>{'{ replace: true }'}</code> the lab page leaves the history stack, so the
        browser’s Back button skips it. Without it, Back returns here.
      </p>
    </form>
  );
}

function LabCard({ number, title, summary, children }) {
  return (
    <article className="lab-card">
      <div className="lab-card-head">
        <span className="project-number">{number}</span>
        <h2>{title}</h2>
      </div>
      <p className="lab-card-summary">{summary}</p>
      {children}
    </article>
  );
}

function RouterLab() {
  return (
    <section className="section lab-page" aria-labelledby="lab-title">
      <div className="section-head section-head-wide">
        <div>
          <p className="eyebrow">Week 13.2 · Friday · practice</p>
          <h1 id="lab-title">Router lab</h1>
        </div>
        <p className="section-note">
          The four lecture exercises, each running inside the real router. The catalogue
          below is the code challenge; the portfolio is the homework.
        </p>
      </div>

      <div className="lab-list">
        <LabCard
          number="01"
          title="Link versus anchor"
          summary="Client-side navigation keeps the mounted app alive; a full page request throws it away."
        >
          <LinkVsAnchor />
        </LabCard>

        <LabCard
          number="02"
          title="Read the URL with useParams"
          summary="Open any course card — the detail page takes its code straight from the path segment."
        >
          <div className="lab-demo-box">
            <p className="lab-demo-note">
              Route: <code>/courses/:code</code>. The component calls{' '}
              <code>const {'{ code }'} = useParams()</code> and looks the record up in the
              shared data module.
            </p>
            <div className="lab-demo-actions">
              <Link className="button button-solid" to="/courses/K0126002">
                Open K0126002
              </Link>
              <Link className="button button-ghost" to="/courses">
                Browse the catalogue
              </Link>
            </div>
          </div>
        </LabCard>

        <LabCard
          number="03"
          title="Navigate with replace"
          summary="The replace flag swaps the current history entry instead of pushing a new one."
        >
          <ReplaceNavigation />
        </LabCard>

        <LabCard
          number="04"
          title="Nest routes inside a layout"
          summary="A settings screen with three child routes rendered through a shared <Outlet />."
        >
          <div className="lab-demo-box">
            <p className="lab-demo-note">
              <code>/lab/settings</code> is the parent. Its tabs are children, so switching
              tabs re-renders the panel only.
            </p>
            <div className="lab-demo-actions">
              <Link className="button button-solid" to="/lab/settings">
                Open settings
              </Link>
              <Link className="button button-ghost" to="/lab/settings/appearance">
                Jump to Appearance
              </Link>
            </div>
          </div>
        </LabCard>
      </div>
    </section>
  );
}

export default RouterLab;

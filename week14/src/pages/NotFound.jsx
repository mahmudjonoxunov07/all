import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../lib/github.js';

export default function NotFound({ Crumbs }) {
  useDocumentTitle('Page not found · Week 14 | Mahmudjon Okhunov');

  return (
    <>
      <Crumbs part="Part 1 · Not found" />
      <section className="hero">
        <p className="kicker">404</p>
        <h1 className="display">
          Nothing at <em>this route</em>.
        </h1>
        <p className="lead">
          The router fell through to this page. Either the address has a typo or the repository
          name in it does not belong to this account.
        </p>
        <div className="btn-row">
          <Link className="btn primary" to="/projects">
            All repositories →
          </Link>
          <Link className="btn" to="/">
            Back to the brief
          </Link>
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';

function NotFound({ message }) {
  return (
    <section className="section not-found" aria-labelledby="notfound-title">
      <p className="notfound-code" aria-hidden="true">404</p>
      <h1 id="notfound-title">This page is not in the archive.</h1>
      <p>
        {message || 'The address you followed does not match any route in this app.'}
      </p>
      <div className="hero-actions">
        <Link className="button button-solid" to="/">
          Go to the home page
        </Link>
        <Link className="button button-ghost" to="/projects">
          Browse projects
        </Link>
      </div>
    </section>
  );
}

export default NotFound;

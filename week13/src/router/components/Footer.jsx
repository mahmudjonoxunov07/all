import { Link } from 'react-router-dom';
import { profile } from '../data/portfolio.js';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p className="footer-note">
        <span className="footer-mark" aria-hidden="true">◼</span>
        {profile.name} · {profile.studentId}
      </p>
      <nav className="footer-nav" aria-label="Footer">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
        <a href="https://github.com/mahmudjonoxunov07" target="_blank" rel="noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </nav>
      <p className="footer-meta">
        Web Programming K0126002 · {year}
      </p>
    </footer>
  );
}

export default Footer;

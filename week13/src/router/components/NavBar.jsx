import { NavLink } from 'react-router-dom';
import { profile } from '../data/portfolio.js';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/projects', label: 'Projects', end: false },
];

function NavBar() {
  return (
    <header className="site-header">
      <NavLink className="wordmark" to="/" aria-label="Mahmudjon Okhunov — home">
        <span className="wordmark-mark" aria-hidden="true">MO</span>
        <span className="wordmark-text">
          Mahmudjon Okhunov
          <small>Project archive</small>
        </span>
      </NavLink>

      <nav className="primary-nav" aria-label="Primary">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <a className="header-contact" href="mailto:mahmudjon@example.com">
        Contact
        <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}

export default NavBar;

import { NavLink } from 'react-router-dom';
import { profile } from '../data/portfolio.js';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/courses', label: 'Courses', end: false },
  { to: '/lab', label: 'Router lab', end: false },
];

function NavBar() {
  return (
    <header className="site-header">
      <NavLink className="wordmark" to="/">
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

      <NavLink className="header-contact" to="/contact">
        Contact
        <span aria-hidden="true">в†—</span>
      </NavLink>
    </header>
  );
}

export default NavBar;

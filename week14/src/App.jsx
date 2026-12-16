import { NavLink, Route, Routes } from 'react-router-dom';
import Brief from './pages/Brief.jsx';
import Projects from './pages/Projects.jsx';
import RepoDetail from './pages/RepoDetail.jsx';
import About from './pages/About.jsx';
import Explorer from './pages/Explorer.jsx';
import Exercises from './pages/Exercises.jsx';
import NotFound from './pages/NotFound.jsx';

const navItems = [
  { to: '/', label: 'Brief', end: true },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/explorer', label: 'Explorer', end: false },
  { to: '/exercises', label: 'Exercises', end: false },
  { to: '/about', label: 'About', end: false },
];

function Crumbs({ part }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <a href="../../index.html">Web programming</a>
      <span aria-hidden="true">/</span>
      <a href="../../week14container.html">Week 14</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{part}</span>
    </nav>
  );
}

function TopBar() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="../../index.html">
          <span className="brand-mark" aria-hidden="true">[14]</span>
          <span className="brand-text">
            <strong>Mahmudjon Okhunov</strong>
            <small>API console · week 14</small>
          </span>
        </a>

        <nav className="nav" aria-label="Page navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'is-active' : undefined)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="top-actions">
          <span className="pill live">
            <span className="dot" aria-hidden="true" />
            GitHub API
          </span>
          <a
            className="pill plain"
            href="https://github.com/mahmudjonoxunov07"
            target="_blank"
            rel="noopener noreferrer"
          >
            @mahmudjonoxunov07 ↗
          </a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>Week 14 · Part 1 — GitHub REST API portfolio</p>
        <nav className="footer-nav" aria-label="Footer">
          <a href="../../index.html">Course index</a>
          <a href="../../week14container.html">Week 14 hub</a>
          <a href="../14.2/index.html">Part 2 · Node.js →</a>
          <a href="https://github.com/mahmudjonoxunov07" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>
      <TopBar />
      <main id="main" className="shell">
        <Routes>
          <Route path="/" element={<Brief Crumbs={Crumbs} />} />
          <Route path="/projects" element={<Projects Crumbs={Crumbs} />} />
          <Route path="/projects/:name" element={<RepoDetail Crumbs={Crumbs} />} />
          <Route path="/explorer" element={<Explorer Crumbs={Crumbs} />} />
          <Route path="/exercises" element={<Exercises Crumbs={Crumbs} />} />
          <Route path="/about" element={<About Crumbs={Crumbs} />} />
          <Route path="*" element={<NotFound Crumbs={Crumbs} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

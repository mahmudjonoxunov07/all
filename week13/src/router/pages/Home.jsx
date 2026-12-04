import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { profile, projects, stats } from '../data/portfolio.js';

function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow">Web Programming · K0126002</p>
        <h1 id="hero-title">
          Fourteen weeks of work,
          <br />
          <em>kept in one place.</em>
        </h1>
        <p className="hero-lede">
          A project archive by <strong>{profile.name}</strong>. Everything here began as a
          lecture exercise and was rebuilt until it held up on its own.
        </p>
        <div className="hero-actions">
          <Link className="button button-solid" to="/projects">
            Browse the archive
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="button button-ghost" to="/about">
            About me
          </Link>
        </div>

        <div className="stat-row" aria-label="Archive at a glance">
          {stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="featured-title">
        <div className="section-head">
          <h2 id="featured-title">Selected work</h2>
          <Link className="text-link" to="/projects">
            All {projects.length} projects <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="project-grid">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="section section-note" aria-labelledby="note-title">
        <h2 id="note-title">How this archive is built</h2>
        <p>
          React 19 with Vite, and React Router for navigation. The layout is a single route
          element, so the navigation and footer never remount. Project pages read their record
          from the URL with <code>useParams()</code>, and any unknown address falls through to a
          designed 404.
        </p>
      </section>
    </>
  );
}

export default Home;

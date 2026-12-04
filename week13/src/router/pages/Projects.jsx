import { useMemo, useState } from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects, technologies } from '../data/portfolio.js';

function Projects() {
  const [filter, setFilter] = useState('All');

  const visible = useMemo(
    () => (filter === 'All'
      ? projects
      : projects.filter((project) => project.stack.includes(filter))),
    [filter],
  );

  return (
    <section className="section" aria-labelledby="projects-title">
      <div className="section-head section-head-wide">
        <div>
          <p className="eyebrow">Archive</p>
          <h1 id="projects-title">Every project, filterable by stack.</h1>
        </div>
        <p className="result-count" aria-live="polite">
          Showing {visible.length} of {projects.length}
        </p>
      </div>

      <div className="filter-bar" role="group" aria-label="Filter projects by technology">
        {technologies.map((tech) => (
          <button
            key={tech}
            type="button"
            className={filter === tech ? 'filter-chip is-active' : 'filter-chip'}
            aria-pressed={filter === tech}
            onClick={() => setFilter(tech)}
          >
            {tech}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className="project-grid">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <p className="empty-state">
          No project uses {filter}. Clear the filter to see the whole archive.
        </p>
      )}
    </section>
  );
}

export default Projects;

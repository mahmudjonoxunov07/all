import { Link } from 'react-router-dom';

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-number" aria-hidden="true">{project.number}</span>
        <span className="project-year">{project.year}</span>
      </div>

      <h2 className="project-title">
        <Link to={`/projects/${project.id}`}>{project.title}</Link>
      </h2>
      <p className="project-summary">{project.summary}</p>

      <ul className="chip-row" aria-label={`${project.title} technology stack`}>
        {project.stack.map((tech) => (
          <li className="chip" key={tech}>{tech}</li>
        ))}
      </ul>

      <Link className="project-cta" to={`/projects/${project.id}`}>
        Read the case study
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export default ProjectCard;

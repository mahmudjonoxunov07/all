import { Link, useNavigate, useParams } from 'react-router-dom';
import { findProject } from '../data/portfolio.js';
import NotFound from './NotFound.jsx';

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = findProject(id);

  if (!project) {
    return <NotFound message={`There is no project with the id "${id}".`} />;
  }

  return (
    <article className="section detail-page" aria-labelledby="detail-title">
      <button className="back-button" type="button" onClick={() => navigate(-1)}>
        <span aria-hidden="true">←</span> Back
      </button>

      <header className="detail-header">
        <p className="eyebrow">Case study · {project.number} / {project.year}</p>
        <h1 id="detail-title">{project.title}</h1>
        <p className="detail-role">{project.role}</p>
        <p className="detail-summary">{project.summary}</p>
      </header>

      <div className="detail-grid">
        <section aria-labelledby="highlights-title">
          <h2 id="highlights-title">What changed</h2>
          <ul className="highlight-list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <aside className="detail-aside" aria-labelledby="stack-title">
          <h2 id="stack-title">Stack</h2>
          <ul className="chip-row">
            {project.stack.map((tech) => (
              <li className="chip" key={tech}>{tech}</li>
            ))}
          </ul>

          <h2>Links</h2>
          <a className="button button-solid" href={project.link} target="_blank" rel="noreferrer">
            Open live project <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>

      <nav className="detail-footer" aria-label="Project navigation">
        <Link className="text-link" to="/projects">
          <span aria-hidden="true">←</span> Back to all projects
        </Link>
      </nav>
    </article>
  );
}

export default ProjectDetail;

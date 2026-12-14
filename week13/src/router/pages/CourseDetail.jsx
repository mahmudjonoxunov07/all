import { Link, useNavigate, useParams } from 'react-router-dom';
import { courses, findCourse } from '../data/courses.js';

function CourseDetail() {
  const { code } = useParams();
  const navigate = useNavigate();
  const course = findCourse(code);
  const index = courses.findIndex((item) => item.code === code);
  const next = courses[(index + 1) % courses.length];

  if (!course) {
    return (
      <section className="section detail-page" aria-labelledby="missing-title">
        <p className="eyebrow">Unknown course</p>
        <h1 id="missing-title">No course with the code “{code}”.</h1>
        <p className="section-note">
          The URL still rendered — the layout route stayed mounted and only the outlet
          changed. Pick a course from the catalog instead.
        </p>
        <div className="hero-actions">
          <Link className="button button-solid" to="/courses">Back to the catalog</Link>
          <button type="button" className="button button-ghost" onClick={() => navigate(-1)}>
            Go back
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="section detail-page" aria-labelledby="course-title">
      <Link className="back-button" to="/courses">
        <span aria-hidden="true">←</span> All courses
      </Link>

      <header className="detail-header">
        <p className="eyebrow">{course.code} · {course.term}</p>
        <h1 id="course-title">{course.title}</h1>
        <p className="detail-role">
          {course.instructor} · {course.credits} credits · {course.level}
        </p>
        <p className="detail-summary">{course.summary}</p>
      </header>

      <div className="detail-grid">
        <div>
          <h2>Topics</h2>
          <div className="chip-row">
            {course.topics.map((topic) => (
              <span className="chip" key={topic}>{topic}</span>
            ))}
          </div>
        </div>
        <div>
          <h2>How this page works</h2>
          <ul className="highlight-list">
            <li><code>useParams()</code> returned <code>{code}</code>.</li>
            <li>The record came from <code>data/courses.js</code>.</li>
            <li>A missing code renders an in-place fallback, not a crash.</li>
          </ul>
        </div>
      </div>

      <footer className="detail-footer">
        <button type="button" className="button button-ghost" onClick={() => navigate(-1)}>
          <span aria-hidden="true">←</span> Back
        </button>
        <Link className="button button-solid" to={`/courses/${next.code}`}>
          Next: {next.title} <span aria-hidden="true">→</span>
        </Link>
      </footer>
    </section>
  );
}

export default CourseDetail;

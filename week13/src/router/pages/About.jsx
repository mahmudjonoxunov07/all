import { profile } from '../data/portfolio.js';

function About() {
  return (
    <section className="section about-page" aria-labelledby="about-title">
      <div className="about-intro">
        <div className="portrait" role="img" aria-label={`Portrait placeholder for ${profile.name}`}>
          <span aria-hidden="true">MO</span>
        </div>

        <div>
          <p className="eyebrow">About</p>
          <h1 id="about-title">{profile.name}</h1>
          <p className="about-role">{profile.role} · {profile.location}</p>
          <p className="about-bio">{profile.bio}</p>
          <p className="about-focus">{profile.focus}</p>
        </div>
      </div>

      <div className="about-columns">
        <section aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <ol className="timeline">
            {profile.education.map((item) => (
              <li key={item.title}>
                <span className="timeline-period">{item.period}</span>
                <h3>{item.title}</h3>
                <p className="timeline-place">{item.place}</p>
                <p>{item.note}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="skills-title">
          <h2 id="skills-title">Skills</h2>
          <ul className="skill-list">
            {profile.skills.map((skill, index) => (
              <li key={skill}>
                <span className="skill-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {skill}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

export default About;

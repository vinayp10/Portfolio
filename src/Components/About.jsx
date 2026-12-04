import { CURRENT_FOCUS, EDUCATION, PROFILE } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section reveal-on-scroll">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">Engineering practical software from frontend to database</h2>
        </div>

        <div className="about-grid">
          <div className="card about-story">
            <h3>Who I Am</h3>
            <p>{PROFILE.extendedBio}</p>
            <p>
              Whether I am structuring an Express &amp; MongoDB or Django REST API, integrating
              real-time Socket.IO rooms, or working through medium and hard problems on LeetCode, I
              focus on writing clean, maintainable code and learning how production systems scale.
            </p>
            <div className="edu-coursework-wrap">
              <h4>Relevant Coursework</h4>
              <ul className="tech-list" aria-label="Relevant coursework">
                {EDUCATION.coursework.map((course) => (
                  <li key={course} className="tech-chip">
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about-side-stack">
            <div className="card">
              <div className="edu-header">
                <h3>Education</h3>
                <span className="cgpa-pill">{EDUCATION.cgpa}</span>
              </div>
              <p className="edu-school">
                {EDUCATION.school} — {EDUCATION.location}
              </p>
              <p className="edu-degree">{EDUCATION.degree}</p>
              <p className="edu-note">{EDUCATION.year}</p>
            </div>

            <div className="card">
              <h3>Currently Exploring</h3>
              <ul className="focus-list">
                {CURRENT_FOCUS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

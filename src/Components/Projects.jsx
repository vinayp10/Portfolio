import { PROFILE, PROJECTS } from '../data/portfolioData';
import { ExternalLinkIcon, GitHubIcon } from './Icons';

export default function Projects() {
  return (
    <section id="projects" className="section reveal-on-scroll">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header">
            <span className="section-eyebrow">Featured Work</span>
            <h2 className="section-title">Selected Projects &amp; Live Builds</h2>
          </div>

          <a
            href={`${PROFILE.links.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <GitHubIcon size={16} />
            <span>View All Repos</span>
          </a>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="card project-card">
              <div className="project-top">
                <span className="project-badge">{project.badge}</span>
                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-link"
                      aria-label={`${project.title} GitHub repository`}
                      title="Source code on GitHub"
                    >
                      <GitHubIcon size={18} />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-link"
                      aria-label={`${project.title} live demo`}
                      title="Open live demo"
                    >
                      <ExternalLinkIcon size={18} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <ul className="project-highlights">
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="project-footer">
                <ul className="tech-list" aria-label="Technologies used">
                  {project.tech.map((tech) => (
                    <li key={tech} className="tech-chip">
                      {tech}
                    </li>
                  ))}
                </ul>

                {(project.github || project.live) && (
                  <div className="project-cta-row">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link accent"
                      >
                        Live Demo ↗
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                      >
                        Source Code →
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

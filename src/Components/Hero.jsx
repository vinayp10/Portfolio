import { useState } from 'react';
import { HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import {
  DownloadIcon,
  ExternalLinkIcon,
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from './Icons';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="availability-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="text-gradient">{PROFILE.name}</span>.
            <br />
            Building full-stack web apps &amp; solving DSA.
          </h1>

          <p className="hero-subtitle">{PROFILE.bio}</p>

          <div className="hero-meta">
            <span className="meta-chip">
              <MapPinIcon size={15} />
              {PROFILE.location}
            </span>
            <span className="meta-chip">{PROFILE.subtitle}</span>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore Projects
            </a>
            <a
              href={PROFILE.resumeUrl}
              download="Vinay_Panchal_Resume.pdf"
              className="btn btn-secondary"
            >
              <DownloadIcon size={17} />
              <span>Download Resume</span>
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <span>View PDF</span>
              <ExternalLinkIcon size={15} />
            </a>
          </div>

          <div className="social-row" aria-label="Developer profiles">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              <GitHubIcon size={17} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              <LinkedInIcon size={17} />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              <LeetCodeIcon size={17} />
              <span>LeetCode</span>
            </a>
            <a href={`mailto:${PROFILE.email}`} className="social-pill">
              <MailIcon size={17} />
              <span>Email</span>
            </a>
          </div>
        </div>

        <aside className="hero-card" aria-label="Developer profile summary">
          <div className="hero-card-header">
            {!imgError ? (
              <img
                src={PROFILE.avatarUrl}
                alt={`${PROFILE.name} profile avatar`}
                className="avatar-img"
                width="84"
                height="84"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="avatar-fallback" aria-hidden="true">
                {PROFILE.initials}
              </div>
            )}
            <div>
              <h2 className="hero-card-name">{PROFILE.name}</h2>
              <p className="hero-card-role">{PROFILE.role}</p>
              <p className="hero-card-handle">@Vinayp10 • @Vinaypanchal</p>
            </div>
          </div>

          <div className="terminal-snippet" aria-label="Developer stack snippet">
            <div className="terminal-bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <small>profile.json</small>
            </div>
            <pre className="terminal-code">
              <code>{`{
  "education": "B.Tech CSE • 3rd Yr (6.89 CGPA)",
  "university": "Parul University",
  "stack": ["React", "Node.js", "Django", "SQL"],
  "leetcode": "138 solved (83 Medium)"
}`}</code>
            </pre>
          </div>

          <div className="stats-mini-grid">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="stat-mini">
                <strong className="stat-mini-value">{item.value}</strong>
                <span className="stat-mini-label">{item.label}</span>
                <span className="stat-mini-detail">{item.detail}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

import { LEETCODE_STATS, PROFILE } from '../data/portfolioData';
import { ExternalLinkIcon, GitHubIcon, LeetCodeIcon } from './Icons';

export default function DsaStats() {
  return (
    <section id="dsa" className="section reveal-on-scroll">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Problem Solving</span>
          <h2 className="section-title">Data Structures &amp; Algorithms</h2>
        </div>

        <div className="dsa-grid">
          <div className="card dsa-summary-card">
            <div className="dsa-header">
              <div className="dsa-title-wrap">
                <span className="dsa-icon-badge" aria-hidden="true">
                  <LeetCodeIcon size={22} />
                </span>
                <div>
                  <h3>LeetCode Profile</h3>
                  <p className="dsa-handle">@{LEETCODE_STATS.username}</p>
                </div>
              </div>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>Open Profile</span>
                <ExternalLinkIcon size={15} />
              </a>
            </div>

            <div className="dsa-total-row">
              <div>
                <span className="dsa-total-number">{LEETCODE_STATS.totalSolved}</span>
                <span className="dsa-total-label">Problems Solved</span>
              </div>
              <div className="dsa-rank-box">
                <span className="dsa-rank-label">Global Rank</span>
                <strong className="dsa-rank-value">#{LEETCODE_STATS.ranking}</strong>
              </div>
            </div>

            <div className="dsa-bars" aria-label="Solved problem breakdown by difficulty">
              {LEETCODE_STATS.breakdown.map((item) => {
                const percent = Math.round((item.count / LEETCODE_STATS.totalSolved) * 100);
                return (
                  <div key={item.difficulty} className="dsa-bar-item">
                    <div className="dsa-bar-label">
                      <span>{item.difficulty}</span>
                      <strong>
                        {item.count} <small>({percent}%)</small>
                      </strong>
                    </div>
                    <div className="dsa-progress-track" aria-hidden="true">
                      <div
                        className={`dsa-progress-fill tone-${item.tone}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card dsa-topics-card">
            <h3>Core Algorithmic Focus</h3>
            <p>
              Consistent practice solving medium- and hard-level algorithmic challenges alongside
              maintaining a dedicated DSA repository on GitHub.
            </p>

            <ul className="topic-grid">
              {LEETCODE_STATS.focusAreas.map((topic) => (
                <li key={topic} className="topic-chip">
                  {topic}
                </li>
              ))}
            </ul>

            <div className="dsa-repo-banner">
              <div>
                <h4>GitHub DSA Repository</h4>
                <p>Solutions, patterns, and practice notes</p>
              </div>
              <a
                href={PROFILE.links.dsaRepo}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
              >
                <GitHubIcon size={16} />
                <span>View DSA Repo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

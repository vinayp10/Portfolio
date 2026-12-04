import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {year} {PROFILE.name}. Built with React &amp; Vite.
        </p>

        <div className="footer-links">
          <a href={PROFILE.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={PROFILE.links.leetcode} target="_blank" rel="noreferrer">
            LeetCode
          </a>
          <a href={`mailto:${PROFILE.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}

import { CERTIFICATIONS } from '../data/portfolioData';
import { AwardIcon } from './Icons';

export default function Certifications() {
  return (
    <section id="certificates" className="section reveal-on-scroll">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Credentials</span>
          <h2 className="section-title">Certificates &amp; Coursework</h2>
        </div>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.id} className="card cert-card">
              <div className="cert-head">
                <span className="cert-icon-wrap" aria-hidden="true">
                  <AwardIcon size={20} />
                </span>
                <div>
                  <span className="cert-issuer">{cert.issuer}</span>
                  <h3 className="cert-title">{cert.title}</h3>
                </div>
                <span className="cert-category">{cert.category}</span>
              </div>
              <p className="cert-details">{cert.details}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import dividerImg from '../assets/logo-mp-divider.png';
import { DiamondMark } from './Icons';

export function AboutSection({ about }) {
  return (
    <section id="quem-somos" className="section section-obsidian">
      <div className="container">
        <div className="section-header-centered">
          <h2>{about.title}</h2>
          <img
            src={dividerImg}
            alt=""
            aria-hidden="true"
            className="brand-divider"
          />
        </div>

        <div className="office-story-panel">
          <h3>{about.officeHeading}</h3>
          <div className="office-story-copy">
            {about.officeParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="partners-grid">
          {about.partners.map((partner) => (
            <article
              key={partner.id}
              className={`partner-plate partner-plate-${partner.accent}`}
            >
              <div className="partner-portrait-frame">
                <img
                  src={partner.photo}
                  alt={`Silhueta ilustrativa de ${partner.name}`}
                  className="partner-portrait-img"
                  width="320"
                  height="380"
                  loading="lazy"
                />
                <span className="partner-photo-badge">
                  <DiamondMark className="badge-diamond" />
                  <span>{partner.photoPlaceholderLabel}</span>
                </span>
              </div>

              <div className="partner-details">
                <header className="partner-header">
                  <h3>{partner.name}</h3>
                  <p className="partner-role">{partner.role}</p>
                  <p className="partner-registry">{partner.registry}</p>
                </header>

                <div className="partner-bio">
                  <h4>{partner.bioTitle}</h4>
                  <p>{partner.bio}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

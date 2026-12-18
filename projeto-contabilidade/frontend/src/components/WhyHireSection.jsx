import dividerImg from '../assets/logo-mp-divider.png';
import { PillarIcon } from './Icons';

export function WhyHireSection({ whyHire }) {
  return (
    <section id="por-que-contratar" className="section section-surface">
      <div className="container why-layout">
        <div className="why-intro">
          <h2>
            {whyHire.titlePrefix}
            <span className="gold-keyword">{whyHire.titleHighlight}</span>
            {whyHire.titleSuffix}
          </h2>
          <img
            src={dividerImg}
            alt=""
            aria-hidden="true"
            className="brand-divider brand-divider-left"
          />
          <p className="section-lead">{whyHire.lead}</p>
        </div>

        <div className="why-ledger">
          {whyHire.pillars.map((pillar) => (
            <article key={pillar.id} className="ledger-row">
              <div className="ledger-icon-box" aria-hidden="true">
                <PillarIcon name={pillar.icon} />
              </div>
              <div className="ledger-body">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

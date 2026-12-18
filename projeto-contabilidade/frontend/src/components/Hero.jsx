import fullLogoImg from '../assets/logo-mp-full.png';
import { DiamondMark, WhatsAppIcon } from './Icons';

export function Hero({ hero, onOpenWhatsApp }) {
  return (
    <section id="inicio" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>{hero.title}</h1>
          <p className="hero-subtitle">{hero.subtitle}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => onOpenWhatsApp()}
            >
              <WhatsAppIcon />
              <span>{hero.primaryCta}</span>
            </button>

            <a href="#servicos" className="btn btn-silver-outline">
              {hero.secondaryCta}
            </a>
          </div>

          <ul className="hero-highlights" aria-label="Público atendido pelo escritório">
            {hero.audienceHighlights.map((item, index) => (
              <li key={item} className="hero-highlight-item">
                {index > 0 && <DiamondMark className="highlight-diamond" />}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-emblem-stage">
          <div className="emblem-pedestal">
            <span className="pedestal-corner pedestal-corner-tl" aria-hidden="true" />
            <span className="pedestal-corner pedestal-corner-tr" aria-hidden="true" />
            <span className="pedestal-corner pedestal-corner-bl" aria-hidden="true" />
            <span className="pedestal-corner pedestal-corner-br" aria-hidden="true" />
            <img
              src={fullLogoImg}
              alt="MP Escritório de Contabilidade"
              className="hero-logo-img"
              width="460"
              height="368"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import dividerImg from '../assets/logo-mp-divider.png';
import { ArrowUpRightIcon, DiamondMark, WhatsAppIcon } from './Icons';

export function ServicesSection({ services, onOpenWhatsApp }) {
  return (
    <section id="servicos" className="section section-surface">
      <div className="container">
        <div className="section-header-centered">
          <h2>{services.title}</h2>
          <img
            src={dividerImg}
            alt=""
            aria-hidden="true"
            className="brand-divider"
          />
          <p className="section-subtitle-centered">{services.subtitle}</p>
        </div>

        <div className="services-matrix">
          {services.items.map((service) => (
            <article key={service.id} className="service-box">
              <div className="service-box-top">
                <div className="service-meta">
                  <DiamondMark className="service-diamond" />
                  <span>{service.audienceTag}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <div className="service-box-footer">
                <button
                  type="button"
                  className="service-cta-btn"
                  onClick={() =>
                    onOpenWhatsApp({
                      message: service.whatsappMessage,
                      contextLabel: service.title,
                    })
                  }
                >
                  <WhatsAppIcon className="service-cta-icon" />
                  <span>Falar sobre este serviço</span>
                  <ArrowUpRightIcon className="service-cta-arrow" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

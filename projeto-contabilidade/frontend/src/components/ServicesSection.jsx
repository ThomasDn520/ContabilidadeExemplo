import dividerImg from '../assets/logo-mp-divider.png';
import { ArrowUpRightIcon, DiamondMark, WhatsAppIcon } from './Icons';

export function ServicesSection({ services, channels }) {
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
          {services.items.map((service) => {
            const linkProps = channels.getWhatsAppLinkProps({
              message: service.whatsappMessage,
              contextLabel: service.title,
            });

            return (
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
                  <a {...linkProps} className="service-cta-link">
                    <WhatsAppIcon className="service-cta-icon" />
                    <span>Falar sobre este serviço</span>
                    <ArrowUpRightIcon className="service-cta-arrow" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

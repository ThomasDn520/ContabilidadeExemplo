import dividerImg from '../assets/logo-mp-divider.png';
import { ArrowUpRightIcon, InstagramIcon, WhatsAppIcon } from './Icons';

export function ContactSection({ contactSection, channels }) {
  const whatsAppProps = channels.getWhatsAppLinkProps({
    contextLabel: 'Seção Entre em Contato',
  });
  const instagramProps = channels.getInstagramLinkProps();

  return (
    <section id="contato" className="section section-obsidian">
      <div className="container">
        <div className="contact-monolith">
          <h2>{contactSection.title}</h2>
          <img
            src={dividerImg}
            alt=""
            aria-hidden="true"
            className="brand-divider"
          />
          <p className="contact-description">{contactSection.description}</p>

          <div className="contact-channels">
            <a {...whatsAppProps} className="btn btn-gold">
              <WhatsAppIcon />
              <span>{contactSection.whatsappButtonLabel}</span>
            </a>

            <a {...instagramProps} className="btn btn-silver-outline">
              <InstagramIcon />
              <span>{contactSection.instagramButtonLabel}</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import dividerImg from '../assets/logo-mp-divider.png';
import { ArrowUpRightIcon, InstagramIcon, WhatsAppIcon } from './Icons';

export function ContactSection({
  contactSection,
  contact,
  onOpenWhatsApp,
  onOpenInstagram,
}) {
  return (
    <section id="contato" className="section section-obsidian">
      <div className="container">
        <div className="contact-monolith">
          <div className="contact-main">
            <h2>{contactSection.title}</h2>
            <img
              src={dividerImg}
              alt=""
              aria-hidden="true"
              className="brand-divider brand-divider-left"
            />
            <p className="contact-description">{contactSection.description}</p>

            <div className="contact-channels">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => onOpenWhatsApp()}
              >
                <WhatsAppIcon />
                <span>{contactSection.whatsappButtonLabel}</span>
              </button>

              <button
                type="button"
                className="btn btn-silver-outline"
                onClick={onOpenInstagram}
              >
                <InstagramIcon />
                <span>{contactSection.instagramButtonLabel}</span>
                <ArrowUpRightIcon />
              </button>
            </div>
          </div>

          <aside className="contact-details-panel" aria-label="Informações de atendimento">
            <dl className="contact-dl">
              <div className="contact-dl-item">
                <dt>WhatsApp Direto</dt>
                <dd>{contact.whatsappDisplay}</dd>
              </div>
              <div className="contact-dl-item">
                <dt>Instagram</dt>
                <dd>{contact.instagramHandle}</dd>
              </div>
              <div className="contact-dl-item">
                <dt>Atendimento</dt>
                <dd>{contact.coverage}</dd>
              </div>
              <div className="contact-dl-item">
                <dt>Horário</dt>
                <dd>{contact.serviceHours}</dd>
              </div>
              <div className="contact-dl-item">
                <dt>Localização</dt>
                <dd>{contact.location}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

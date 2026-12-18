import monogramImg from '../assets/logo-mp-monogram.png';
import { InstagramIcon, WhatsAppIcon } from './Icons';

export function Footer({
  brand,
  navigation,
  contact,
  onOpenWhatsApp,
  onOpenInstagram,
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <img
              src={monogramImg}
              alt="Monograma MP"
              className="footer-monogram"
              width="52"
              height="34"
            />
            <div>
              <strong className="footer-brand-title">{brand.fullName}</strong>
              <p className="footer-crc">{contact.crc}</p>
            </div>
          </div>
          <p className="footer-summary">
            Atendimento contábil e fiscal para empresas de todos os portes e pessoas físicas.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Links do rodapé">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="footer-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer-social">
          <button
            type="button"
            className="footer-channel-btn"
            onClick={() => onOpenWhatsApp()}
          >
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </button>
          <button
            type="button"
            className="footer-channel-btn"
            onClick={onOpenInstagram}
          >
            <InstagramIcon />
            <span>Instagram</span>
          </button>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          &copy; {currentYear} {brand.fullName}. Todos os direitos reservados.
        </p>
        <p className="footer-location">{contact.location}</p>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import monogramImg from '../assets/logo-mp-monogram.png';
import { CloseIcon, MenuIcon, WhatsAppIcon } from './Icons';

export function Header({ brand, navigation, onOpenWhatsApp }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#inicio" className="brand-lockup" onClick={handleNavClick}>
          <img
            src={monogramImg}
            alt="Monograma MP"
            className="brand-monogram"
            width="44"
            height="28"
          />
          <span className="brand-text">
            <strong className="brand-short">{brand.shortName}</strong>
            <span className="brand-category">{brand.categoryName}</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-gold btn-compact header-cta"
            onClick={() => onOpenWhatsApp()}
          >
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer" id="mobile-navigation">
          <nav className="container mobile-drawer-nav" aria-label="Menu móvel">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="btn btn-gold mobile-drawer-cta"
              onClick={() => {
                setMenuOpen(false);
                onOpenWhatsApp();
              }}
            >
              <WhatsAppIcon />
              <span>Falar pelo WhatsApp</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

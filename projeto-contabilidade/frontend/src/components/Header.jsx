import { useCallback, useState } from 'react';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { CloseIcon, MenuIcon, MpMonogramSvg, WhatsAppIcon } from './Icons';

export function Header({ brand, navigation, channels }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useEscapeKey(menuOpen, closeMenu);

  const headerWhatsAppProps = channels.getWhatsAppLinkProps({
    contextLabel: 'Cabeçalho',
  });

  const mobileWhatsAppProps = channels.getWhatsAppLinkProps({
    contextLabel: 'Menu Móvel',
  });

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#inicio" className="brand-lockup" onClick={closeMenu}>
          <MpMonogramSvg className="brand-monogram-svg" />
          <span className="brand-title-inline">
            <strong className="brand-short">{brand.shortName}</strong>
            <span className="brand-pipe" aria-hidden="true">
              |
            </span>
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
          <a
            {...headerWhatsAppProps}
            className="btn btn-gold btn-compact header-cta"
            aria-label="Falar pelo WhatsApp"
          >
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
            }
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
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              {...mobileWhatsAppProps}
              className="btn btn-gold mobile-drawer-cta"
              onClick={(event) => {
                closeMenu();
                mobileWhatsAppProps.onClick(event);
              }}
            >
              <WhatsAppIcon />
              <span>Falar pelo WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

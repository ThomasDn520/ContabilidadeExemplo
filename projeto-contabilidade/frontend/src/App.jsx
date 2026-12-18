import { useCallback, useState } from 'react';
import './App.css';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PreviewNoticeModal } from './components/PreviewNoticeModal';
import { ServicesSection } from './components/ServicesSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { WhyHireSection } from './components/WhyHireSection';
import { buildWhatsAppUrl, siteContent } from './data/siteContent';

export default function App() {
  const [modalState, setModalState] = useState(null);

  const handleOpenWhatsApp = useCallback((options = {}) => {
    const finalMessage =
      options.message || siteContent.contact.defaultWhatsappMessage;

    if (siteContent.contact.isPreviewMode) {
      setModalState({
        channel: 'whatsapp',
        message: finalMessage,
        contextLabel: options.contextLabel || null,
      });
      return;
    }

    const url = buildWhatsAppUrl(
      siteContent.contact.whatsappNumber,
      finalMessage
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  const handleOpenInstagram = useCallback(() => {
    if (siteContent.contact.isPreviewMode) {
      setModalState({ channel: 'instagram' });
      return;
    }

    window.open(
      siteContent.contact.instagramUrl,
      '_blank',
      'noopener,noreferrer'
    );
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalState(null);
  }, []);

  return (
    <div className="site-shell">
      <Header
        brand={siteContent.brand}
        navigation={siteContent.navigation}
        onOpenWhatsApp={handleOpenWhatsApp}
      />

      <main>
        <Hero hero={siteContent.hero} onOpenWhatsApp={handleOpenWhatsApp} />
        <WhyHireSection whyHire={siteContent.whyHire} />
        <AboutSection about={siteContent.about} />
        <ServicesSection
          services={siteContent.services}
          onOpenWhatsApp={handleOpenWhatsApp}
        />
        <ContactSection
          contactSection={siteContent.contactSection}
          contact={siteContent.contact}
          onOpenWhatsApp={handleOpenWhatsApp}
          onOpenInstagram={handleOpenInstagram}
        />
      </main>

      <Footer
        brand={siteContent.brand}
        navigation={siteContent.navigation}
        contact={siteContent.contact}
        onOpenWhatsApp={handleOpenWhatsApp}
        onOpenInstagram={handleOpenInstagram}
      />

      <WhatsAppFloat onOpenWhatsApp={handleOpenWhatsApp} />

      <PreviewNoticeModal
        modalState={modalState}
        contact={siteContent.contact}
        onClose={handleCloseModal}
      />
    </div>
  );
}

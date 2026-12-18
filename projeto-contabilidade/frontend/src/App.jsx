import { useCallback, useMemo, useState } from 'react';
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

  const handleCloseModal = useCallback(() => {
    setModalState(null);
  }, []);

  const channels = useMemo(() => {
    const { contact } = siteContent;

    return {
      contact,
      getWhatsAppLinkProps({ message, contextLabel } = {}) {
        const finalMessage = message || contact.defaultWhatsappMessage;
        const href = buildWhatsAppUrl(contact.whatsappNumber, finalMessage);

        return {
          href,
          target: '_blank',
          rel: 'noopener noreferrer',
          onClick(event) {
            if (contact.isPreviewMode) {
              event.preventDefault();
              setModalState({
                channel: 'whatsapp',
                message: finalMessage,
                contextLabel: contextLabel || null,
              });
            }
          },
        };
      },
      getInstagramLinkProps() {
        return {
          href: contact.instagramUrl,
          target: '_blank',
          rel: 'noopener noreferrer',
          onClick(event) {
            if (contact.isPreviewMode) {
              event.preventDefault();
              setModalState({ channel: 'instagram' });
            }
          },
        };
      },
    };
  }, []);

  return (
    <div className="site-shell">
      <Header
        brand={siteContent.brand}
        navigation={siteContent.navigation}
        channels={channels}
      />

      <main>
        <Hero hero={siteContent.hero} channels={channels} />
        <WhyHireSection whyHire={siteContent.whyHire} />
        <AboutSection about={siteContent.about} />
        <ServicesSection
          services={siteContent.services}
          channels={channels}
        />
        <ContactSection
          contactSection={siteContent.contactSection}
          channels={channels}
        />
      </main>

      <Footer
        brand={siteContent.brand}
        navigation={siteContent.navigation}
        channels={channels}
      />

      <WhatsAppFloat channels={channels} />

      <PreviewNoticeModal
        modalState={modalState}
        contact={siteContent.contact}
        onClose={handleCloseModal}
      />
    </div>
  );
}

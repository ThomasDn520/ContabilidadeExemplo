import { WhatsAppIcon } from './Icons';

export function WhatsAppFloat({ channels }) {
  const whatsAppProps = channels.getWhatsAppLinkProps({
    contextLabel: 'Botão Flutuante',
  });

  return (
    <a
      {...whatsAppProps}
      className="whatsapp-float"
      aria-label="Atendimento direto pelo WhatsApp"
    >
      <WhatsAppIcon className="whatsapp-float-icon" />
      <span className="whatsapp-float-label">WhatsApp</span>
    </a>
  );
}

import { WhatsAppIcon } from './Icons';

export function WhatsAppFloat({ onOpenWhatsApp }) {
  return (
    <button
      type="button"
      className="whatsapp-float"
      aria-label="Atendimento direto pelo WhatsApp"
      onClick={() => onOpenWhatsApp()}
    >
      <WhatsAppIcon className="whatsapp-float-icon" />
      <span className="whatsapp-float-label">WhatsApp</span>
    </button>
  );
}

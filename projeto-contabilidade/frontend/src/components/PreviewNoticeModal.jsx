import { useEffect, useRef } from 'react';
import monogramImg from '../assets/logo-mp-monogram.png';
import { CloseIcon, InstagramIcon, WhatsAppIcon } from './Icons';

export function PreviewNoticeModal({ modalState, contact, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!modalState) return undefined;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalState, onClose]);

  if (!modalState) return null;

  const isWhatsApp = modalState.channel === 'whatsapp';

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-modal-title"
      >
        <div className="modal-header">
          <div className="modal-brand-badge">
            <img src={monogramImg} alt="" width="34" height="22" />
            <span>Modo de Pré-Aprovação</span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close-btn"
            aria-label="Fechar aviso de demonstração"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal-content">
          <div className="modal-channel-indicator">
            {isWhatsApp ? <WhatsAppIcon /> : <InstagramIcon />}
            <h3 id="preview-modal-title">
              {isWhatsApp
                ? 'Redirecionamento para o WhatsApp Oficial'
                : 'Redirecionamento para o Instagram Oficial'}
            </h3>
          </div>

          <p className="modal-explanation">
            {isWhatsApp
              ? 'Na versão final publicada com os dados reais do escritório, este botão abrirá imediatamente a conversa no WhatsApp com a mensagem abaixo já preenchida:'
              : 'Na versão final publicada com os dados reais do escritório, este link abrirá diretamente o perfil oficial do MP Escritório de Contabilidade no Instagram.'}
          </p>

          {isWhatsApp ? (
            <div className="modal-preview-box">
              {modalState.contextLabel && (
                <p className="modal-context-tag">
                  Origem do clique: <strong>{modalState.contextLabel}</strong>
                </p>
              )}
              <blockquote className="modal-message-quote">
                “{modalState.message}”
              </blockquote>
            </div>
          ) : (
            <div className="modal-preview-box">
              <p className="modal-context-tag">
                Perfil configurado atualmente: <strong>{contact.instagramHandle}</strong>
              </p>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-gold" onClick={onClose}>
            Entendi, voltar à página
          </button>
        </div>
      </div>
    </div>
  );
}

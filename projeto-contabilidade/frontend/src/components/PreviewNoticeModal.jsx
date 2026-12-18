import { useEffect, useRef } from 'react';
import monogramImg from '../assets/logo-mp-monogram.png';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { CloseIcon, InstagramIcon, WhatsAppIcon } from './Icons';

const CHANNEL_MODAL_CONFIG = {
  whatsapp: {
    Icon: WhatsAppIcon,
    title: 'Redirecionamento para o WhatsApp Oficial',
    explanation:
      'Na versão final publicada com os dados reais do escritório, este link abrirá imediatamente a conversa no WhatsApp com a mensagem abaixo já preenchida:',
    renderDetail: (modalState) => (
      <>
        {modalState.contextLabel && (
          <p className="modal-context-tag">
            Origem do clique: <strong>{modalState.contextLabel}</strong>
          </p>
        )}
        <blockquote className="modal-message-quote">
          “{modalState.message}”
        </blockquote>
      </>
    ),
  },
  instagram: {
    Icon: InstagramIcon,
    title: 'Redirecionamento para o Instagram Oficial',
    explanation:
      'Na versão final publicada com os dados reais do escritório, este link abrirá diretamente o perfil oficial do MP Escritório de Contabilidade no Instagram.',
    renderDetail: (_modalState, contact) => (
      <p className="modal-context-tag">
        Perfil configurado atualmente: <strong>{contact.instagramHandle}</strong>
      </p>
    ),
  },
};

export function PreviewNoticeModal({ modalState, contact, onClose }) {
  const closeBtnRef = useRef(null);

  useEscapeKey(Boolean(modalState), onClose);

  useEffect(() => {
    if (modalState) {
      closeBtnRef.current?.focus();
    }
  }, [modalState]);

  if (!modalState) return null;

  const config =
    CHANNEL_MODAL_CONFIG[modalState.channel] || CHANNEL_MODAL_CONFIG.whatsapp;
  const ChannelIcon = config.Icon;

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
            <ChannelIcon />
            <h3 id="preview-modal-title">{config.title}</h3>
          </div>

          <p className="modal-explanation">{config.explanation}</p>

          <div className="modal-preview-box">
            {config.renderDetail(modalState, contact)}
          </div>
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

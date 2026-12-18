import partnerMavioImg from '../assets/partner-mavio.png';
import partnerPedroImg from '../assets/partner-pedro.png';

/**
 * Dados centralizados da Landing Page — MP Escritório de Contabilidade.
 *
 * Para publicar a versão final após aprovação/pagamento:
 * 1. Altere `isPreviewMode` para `false`.
 * 2. Preencha `whatsappNumber` (apenas dígitos com DDI 55, ex.: '5511999999999').
 * 3. Preencha `instagramUrl` e `instagramHandle` reais.
 * 4. Substitua os textos de `about`, `partners`, `services` e `institutional`.
 * 5. Troque `partnerMavioImg` e `partnerPedroImg` pelas fotos reais dos sócios.
 */
export const siteContent = {
  brand: {
    shortName: 'MP',
    categoryName: 'Escritório de Contabilidade',
    fullName: 'MP Escritório de Contabilidade',
  },

  contact: {
    isPreviewMode: true,
    whatsappNumber: '5500000000000',
    whatsappDisplay: '(00) 90000-0000 (exemplo)',
    defaultWhatsappMessage:
      'Olá! Vim pelo site do MP Escritório de Contabilidade e gostaria de conversar com um especialista.',
    instagramHandle: '@mp.contabilidade (exemplo)',
    instagramUrl: 'https://instagram.com/',
    serviceHours: 'Segunda a Sexta, das 8h30 às 18h (exemplo)',
    coverage: 'Atendimento para empresas de todos os portes e pessoas físicas — Digital e Presencial (exemplo)',
    location: 'Cidade / UF — Endereço de exemplo para aprovação',
    crc: 'CRC-UF 000000/O-0 (exemplo)',
  },

  navigation: [
    { label: 'Por que contratar', href: '#por-que-contratar' },
    { label: 'Quem somos', href: '#quem-somos' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Entre em contato', href: '#contato' },
  ],

  hero: {
    title: 'Clareza contábil e segurança fiscal para empresas e pessoas físicas.',
    subtitle:
      'O MP Escritório de Contabilidade acompanha o seu patrimônio e o seu negócio em todas as etapas — da regularidade de pessoa física à gestão completa de empresas em qualquer porte ou regime tributário.',
    primaryCta: 'Falar pelo WhatsApp',
    secondaryCta: 'Conhecer os serviços',
    audienceHighlights: [
      'Empresas de todos os portes',
      'MEI ao Lucro Real',
      'Pessoas Físicas e Autônomos',
    ],
  },

  whyHire: {
    title: 'Por que contratar um escritório de contabilidade?',
    lead:
      'Contar com acompanhamento técnico contínuo evita escolhas tributárias caras, protege contra autuações e transforma obrigações fiscais em decisões seguras.',
    pillars: [
      {
        id: 'economia-legal',
        icon: 'scale',
        title: 'Enquadramento tributário sem pagar além do necessário',
        description:
          'Analisamos a realidade de cada empresa ou contribuinte pessoa física para aplicar o regime fiscal mais vantajoso dentro da legislação vigente.',
      },
      {
        id: 'seguranca-fiscal',
        icon: 'shield',
        title: 'Conformidade e proteção perante o Fisco',
        description:
          'Mantemos declarações, apurações e obrigações acessórias rigorosamente em dia, prevenindo multas, bloqueios cadastrais e inconsistências.',
      },
      {
        id: 'tempo-foco',
        icon: 'clock',
        title: 'Liberdade para focar na sua atividade principal',
        description:
          'Assumimos a rotina burocrática e documental para que você dedique energia às vendas, à operação da empresa ou à sua carreira.',
      },
      {
        id: 'apoio-decisao',
        icon: 'compass',
        title: 'Orientação clara para crescer com previsibilidade',
        description:
          'Traduzimos relatórios contábeis e números complexos em orientações diretas para apoiar contratações, investimentos e organização patrimonial.',
      },
    ],
  },

  about: {
    title: 'Quem somos',
    officeHeading: 'A trajetória do MP Escritório de Contabilidade',
    officeParagraphs: [
      'Texto de exemplo da história do escritório: O MP Escritório de Contabilidade nasceu da união entre rigor técnico e atendimento próximo, com o propósito de oferecer suporte contábil claro tanto para empresas de todos os segmentos quanto para pessoas físicas.',
      'Texto complementar de exemplo: Aqui entrará o resumo oficial sobre como o escritório foi fundado, os valores que guiam a parceria entre os sócios e o compromisso com a segurança fiscal de cada cliente atendido.',
    ],
    partners: [
      {
        id: 'mavio',
        name: 'Mavio',
        role: 'Sócio-Fundador · Contador (exemplo)',
        registry: 'CRC 000000/O-0 (exemplo)',
        accent: 'gold',
        photo: partnerMavioImg,
        photoPlaceholderLabel: 'Foto do sócio',
        bioTitle: 'História do Mavio',
        bio: 'Texto de exemplo — História do Mavio: espaço reservado para apresentar a formação, a trajetória profissional, as áreas de especialidade contábil e a visão de atendimento do sócio Mavio.',
      },
      {
        id: 'pedro',
        name: 'Pedro',
        role: 'Sócio-Fundador · Contador (exemplo)',
        registry: 'CRC 000000/O-0 (exemplo)',
        accent: 'silver',
        photo: partnerPedroImg,
        photoPlaceholderLabel: 'Foto do sócio',
        bioTitle: 'História do Pedro',
        bio: 'Texto de exemplo — História do Pedro: espaço reservado para apresentar a formação, a experiência prática com empresas e pessoas físicas e a atuação consultiva do sócio Pedro.',
      },
    ],
  },

  services: {
    title: 'Serviços',
    subtitle:
      'Atendimento sob medida para a realidade de cada empresa ou pessoa física. Entre em contato pelo WhatsApp para entendermos a sua necessidade.',
    items: [
      {
        id: 'servico-1',
        title: 'Serviço 1',
        audienceTag: 'Empresas e Pessoas Físicas (exemplo)',
        description:
          'Descrição de exemplo do Serviço 1: espaço reservado para detalhar o escopo desta frente de atuação do escritório após definição com os sócios.',
        whatsappMessage:
          'Olá! Vim pelo site do MP Escritório de Contabilidade e gostaria de saber mais sobre o Serviço 1.',
      },
      {
        id: 'servico-2',
        title: 'Serviço 2',
        audienceTag: 'Empresas de todos os portes (exemplo)',
        description:
          'Descrição de exemplo do Serviço 2: espaço reservado para apresentar como o escritório conduz este atendimento de forma segura e personalizada.',
        whatsappMessage:
          'Olá! Vim pelo site do MP Escritório de Contabilidade e gostaria de saber mais sobre o Serviço 2.',
      },
      {
        id: 'servico-3',
        title: 'Serviço 3',
        audienceTag: 'Gestão e Conformidade (exemplo)',
        description:
          'Descrição de exemplo do Serviço 3: espaço reservado para explicar os benefícios práticos deste serviço para a rotina fiscal ou trabalhista do cliente.',
        whatsappMessage:
          'Olá! Vim pelo site do MP Escritório de Contabilidade e gostaria de saber mais sobre o Serviço 3.',
      },
      {
        id: 'servico-4',
        title: 'Serviço 4',
        audienceTag: 'Pessoa Física e Patrimônio (exemplo)',
        description:
          'Descrição de exemplo do Serviço 4: espaço reservado para descrever o acompanhamento dedicado oferecido pelo escritório nesta modalidade.',
        whatsappMessage:
          'Olá! Vim pelo site do MP Escritório de Contabilidade e gostaria de saber mais sobre o Serviço 4.',
      },
    ],
  },

  contactSection: {
    title: 'Entre em contato',
    description:
      'Converse diretamente com o nosso escritório pelo WhatsApp para tirar dúvidas, apresentar o momento da sua empresa ou solicitar acompanhamento para pessoa física. Acompanhe também nossas atualizações no Instagram.',
    whatsappButtonLabel: 'Iniciar conversa no WhatsApp',
    instagramButtonLabel: 'Seguir no Instagram',
  },
};

export function buildWhatsAppUrl(number, message) {
  const cleanDigits = String(number || '').replace(/\D/g, '');
  const encoded = encodeURIComponent(message || '');
  return `https://wa.me/${cleanDigits}${encoded ? `?text=${encoded}` : ''}`;
}

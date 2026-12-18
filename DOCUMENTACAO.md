# Documentação Inicial — Landing Page MP Contabilidade

## 1. Visão Geral do Projeto

Landing page institucional e comercial para o **MP Escritório de Contabilidade** (sócios **Mavio** e **Pedro**), projetada para gerar confiança e direcionar visitantes diretamente para atendimento via **WhatsApp**, atendendo **empresas de todos os portes e regimes, além de pessoas físicas**.

* **Fase atual (Pré-aprovação / Pré-pagamento):** Versão funcional com textos, serviços, contatos e imagens dos sócios em formato **mockado (exemplo)**, pronta para visualização do cliente na Vercel antes da entrega final com os ativos reais.
* **Conversão principal:** Contato direto via WhatsApp (links de CTA + botão flutuante), sem formulário de contato.
* **Redes sociais exibidas:** Apenas **Instagram** (além do WhatsApp).

---

## 2. Arquitetura e Stack

### 2.1 Por que não usar backend?
Como todo o fluxo de contato será **100% via WhatsApp**, não há envio de formulário, armazenamento em banco de dados ou envio de e-mails pelo servidor. Assim:

* O projeto opera como **aplicação estática (Frontend-only)** em **React 19 + Vite 8**, localizada em `projeto-contabilidade/frontend/`.
* A pasta `projeto-contabilidade/backend/` (stub em Express) será **removida do repositório** (registrado em `docs/adr/0001-frontend-only-whatsapp-conversion.md`).
* A chamada `fetch` para API externa no exemplo atual (`App.jsx`) deve ser removida.

### 2.2 Organização sugerida no Frontend
* `src/data/siteContent.js` — Arquivo único centralizando todos os dados mockados (WhatsApp, Instagram, serviços de exemplo, histórias de Mavio, Pedro e do escritório) para facilitar a troca após a aprovação/pagamento.
* `src/assets/` e `public/` — Elementos visuais derivados de `LOGOMP.jpg` (logo integrada, PNGs/SVGs auxiliares, monograma MP para header, divisor com losango, silhuetas dos sócios e favicon).
* `src/styles/` ou `src/App.css` — Remoção dos estilos conflitantes do template padrão do Vite (`src/index.css`), adoção de tipografia serifada clássica para títulos + sans-serif limpa para leitura, e variáveis CSS alinhadas à identidade visual da marca.
* `src/components/` — Separação por seções (`Header`, `Hero`, `WhyAccounting`, `AboutUs`, `Services`, `ContactCta`, `Footer`, `WhatsAppFloat`, `PreviewNoticeModal`) para manter o código limpo e fácil de ajustar.
* `index.html` — Atualização para `lang="pt-BR"`, título `MP | Escritório de Contabilidade`, meta tags básicas de SEO/Open Graph e favicon da marca.

### 2.3 Hospedagem (Vercel + GitHub)
Enquanto o domínio próprio ainda não está definido, o deploy será feito via **Vercel** conectado ao repositório no GitHub:

* **Root Directory:** `projeto-contabilidade/frontend`
* **Framework Preset:** `Vite`
* **Build Command:** `npm run build`
* **Output Directory:** `dist`

*(Quando o domínio próprio for adquirido, basta vinculá-lo nas configurações de Domains da Vercel, sem alterar o código.)*

---

## 3. Identidade Visual (Baseada em `LOGOMP.jpg`)

A logo `LOGOMP.jpg` define a personalidade da marca: **MP CONTABILIDADE**, com **M dourado metálico**, **P prateado/cromado**, linha divisória dourada com losango central e fundo **preto fosco**.

### 3.1 Regra 60 / 30 / 10 (Ajustada para legibilidade e estética premium)
Para manter sofisticação sem cansar a leitura nem parecer exagerado:

* **60% — Base Escura (Preto e Grafite Profundo):**
  * Fundo principal: `#09090B` (preto fosco)
  * Superfícies alternadas de seção e cards: `#121318` e `#181A20` (chumbo/grafite discreto para criar profundidade sem quebrar o tema escuro)
* **30% — Secundária (Prateado / Cinza-aço e Tons de Apoio):**
  * Prateado metálico / aço: `#C4C9D4` e `#9CA3AF` para textos secundários, subtítulos, ícones e detalhes inspirados no "P" prateado da logo
  * Bordas finas de cards e separadores: `rgba(196, 201, 212, 0.16)` e filetes sutis
* **10% — Destaque / Acento (Dourado da Logo + Branco Puro):**
  * Dourado elegante: `#D4AF37` / `#C6A04B` (com hover suave `#E5C56D`) aplicado pontualmente em botões principais (CTA), palavras-chave de títulos, linhas divisórias com detalhe em losango (referência direta à logo) e bordas de destaque
  * Branco puro/suave (`#FFFFFF` / `#F8FAFC`) para títulos principais e contraste nítido de leitura

### 3.2 Diretrizes Anti-Exagero ("Premium sem ser brega")
* Evitar blocos grandes com gradientes dourados chamativos ou sombras neon.
* Usar gradientes metálicos apenas em detalhes finos (linhas, ícones, bordas sutis ou botões primários discretos).
* Priorizar respiro entre seções (`padding` generoso), tipografia equilibrada (serifada clássica opcional nos títulos principais conversando com a logo + sans-serif limpa nos parágrafos) e alto contraste de texto.

---

## 4. Estrutura das Seções da Landing Page

### Seção 1 — Cabeçalho (Header)
* Monograma vetorial **MP | Escritório de Contabilidade** à esquerda (derivado de `LOGOMP.jpg` para manter nitidez em barra compacta).
* Menu de navegação com âncoras suaves: `Por que contratar`, `Quem somos`, `Serviços`, `Entre em contato`.
* Botão de destaque direto para o **WhatsApp**.
* Menu responsivo funcional no mobile (botão hambúrguer com gaveta/dropdown, substituindo o `display: none` atual).

### Seção 2 — Hero (Dobra Principal)
* Destaque visual com `LOGOMP.jpg` integrada suavemente ao fundo escuro + elementos gráficos derivados da marca.
* Título forte de posicionamento (contabilidade estratégica, clareza fiscal e segurança para empresas de todos os portes e pessoas físicas).
* Subtítulo curto explicando o benefício direto.
* **CTA Principal:** Botão direto para o **WhatsApp** (em modo mockado, abre modal/aviso elegante de prévia exibindo a mensagem contextual; em produção, abre `https://wa.me/...`).
* **CTA Secundário:** Rolagem para as seções da página.

### Seção 3 — Por que contratar um escritório de contabilidade?
Seção estratégica para gerar valor e quebrar objeções (fundamental já que **não exibiremos preços**), cobrindo empresas e pessoas físicas:
* **Economia tributária dentro da lei:** Escolha correta do regime tributário para empresas e regularidade fiscal para pessoas físicas.
* **Segurança e conformidade:** Redução de riscos com Receita Federal, multas e obrigações acessórias.
* **Mais tempo para o negócio e tranquilidade:** Menos burocracia no dia a dia para focar no crescimento.
* **Apoio nas decisões:** Visão clara dos números e planejamento financeiro com previsibilidade.

### Seção 4 — Quem somos (O Escritório, Mavio e Pedro)
* **História do Escritório:** Bloco introdutório com texto placeholder contando a proposta do **MP Escritório de Contabilidade** e sua atuação consultiva para empresas e pessoas físicas.
* **Sócios (Mavio e Pedro):** Dois cards lado a lado (empilhados no mobile), alinhados às iniciais **MP** da logo, contendo:
  * **Avatar / Silhueta estilizada em preto e dourado (SVG/PNG)** com aviso discreto `"Foto do sócio"` (protegendo a entrega até o envio das fotos reais após o pagamento).
  * Nome do sócio (**Mavio** e **Pedro**) e texto placeholder no formato `"História do Mavio — ..."` / `"História do Pedro — ..."`.

### Seção 5 — Serviços (**SEM Preços**)
* **Regra obrigatória:** Nenhum valor monetário, mensalidade, plano com preço ou tabela de honorários deve aparecer na página.
* Grade com **4 caixas de exemplo** em estado mockado (`Serviço 1`, `Serviço 2`, `Serviço 3`, `Serviço 4`), com descrição neutra de exemplo e botão `"Falar sobre este serviço"` no WhatsApp (sem preços).

### Seção 6 — Entre em contato (100% WhatsApp + Instagram)
* Chamada final convidando o visitante a conversar com a equipe do **MP Escritório de Contabilidade**.
* Botão principal para abrir conversa direta no **WhatsApp** (com aviso/modal de demonstração enquanto estiver mockado).
* Link oficial para o **Instagram** (também exibindo o aviso/modal de demonstração enquanto o `@` real estiver mockado, removendo LinkedIn e Facebook presentes no código de exemplo).
* Sem formulário de contato.

### Seção 7 — Rodapé (Footer) + Botão Flutuante
* Logo **MP Escritório de Contabilidade**, resumo rápido de links, link para WhatsApp e Instagram, campo mockado para CRC/localidade e aviso de direitos autorais.
* Botão flutuante discreto do WhatsApp no canto inferior direito para acesso rápido durante a navegação.

---

## 5. Checklist: Pré-Aprovação vs. Pós-Pagamento (Go-Live)

### Fase 1 — Prévia para Aprovação (Estado Atual do Escopo)
- [x] Remover `projeto-contabilidade/backend/` e chamadas de API no frontend.
- [x] Remover dependência visual de `index.css` e configurar tipografia (serifada clássica + sans-serif limpa).
- [x] Gerar e organizar os elementos PNG/SVG derivados de `LOGOMP.jpg` (monograma, divisores com losango, silhuetas dos sócios e favicon).
- [x] Aplicar identidade visual 60-30-10 inspirada em `LOGOMP.jpg`.
- [x] Implementar todas as seções na ordem definida (`Por que contratar...` → `Quem somos` → `Serviços` → `Entre em contato`) com dados centralizados em mock (`Serviço 1..4`, histórias de exemplo de Mavio e Pedro, WhatsApp com modal de prévia e Instagram mockados).
- [x] Inserir silhuetas em preto e dourado com etiqueta discreta `"Foto do sócio"`.
- [x] Garantir responsividade completa (desktop, tablet e mobile com menu funcional) e zero preços exibidos.
- [ ] Publicar prévia na Vercel conectada ao GitHub.

### Fase 2 — Entrega Final (Após Pagamento)
- [ ] Substituir número real de **WhatsApp** (e mensagem personalizada) e link real do **Instagram**.
- [ ] Substituir `"Serviço 1..N"` pela lista definitiva de serviços e descrições aprovadas por Mavio e Pedro.
- [ ] Substituir textos mockados de `"História do Escritório"`, `"História do Mavio"` e `"História do Pedro"`.
- [ ] Substituir as silhuetas pelas **fotos profissionais reais** dos dois sócios (otimizadas para web).
- [ ] Inserir dados institucionais reais (CRC, cidade/endereço se aplicável, e-mail institucional caso desejem exibir no rodapé).
- [ ] Configurar **domínio próprio** na Vercel + revisar SEO/Open Graph e imagem de compartilhamento.

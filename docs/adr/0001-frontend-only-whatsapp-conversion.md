# Arquitetura Frontend-Only com Conversão Direta via WhatsApp

O repositório inicial incluía um stub de backend em Express (`projeto-contabilidade/backend`) e um formulário de contato no frontend. Decidimos remover o backend e o formulário de contato, operando a landing page como aplicação estática 100% frontend (React + Vite) na Vercel com redirecionamento direto para o WhatsApp e link social apenas para o Instagram.

## Considered Options

* **Manter backend Express + formulário de contato**: Exigiria hospedar e monitorar um servidor adicional (ex.: Render), integrar envio real de e-mail/banco de dados e tratar spam/LGPD de coleta de dados, sem garantir maior conversão para o cliente.
* **Frontend estático + links diretos para WhatsApp (escolhida)**: Elimina infraestrutura de servidor, reduz custo de hospedagem para zero na Vercel e direciona o visitante para o canal em que o escritório já atende comercialmente.

## Consequences

* A pasta `projeto-contabilidade/backend` será removida do repositório (permanecendo acessível apenas no histórico do Git).
* Caso o cliente passe a exigir formulário por e-mail ou CRM no futuro, será necessário integrar um serviço de formulários (ou reintroduzir um endpoint serverless) e incluir aviso de privacidade para os dados coletados.

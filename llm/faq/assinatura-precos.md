---
title: Quanto custa a Kinbox?
description: O preço da Kinbox depende das unidades contratadas pelo workspace com cobrança mensal, e os valores atualizados ficam na página de planos.
keywords: [quanto custa, preço, preços, valores, planos, mensalidade, plano anual, teste grátis, cupom, valor licença, valor whatsapp, licença do administrador, bot incluso, facebook grátis]
publico: llm
tipo: faq
fontes:
  - web:src/pages/settings/billing/BillingV2.tsx
  - web:src/pages/settings/billing/v2/Checkout.tsx
  - api-v0:server/controllers/NewPaymentController.js
  - api-v0:server/config/constants.js
  - lacuna suporte-01-19
  - lacuna politica-comercial-02
  - lacuna politica-comercial-26
codigo:
  - web:src/pages/settings/billing/BillingV2.tsx
  - web:src/pages/settings/billing/v2/Checkout.tsx
  - web:src/pages/settings/billing/v2/UpcomingInvoiceAlert.tsx
  - web:src/stores/sessionStore.jsx
  - api-v0:server/controllers/NewPaymentController.js
  - api-v0:server/controllers/WorkspaceController.js
  - api-v0:server/config/constants.js
verificado_em: 2026-12-02
---

## Pergunta

Quanto custa a Kinbox?

## Resposta

O preço da Kinbox depende das unidades que o seu workspace contrata — licenças de membro, linhas de WhatsApp, canais de Instagram Direct, SMS mensais e, opcionalmente, um plano de Ligações WhatsApp — com cobrança mensal; os valores atualizados estão na [página de planos da Kinbox](https://www.kinbox.com.br/pricing/).

Não existem planos com nome fixo (como Básico ou Enterprise): você monta o plano conforme o que precisa, sem fidelidade no plano padrão. A contratação pela tela é mensal; para plano anual, demonstração ou conversa com o comercial sobre os seus objetivos e o melhor caminho, peça pelo WhatsApp oficial da Kinbox.

O valor mensal é a soma das unidades contratadas de licenças de membro, linhas de WhatsApp, canais de Instagram Direct, SMS mensais e, se houver, plano de Ligações WhatsApp. Telegram, e-mail, widget, Facebook e canal customizado não entram na cobrança do plano, e o bot não é item do plano; recursos de IA e ligações usam o saldo da carteira (veja [Saldo da carteira e créditos: o que consome](/docs/conceitos/saldo-e-creditos)). O proprietário e todo membro ativo ocupam uma licença, e a mesma pessoa em dois workspaces ocupa uma licença em cada workspace. Para proposta personalizada ou plano anual, fale com o comercial.

Todo workspace novo começa com **7 dias** de teste grátis, sem cartão de crédito, incluindo 10 licenças de membro e 1 linha de WhatsApp (sem Instagram). Se você tiver um código de desconto, pode aplicá-lo no campo **Cupom** durante o checkout. O saldo em reais da carteira e os pacotes avulsos de créditos de SMS são comprados à parte por Pix.

Veja mais em [Assinatura: como o plano é montado](/docs/assinatura/visao-geral) e [Assinar ou mudar o plano](/docs/assinatura/assinar-ou-mudar-plano).

## Variações

- qual o valor da kinbox por mês
- quanto custa cada licença de membro na kinbox
- quanto custa adicionar uma linha de whatsapp
- quais planos a kinbox oferece
- a kinbox tem plano anual
- a kinbox tem teste grátis
- onde vejo a tabela de preços da kinbox
- o bot custa à parte
- o administrador conta como licença
- facebook tem cobrança
- a mesma pessoa em dois workspaces paga duas licenças

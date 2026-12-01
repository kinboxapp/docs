---
title: Posso mudar a data de vencimento da assinatura?
description: Não existe opção para alterar a data de vencimento da assinatura; o ciclo mantém o mesmo dia a cada mês e há 3 dias de carência após Expira em.
keywords: [mudar data de vencimento, alterar dia de vencimento, trocar vencimento da fatura, mudar dia da cobrança, vencimento da assinatura]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-01-14
  - api-v0:server/controllers/NewPaymentController.js
  - web:src/pages/settings/billing/BillingV2.tsx
  - web:src/stores/sessionStore.jsx
codigo:
  - api-v0:server/controllers/NewPaymentController.js
  - web:src/pages/settings/billing/BillingV2.tsx
  - web:src/stores/sessionStore.jsx
verificado_em: 2026-12-01
---

## Pergunta

Posso mudar a data de vencimento da assinatura?

## Resposta

Não existe opção na Kinbox para mudar a data de vencimento da assinatura.

O vencimento segue o ciclo mensal iniciado no dia da primeira contratação: cada pagamento avança a data em **Expira em** um mês mantendo o mesmo dia. O ciclo só passa a contar de outra data se a assinatura ficar bloqueada há mais de 30 dias antes do pagamento.

Como contorno quando você precisa de margem após o vencimento, a assinatura tem **3 dias** de carência depois da data em **Expira em** antes de começarem as restrições de acesso. Veja mais em [Minha assinatura venceu ou o pagamento falhou](/docs/assinatura/assinatura-vencida) e [Assinatura: como o plano é montado](/docs/assinatura/visao-geral).

## Variações

- quero alterar o dia do vencimento do boleto da kinbox
- consigo mudar a data de cobrança do plano
- como trocar o vencimento da mensalidade para outro dia do mês
- dá para escolher o dia que a fatura vence
- posso alterar a data em expira em da assinatura
- tem como mudar o dia da renovação mensal

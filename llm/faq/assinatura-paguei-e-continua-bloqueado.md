---
title: Paguei o boleto ou o Pix e o aviso de assinatura vencida continua; o que faço?
description: O boleto pode levar até 2 dias úteis para compensar e o Pix costuma confirmar quase na hora; se o aviso continuar, confira a fatura paga, o workspace aberto e atualize a tela.
keywords: [paguei e continua bloqueado, paguei boleto e não liberou, paguei pix e não liberou, assinatura vencida depois de pagar, aviso de expirado não some, compensação do boleto, comprovante de pagamento]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-01-02
  - lacuna suporte-01-10
  - api-v0:server/controllers/NewPaymentController.js
  - web:src/pages/settings/billing/v2/CheckoutModal.tsx
  - web:src/stores/sessionStore.jsx
codigo:
  - api-v0:server/controllers/NewPaymentController.js
  - web:src/pages/settings/billing/v2/CheckoutModal.tsx
  - web:src/pages/settings/billing/v2/Invoices.tsx
  - web:src/pages/settings/billing/v2/UpcomingInvoiceAlert.tsx
  - web:src/stores/sessionStore.jsx
verificado_em: 2026-12-01
---

## Pergunta

Paguei o boleto ou o Pix e o aviso de assinatura vencida continua; o que faço?

## Resposta

O boleto pode levar até 2 dias úteis para compensar, enquanto o Pix costuma ser confirmado quase na hora (no checkout, a tela confere a cada 10 segundos e mostra "Pagamento confirmado! Seu plano foi ativado."). Quando o pagamento confirma, **Expira em** avança e o acesso volta sozinho.

Se o aviso continuar aparecendo, confira estes pontos:

- **Atualize a tela:** recarregue a página ou saia e entre de novo na Kinbox para carregar o novo status.
- **Fatura cancelada:** confira em **Configurações** → **Assinatura** → **Faturas** se você pagou a fatura que aparece como **Não pago**. Boletos ou códigos Pix guardados de antes de uma mudança de plano foram cancelados e pagá-los não libera o acesso.
- **Recarga de saldo em vez de mensalidade:** recargas da carteira ficam no **Histórico de recargas** e não pagam a assinatura; a mensalidade fica em **Faturas**.
- **Workspace diferente:** se o seu e-mail participa de mais de um workspace, confira se está olhando o workspace certo em [Trocar de workspace](/docs/conta/trocar-de-workspace).
- **Pix expirado ou bloqueio longo:** o Pix da mensalidade vence 6 dias depois de **Expira em** (depois disso é preciso gerar nova fatura por **Pagar agora**, se aparecer, ou por **Mudar plano** → **Contratar**). Se o acesso ficou bloqueado há mais de 30 dias, o novo período conta a partir da data do pagamento.

Se o problema continuar, fale com o suporte enviando o comprovante de pagamento, o nome do workspace e a data em **Expira em**. Veja mais em [Minha assinatura venceu ou o pagamento falhou](/docs/assinatura/assinatura-vencida) e [Faturas, boletos e nota fiscal](/docs/assinatura/faturas).

## Variações

- já paguei o boleto mas minha conta continua bloqueada
- fiz o pix da mensalidade e o aviso de plano expirado não sumiu
- quanto tempo demora para o boleto da kinbox compensar
- paguei a fatura e ainda aparece pagamento pendente
- enviei o pix da assinatura mas o acesso não voltou
- como mandar comprovante de pagamento para a kinbox

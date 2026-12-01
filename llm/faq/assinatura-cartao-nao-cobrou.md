---
title: Cadastrei o cartão, mas a assinatura aparece vencida; quando o cartão é cobrado?
description: O cartão de crédito é cobrado automaticamente 5 dias antes de Expira em quando a fatura é gerada, desde que a forma de pagamento da assinatura seja Cartão de crédito.
keywords: [cartão cadastrado vencido, cartão não cobrou, quando o cartão é cobrado, cobrança automática cartão, débito automático não cobrou, falha ao pagar cartão]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-01-15
  - api-v0:server/controllers/NewPaymentController.js
  - api-v0:server/modules/scheduler/NewPaymentScheduler.js
  - web:src/pages/settings/billing/v2/UpcomingInvoiceAlert.tsx
codigo:
  - api-v0:server/controllers/NewPaymentController.js
  - api-v0:server/modules/scheduler/NewPaymentScheduler.js
  - web:src/pages/settings/billing/v2/UpcomingInvoiceAlert.tsx
  - web:src/pages/settings/billing/v2/Invoices.tsx
  - web:src/pages/settings/billing/v2/CheckoutModal.tsx
verificado_em: 2026-12-01
---

## Pergunta

Cadastrei o cartão, mas a assinatura aparece vencida; quando o cartão é cobrado?

## Resposta

O cartão de crédito é cobrado quando a fatura é gerada, 5 dias antes de **Expira em**, e somente se a forma de pagamento da assinatura for **Cartão de crédito**.

Se você tem um cartão cadastrado mas a assinatura aparece vencida, verifique estas causas:

- **Forma de pagamento diferente de cartão:** ter um cartão salvo não ativa a cobrança automática se a assinatura estiver em **Boleto** ou **Pix**. Na página **Assinatura**, a faixa "Sua assinatura será renovada automaticamente em..." indica cartão, e "Sua assinatura vence em..." indica boleto ou Pix. Para mudar para cartão (com permissão **Assinatura** e fora de plano gerenciado pelo parceiro), siga **Mudar plano** → **Alterar Plano** → **Continuar** → **Cartão de crédito** → **Contratar**.
- **Cobrança recusada:** em **Faturas**, verifique se a mensalidade está com **Falha ao pagar**. Clique no status para ver o erro (a Kinbox não cobra de novo sozinha), confirme com o banco ou a operadora se a cobrança recorrente foi bloqueada e use **Tentar pagar novamente** se a opção aparecer no menu **...**.
- **Cartão inválido ou de outro sistema:** se aparecer erro informando que o cartão é de outro sistema de pagamento ou está inválido, cadastre o cartão de novo com **Adicionar novo cartão**.

Enquanto resolve o cartão, você pode regularizar o acesso pagando por **Pix** ou **Boleto**. Veja mais em [Minha assinatura venceu ou o pagamento falhou](/docs/assinatura/assinatura-vencida) e [Assinar ou mudar o plano](/docs/assinatura/assinar-ou-mudar-plano).

## Variações

- cadastrei cartão de crédito mas a kinbox não cobrou
- em que dia o cartão de crédito é cobrado na assinatura
- minha assinatura está no cartão mas aparece expirada
- por que a cobrança automática no cartão não foi feita
- aparece falha ao pagar no cartão cadastrado
- tenho cartão salvo mas continua gerando boleto

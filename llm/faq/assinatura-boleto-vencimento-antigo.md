---
title: Por que o boleto veio com data antiga, cancelado ou não aparece no DDA?
description: O boleto vence em Expira em (ou no dia da geração se já expirou), é cancelado ao mudar ou cancelar o plano e não existe no DDA quando a assinatura usa Pix ou cartão.
keywords: [boleto com vencimento antigo, boleto cancelado, dda, boleto não aparece no dda, boleto vencido, gerar novo boleto]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-01-13
  - api-v0:server/controllers/NewPaymentController.js
  - web:src/pages/settings/billing/v2/Invoices.tsx
codigo:
  - api-v0:server/controllers/NewPaymentController.js
  - web:src/pages/settings/billing/v2/Invoices.tsx
  - web:src/pages/settings/billing/v2/CheckoutModal.tsx
verificado_em: 2026-12-01
---

## Pergunta

Por que o boleto veio com data antiga, cancelado ou não aparece no DDA?

## Resposta

O boleto da mensalidade vence na data de **Expira em** do ciclo (ou no fim do dia em que é gerado, se o plano já estava expirado), é cancelado quando há uma mudança ou cancelamento de plano, e não existe — portanto não aparece no DDA do banco — quando a forma de pagamento da assinatura é **Pix** ou **Cartão de crédito**.

- **Boleto cancelado ou com data antiga:** confirmar **Mudar plano** → **Contratar** ou **Cancelar assinatura** cancela faturas em aberto. Em **Configurações** → **Assinatura** → **Faturas**, pague a fatura atual com status **Não pago**. Se não houver fatura em aberto, clique em **Gerar boleto agora** (se o botão aparecer) ou gere uma fatura nova por **Mudar plano** → **Alterar Plano** → **Continuar** → **Boleto** → **Contratar** quando faltarem 5 dias ou menos para **Expira em** ou o vencimento já tiver passado (para quem tem a permissão **Assinatura** e fora de plano gerenciado pelo parceiro).
- **Não aparece no DDA do banco:** quem paga por **Pix** ou **Cartão de crédito** não tem boleto emitido. Para receber boletos, troque a forma de pagamento para **Boleto**.
- **Data de vencimento:** o dia de vencimento não pode ser alterado pela tela.

Veja mais em [Faturas, boletos e nota fiscal](/docs/assinatura/faturas) e [Assinar ou mudar o plano](/docs/assinatura/assinar-ou-mudar-plano).

## Variações

- por que o boleto da kinbox não apareceu no dda do meu banco
- meu boleto aparece como cancelado no banco
- boleto gerado com data de vencimento antiga
- não consigo pagar o boleto porque está cancelado
- cadê o boleto no dda da empresa
- como emitir um boleto atualizado da assinatura

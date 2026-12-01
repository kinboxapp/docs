---
title: Como aplico um cupom de desconto na assinatura e por que ele é recusado?
description: Digite o código no campo Cupom na tela Checkout ou Alterar Plano; cupons inválidos, vencidos ou sem usos mostram erro e devem ser verificados com o comercial ou o suporte.
keywords: [cupom de desconto, aplicar cupom, cupom recusado, cupom não aplica, o cupom de desconto não pode mais ser reutilizado, cupom esgotado, código promocional]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-01-09
  - api-v0:server/controllers/NewPaymentController.js
  - api-v0:server/mongodb/services/DiscountCouponService.js
  - web:src/pages/settings/billing/v2/Checkout.tsx
  - web:src/pages/settings/billing/BillingV2.tsx
codigo:
  - api-v0:server/controllers/NewPaymentController.js
  - api-v0:server/mongodb/services/DiscountCouponService.js
  - web:src/pages/settings/billing/v2/Checkout.tsx
  - web:src/pages/settings/billing/BillingV2.tsx
verificado_em: 2026-12-01
---

## Pergunta

Como aplico um cupom de desconto na assinatura e por que ele é recusado?

## Resposta

Para aplicar um cupom, digite o código no campo **Cupom** na tela **Checkout** ou **Alterar Plano**, clique no botão de confirmar ao lado e avance em **Comprar** ou **Alterar Plano** (o código funciona em letras maiúsculas ou minúsculas).

- **Como o desconto funciona:** cada cupom pode dar desconto geral, por item (membros, WhatsApp, Instagram, SMS) ou aplicar uma tabela própria; quando ativo, o cartão do plano em **Assinatura** mostra o valor de desconto. Depois de aplicado, o desconto continua nas próximas mudanças de plano se o cupom for renovável e estiver dentro da validade (ou sem validade).
- **Por que o cupom é recusado:** o cupom só vale se estiver ativo, com usos restantes e dentro da validade. A mensagem "O cupom de desconto não pode mais ser reutilizado" aparece para qualquer cupom que não vale no momento, inclusive quando foi digitado errado ou já venceu; quando não há mais usos, aparece "Cupom esgotado".
- **Como obter ou resolver:** confira a digitação do código e, para pedir um cupom ou solicitar outro código válido, fale com o comercial ou com o suporte.

Veja mais em [Assinar ou mudar o plano](/docs/assinatura/assinar-ou-mudar-plano).

## Variações

- onde coloco o cupom de desconto na kinbox
- o cupom de desconto não pode mais ser reutilizado o que significa
- meu código promocional não está aplicando no plano
- o desconto do cupom continua quando eu mudo o plano
- como conseguir um cupom de desconto na kinbox
- erro de cupom esgotado na hora de assinar

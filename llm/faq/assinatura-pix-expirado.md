---
title: O QR Code ou o código Pix da fatura expirou ou deu erro; como pago?
description: O Pix da mensalidade vence 6 dias depois de Expira em e códigos de antes de uma mudança de plano são cancelados; gere outro Pix em Faturas ou por Mudar plano, ou escolha boleto ou cartão.
keywords: [qr code pix expirado, código pix inválido, pix da fatura deu erro, copia e cola pix não funciona, gerar novo pix, pagar mensalidade com pix]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-01-22
  - api-v0:server/controllers/NewPaymentController.js
  - web:src/pages/settings/billing/v2/CheckoutModal.tsx
  - web:src/pages/settings/billing/v2/Invoices.tsx
codigo:
  - api-v0:server/controllers/NewPaymentController.js
  - web:src/pages/settings/billing/v2/CheckoutModal.tsx
  - web:src/pages/settings/billing/v2/Invoices.tsx
verificado_em: 2026-12-01
---

## Pergunta

O QR Code ou o código Pix da fatura expirou ou deu erro; como pago?

## Resposta

O Pix da mensalidade vence 6 dias depois da data em **Expira em** e deixa de valer depois desse prazo (ou antes, se houve mudança de plano, pois **Mudar plano** → **Contratar** cancela faturas em aberto); para pagar, atualize a página e gere uma nova fatura.

- **Reabrir o QR Code atual:** vá em **Configurações** → **Assinatura** → **Faturas**, abra o menu **...** da fatura **Não pago** e clique em **Ver QR code**. Se houver erro de exibição, atualize a página antes de tentar de novo.
- **Gerar outro Pix:** em **Faturas**, clique em **Pagar agora** (se o botão aparecer) ou vá em **Mudar plano** → **Alterar Plano** → **Continuar** → **Pix** → **Contratar** (para quem tem a permissão **Assinatura** e fora de plano gerenciado pelo parceiro). Quando faltam 5 dias ou menos para **Expira em** ou o vencimento já passou, o painel "Pagar com Pix" gera na hora um novo QR Code e o botão **Copiar código PIX**, com "Aguardando confirmação do pagamento...".
- **Não pague um Pix antigo:** se você guardou um QR Code de antes de uma mudança de plano, aquela fatura foi cancelada e o pagamento não libera o acesso.
- **Erro persistente nos bancos:** se o código Pix continuar dando erro ao tentar pagar em diferentes bancos, escolha **Boleto** ou **Cartão de crédito** no mesmo fluxo.

Veja mais em [Faturas, boletos e nota fiscal](/docs/assinatura/faturas) e [Assinar ou mudar o plano](/docs/assinatura/assinar-ou-mudar-plano).

## Variações

- o qr code do pix da kinbox não lê no banco
- código pix copia e cola da assinatura deu inválido
- pix da mensalidade venceu como gerar outro
- erro ao pagar fatura da kinbox por pix
- quanto tempo vale o pix da mensalidade
- pix antigo não funciona para pagar o plano

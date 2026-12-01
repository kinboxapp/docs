---
title: "O que significa o erro de elegibilidade de pagamento (131042) e como cadastro ou troco o cartão na Meta?"
description: O erro 131042 indica pendência na forma de pagamento da conta do WhatsApp Business na Meta; o cadastro ou a troca do cartão precisa ser feito diretamente na Meta.
keywords: [erro 131042, "131042", business eligibility payment issue, elegibilidade de pagamento, pagamento meta, trocar cartão meta, cadastrar cartão whatsapp oficial, cartão recusado meta, forma de pagamento whatsapp business, fatura meta]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-02
  - lacuna suporte-02-31
  - api:src/modules/whatsapp-api/utils/meta-graph-error.mapper.ts
  - api-v0:server/controllers/WbaCloudController.js
  - web:src/pages/inbox/Message.tsx
codigo:
  - web:src/pages/settings/channels/whatsappCloud/**
  - web:src/pages/settings/channels/whatsapp/embed/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
  - api:src/modules/whatsapp-api/utils/meta-graph-error.mapper.ts
  - web:src/pages/inbox/Message.tsx
verificado_em: 2026-12-01
---

## Pergunta

O que significa o erro de elegibilidade de pagamento (131042) e como cadastro ou troco o cartão na Meta?

## Resposta

No **WhatsApp oficial**, o código `131042` indica uma pendência de pagamento na sua conta do WhatsApp Business na Meta — não tem relação com a mensalidade da Kinbox. A Kinbox não cobra mensagens nem templates e não exibe nem altera a forma de pagamento da Meta nas telas do canal oficial.

Como o erro aparece na Kinbox (apenas no WhatsApp oficial):

- **Na conversa da Caixa de entrada:** a mensagem fica com o ícone de alerta e o motivo devolvido pela Meta aparece sem tradução (em inglês), geralmente citando elegibilidade de pagamento da empresa (`Business eligibility payment issue`).
- **Na API pública e nas telas de template:** o erro é traduzido como `"Há uma pendência de pagamento na conta do WhatsApp Business. Verifique a forma de pagamento no WhatsApp Manager."`.

Segundo a Meta, uma forma de pagamento é exigida para mensagens cobradas; sem ela, mensagens dentro da franquia gratuita são entregues e as demais falham (as regras de cobrança são da Meta e podem mudar). Segundo orientação de suporte, as causas mais comuns são:

- Nenhuma forma de pagamento vinculada à conta do WhatsApp Business (em **Contas de mensagens** — cadastrar apenas na conta de anúncios não resolve).
- Cartão expirado, recusado ou com limite excedido.
- Débitos pendentes na conta da Meta.
- Dados fiscais ou moeda não preenchidos na conta.

### Como cadastrar ou trocar o cartão na Meta

As telas e menus abaixo são da Meta e podem mudar:

1. Acesse o Meta Business Suite pelo navegador com a conta do Facebook que administra o portfólio empresarial (antes Business Manager).
2. Abra a área de faturamento e pagamentos (ou configurações de pagamento) vinculada à conta do WhatsApp Business (**Contas de mensagens**, não a conta de anúncios).
3. Adicione o cartão como forma de pagamento e defina o novo cartão como principal.
4. Remova o cartão antigo, se houver, e quite eventuais saldos pendentes.

Depois de regularizar na Meta, o envio volta sozinho — a propagação na Meta pode levar de alguns minutos até 24 horas. Se o erro continuar após o pagamento, sair e entrar novamente na conta da Meta ou trocar o cartão resolveu parte dos casos; se persistir, fale com o suporte da Meta. Veja também [Problemas ao conectar ou enviar pelo WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/problemas-comuns).

## Variações

- apareceu business eligibility payment issue ao enviar mensagem no whatsapp oficial
- o que é o erro 131042 no whatsapp oficial
- como trocar o cartão de crédito cadastrado na meta para o whatsapp oficial
- onde cadastro a forma de pagamento da conta do whatsapp business
- paguei a fatura da kinbox mas o whatsapp oficial dá erro de pagamento
- como atualizar o cartão vencido do whatsapp oficial na meta
- erro de pagamento na meta impede envio de templates no whatsapp oficial

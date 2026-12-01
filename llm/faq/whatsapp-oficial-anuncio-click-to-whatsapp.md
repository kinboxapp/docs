---
title: Conversas que vêm de anúncio no WhatsApp são gratuitas?
description: A Kinbox não mostra se uma conversa vinda de anúncio é gratuita ou cobrada pela Meta; na conversa aparece um cartão com o anúncio de origem e a janela de 24 horas vale normalmente na Kinbox.
keywords: [anúncio whatsapp, click to whatsapp, ctwa, conversa de anúncio grátis, tráfego pago whatsapp oficial, cartão de anúncio, cobrança anúncio meta, janela de 7 dias anúncio, contador 23h, ponto de entrada gratuito]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-10
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/chat/auxiliary/parser.js
  - web:src/pages/inbox/MessageContent.tsx
codigo:
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/chat/auxiliary/parser.js
  - web:src/pages/inbox/MessageContent.tsx
  - web:src/pages/inbox/Chat/index.tsx
verificado_em: 2026-11-26
---

## Pergunta

Conversas que vêm de anúncio no WhatsApp são gratuitas?

## Resposta

A Kinbox não mostra se uma conversa vinda de anúncio foi gratuita ou cobrada pela Meta, porque a cobrança e os preços das mensagens ficam na Meta e não aparecem na Kinbox.

Quando um contato inicia conversa a partir de um anúncio no WhatsApp, a Kinbox exibe na conversa um cartão com o anúncio de origem (título, imagem e link). A janela de 24 horas vale normalmente na Kinbox para essas conversas. Veja mais em [Janela de 24 horas: quando é preciso usar um template](/docs/canais/whatsapp/whatsapp-cloud-api/janela-de-24-horas).

Segundo a Meta (regra sujeita a mudança), existe uma janela de ponto de entrada gratuito de até 7 dias para cobrança quando a empresa responde dentro da janela de atendimento (em até 24 horas, segundo orientação de suporte) a um contato que chegou por anúncio Click-to-WhatsApp: durante esse período, mensagens de marketing, utilidade, autenticação e serviço não são cobradas pela Meta (contatos cadastrados manualmente não entram nessa regra e são cobrados normalmente).

Na Kinbox, porém, o contador exibido na conversa do WhatsApp oficial acompanha apenas a janela de resposta de 24 horas após a última mensagem do contato — ele não conta os 7 dias da janela gratuita da Meta. Por isso, mesmo com a janela gratuita da Meta aberta, o contador da conversa mostrará no máximo 24 horas (por exemplo, 23h restantes).

## Variações

- lead que vem de anúncio do instagram ou facebook paga mensagem na meta
- conversa de anúncio click to whatsapp tem cobrança no whatsapp oficial
- a kinbox mostra se a conversa do anúncio é gratuita
- como a conversa vinda de anúncio aparece na kinbox
- anúncio para whatsapp muda a janela de 24 horas na kinbox
- por que o contador mostra 23h se a conversa de anúncio tem janela gratuita de 7 dias
- como funciona a janela de 7 dias de anúncio click to whatsapp na meta

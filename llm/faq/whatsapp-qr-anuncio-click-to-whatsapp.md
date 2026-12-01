---
title: Conversas de anúncio no WhatsApp por QR Code mostram a origem?
description: Nos canais por QR Code (Express e Clássica) a Kinbox lê a origem do anúncio de clique para o WhatsApp; se faltar, o canal costuma estar desatualizado.
keywords: [anúncio click to whatsapp, conversa de anúncio, origem do anúncio, mensagem inicial do anúncio, anúncio carregando, meta ads qr code, tag de origem]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-03-41
  - api-v0:server/controllers/WppController.js
  - api-v0:server/modules/chat/auxiliary/parser.js
  - web:src/components-old/chat/side/SessionInfoPlugin/CampaignBox.tsx
codigo:
  - api-v0:server/controllers/WppController.js
  - api-v0:server/modules/chat/auxiliary/parser.js
  - api-v0:server/modules/**
  - web:src/pages/inbox/MessageContent.tsx
  - web:src/components-old/chat/side/SessionInfoPlugin/CampaignBox.tsx
verificado_em: 2026-12-01
---

## Pergunta

Conversas de anúncio no WhatsApp por QR Code mostram a origem?

## Resposta

Sim. Nos canais de WhatsApp por QR Code (**Express** e **Clássica**), a Kinbox lê a origem do anúncio de clique para o WhatsApp que vem junto da primeira mensagem do contato.

Na conversa aparece um cartão com o anúncio e, no painel lateral, o bloco da campanha com **Título**, **Corpo**, **Origem** e **Mídia** (com o rótulo **Meta Ads** quando a origem é a Meta). Os relatórios ficam em [Relatórios de marketing](/docs/marketing/relatorios-de-marketing).

Se a conversa do anúncio não entra ou chega sem a mensagem inicial ou sem a origem, o canal costuma estar desatualizado: use **Atualizar canal** (só na **Clássica**) ou **Recriar** e leia o QR Code de novo; o histórico que já está na Kinbox é mantido. Conversa de anúncio que fica carregando sem fim foi relatada como limitação do aplicativo: fale com o suporte da Kinbox informando o ID do canal (**Copiar ID**), o link da conversa, a data e o horário.

Para anúncios no WhatsApp oficial, consulte a FAQ de anúncios no WhatsApp oficial.

## Variações

- conversa vinda de anúncio no whatsapp qr code mostra a origem
- anúncio click to whatsapp aparece no whatsapp express
- cliente veio do anúncio e chegou sem a mensagem inicial no qr code
- conversa de anúncio do meta ads fica carregando no whatsapp
- como ver a origem do anúncio no whatsapp por qr code

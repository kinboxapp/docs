---
title: "Dá para reagir a uma mensagem no navegador? O joinha está disponível?"
description: Sim, em conversas de WhatsApp você reage pelo botão Reagir com a barra rápida (que inclui 👍) e Mais emojis, ou clica na reação de novo para removê-la.
keywords: [reagir a mensagem, reação com emoji, joinha, curtir mensagem, mais emojis, remover reação, reação do cliente]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-04-43
  - web:src/pages/inbox/MessageReactionButton.tsx
  - web:src/pages/inbox/Message.tsx
  - api-v0:server/controllers/CallController.js
codigo:
  - web:src/pages/inbox/MessageReactionButton.tsx
  - web:src/pages/inbox/Message.tsx
  - api-v0:server/controllers/CallController.js
verificado_em: 2026-12-01
---

## Pergunta

Dá para reagir a uma mensagem no navegador? O joinha está disponível?

## Resposta

Sim, você pode reagir a mensagens no navegador em conversas de **WhatsApp**, e o joinha (`👍`) já está disponível na barra rápida de reações.

Passe o mouse sobre a mensagem e clique no botão **Reagir** (ícone de carinha). A barra rápida exibe `👍`, `❤️`, `😂`, `😮`, `😢` e `🙏` (além de um emoji recente), e o botão **Mais emojis** abre o seletor completo — não é possível editar quais emojis ficam fixos na barra rápida.

Cada mensagem aceita uma reação sua: escolher outro emoji substitui o anterior, e clicar de novo na reação já aplicada a remove. A reação enviada pelo contato aparece como um emoji pequeno no canto da mensagem com a dica "Reação do cliente".

Reagir não exige permissão específica, mas funciona apenas em conversas de **WhatsApp** (não existe em Instagram, Telegram, Facebook, Widget e e-mail), em mensagens do contato ou da equipe que já chegaram ao canal — não aparece em **Nota pro time** nem em **Mensagem removida**. No WhatsApp oficial e na conexão **Express**, a reação só fica registrada quando aceita pelo WhatsApp/Meta; fora da janela de 24 horas do WhatsApp oficial, a reação é recusada e desfeita. Veja mais em [Atender uma conversa](/docs/conversas/gerenciar-conversas).

## Variações

- como reagir com emoji a uma mensagem no whatsapp pela kinbox
- tem emoji de joinha nas reações da conversa
- como remover uma reação que coloquei na mensagem
- por que o botão reagir não aparece no instagram ou telegram
- dá para reagir a uma mensagem fora da janela de 24 horas

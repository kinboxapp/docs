---
title: Por que os contatos do Instagram aparecem como Visitante ou com número?
description: Quando a Meta não informa o nome do contato do Instagram, a Kinbox mostra Visitante com um número; o nome só é buscado em conversas novas.
keywords: [instagram visitante, contato sem nome instagram, nome do contato instagram, código no lugar do nome, conta privada instagram, "@usuário"]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-03-19
  - api-v0:server/controllers/KinboxDirectController.js
  - web:src/components-old/inbox/ConversationItem/index.tsx
codigo:
  - api-v0:server/controllers/**
  - web:src/components-old/inbox/ConversationItem/index.tsx
  - web:src/components-old/chat/side/DetailsTitle.tsx
verificado_em: 2026-12-01
---

## Pergunta

Por que os contatos do Instagram aparecem como Visitante ou com número?

## Resposta

No canal de Instagram, quando a Meta não informa o nome do contato, a Kinbox mostra **Visitante** seguido de um número (ou o identificador da conversa).

A Kinbox busca o nome (ou o `@usuário`, quando o nome não vem) e a foto apenas quando a conversa é nova e o contato ainda não tem nome. Por isso, contatos antigos que ficaram sem nome não se corrigem sozinhos. Em geral, a Meta costuma não informar os dados de contas privadas.

Para preencher o nome, edite o nome do contato manualmente na Kinbox ou monte um bot que pergunte o nome e grave no contato usando o bloco **Entrada de dados** (veja [Blocos do bot](/docs/bot/blocos-do-bot)). Veja mais em [Conectar o Instagram](/docs/canais/instagram).

## Variações

- contato do instagram aparece como visitante
- por que vem um código no lugar do nome no instagram
- clientes do direct ficam sem nome na kinbox
- conta privada do instagram não mostra nome
- como corrigir o nome visitante nos contatos do instagram
- não aparece o usuário nem a foto do contato no instagram

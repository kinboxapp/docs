---
title: Como tratar a mensagem pré-escrita de um anúncio com Palavra-chave?
description: Como usar o bloco Palavra-chave do bot para responder ou etiquetar contatos que enviam a mensagem pré-escrita de um anúncio e quando preferir source_id.
keywords: [palavra-chave anúncio, mensagem pré-escrita anúncio, tag por mensagem do anúncio, bloco palavra-chave, texto da mensagem no bot, decisão por palavra no bot]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-10
  - web:src/pages/settings/bot/drawers/EditNodeKeywordDrawer.tsx
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/auxiliary/Utils.js
codigo:
  - web:src/pages/settings/bot/**
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/chat/chatBotHandler.js
verificado_em: 2026-12-01
---

## Pergunta

Como tratar a mensagem pré-escrita de um anúncio com **Palavra-chave**?

## Resposta

Adicione um bloco **Palavra-chave** no bot que atende o canal (apenas um bot automático inicia por sessão) e cadastre a mensagem pré-escrita do anúncio exatamente como será enviada, ligando a saída ao fluxo ou à tag desejada.

**Regras que você precisa considerar:**

- O bloco **Palavra-chave** (sem entrada, com uma saída única por palavra) compara a **mensagem inteira**, sem diferenciar maiúsculas de minúsculas. Os espaços nas pontas são ignorados, mas espaços duplicados no meio, acentos e pontuação contam.
- Se o contato editar a mensagem pré-escrita antes de enviar, acrescentar texto ou mudar acento/pontuação, o bloco não casa e o fluxo segue pelo caminho normal do bot.
- A palavra-chave é verificada na mensagem que inicia o bot (em sessão nova), nas respostas de **Menu**, na **Entrada de dados** e entre blocos.
- No bot, o bloco **Decisão** não tem condição de texto da mensagem. A condição **Texto da mensagem** existe apenas em **Automações** com o gatilho **Mensagem recebida do cliente** (operadores **Contém**, **Não contém**, **É igual a**, **Não é igual a** e **Começa com**).

Para anúncios de clique para WhatsApp, a forma mais estável é usar `source_id` no bloco **Decisão** do bot, porque não depende do texto que o contato envia.

Veja [Blocos do bot](/docs/bot/blocos-do-bot) e a referência "Rotear leads por anúncio, campanha ou palavra-chave no bot".

## Variações

- bot responder diferente conforme a frase que vem do anúncio
- colocar tag quando o cliente manda a mensagem padrão do anúncio
- bloco palavra-chave não reconhece frase do instagram ads
- posso filtrar texto da mensagem na decisão do bot
- cliente alterou a frase do anúncio e o bot não desviou
- como separar fluxo por texto inicial do whatsapp

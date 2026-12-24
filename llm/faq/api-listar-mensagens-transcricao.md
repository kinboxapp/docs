---
title: O endpoint de listar mensagens da API pública retorna o campo transcription de áudios?
description: O endpoint GET /v1/conversations/{id}/messages lista as mensagens com a URL do áudio em media, mas a API pública v1 não retorna o campo transcription.
keywords: [api pública listar mensagens, get conversations messages, campo transcription api v1, transcrição de áudio na api pública, ler mensagens de áudio api kinbox, histórico da conversa pela api, get v1 conversations messages, endpoint de mensagens, paginação de mensagens cursor]
publico: llm
tipo: faq
fontes:
  - KIN-7985
  - lacuna 6b0976887b8f44290f873ccc
  - api:src/modules/messages/v1/conversations-messages.public.controller.ts
  - api:src/modules/messages/v1/messages.public.controller.ts
  - api:src/modules/messages/v1/messages.public.dto.ts
  - api:src/modules/messages/v1/messages.public.service.ts
  - api:src/modules/messages/message.helpers.ts
codigo:
  - api:src/modules/messages/v1/**
  - api:src/modules/messages/message.helpers.ts
verificado_em: 2026-12-24
---

## Pergunta

Qual endpoint da API pública lista as mensagens de uma conversa e ele retorna o campo `transcription` para mensagens de áudio?

## Resposta

O endpoint da API pública para listar as mensagens de uma conversa é `GET /v1/conversations/{id}/messages` (com paginação por `cursor`, `limit` de 1 a 100, `order` `asc` ou `desc`, `created_at_from` e `created_at_to`), e para buscar uma mensagem específica é `GET /v1/messages/{id}`. **Nenhum deles retorna o campo `transcription`** na API pública `/v1`.

Para mensagens de áudio, os campos retornados são:

- `media`: lista contendo `{ "kind": "audio", "url": "https://..." }` com o endereço do arquivo de áudio.
- `isMedia`: `true`.
- `content`: conteúdo bruto da mensagem com a referência do áudio.
- `text`: vazio (`""`) quando não há texto junto ao áudio.
- Metadados como `id`, `conversationId`, `callId`, `channelId`, `sender`, `fileName`, `externalId`, `status`, `isSent`, `isError`, `errorDescription` e `createdAt`.

A transcrição gerada pelo botão **Transcrever** na **Caixa de entrada** (ou usada internamente pelos agentes de IA) fica disponível apenas dentro da Kinbox e não é exposta nos endpoints `/v1`. Se o seu sistema externo precisa do texto de um áudio obtido pela API `/v1`, baixe o arquivo pela URL retornada em `media[].url` e faça a transcrição fora da Kinbox.

A API não tem uma rota para listar conversas (`GET /v1/conversations` não existe): para achar as conversas, liste os atendimentos em `GET /v1/sessions` ([referência](/api-reference/sessions/list-all-sessions)).

Veja também [Tokens de API](/docs/desenvolvedor/tokens-de-api).

## Variações

- como puxar a transcrição de áudio pela api pública da kinbox
- qual campo traz o texto transcrito no GET /v1/conversations/{id}/messages
- o que a api v1 retorna quando a mensagem é um áudio
- dá para ler transcrições de áudio usando token da api pública
- endpoint para listar as mensagens de uma conversa
- como baixar o histórico de mensagens pela api

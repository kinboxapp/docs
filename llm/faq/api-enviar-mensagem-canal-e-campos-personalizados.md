---
title: Como enviar mensagem pela API por um canal específico e gravar campos personalizados do contato?
description: Informe channelId em POST /v1/messages/send com um token de envio e grave campos personalizados do contato em POST /v1/contacts ou PATCH /v1/contacts/{id} usando o placeholder de GET /v1/custom-fields.
keywords: [enviar mensagem api canal específico, channelId kinbox, copiar id canal, campos personalizados api, customFields contato api, placeholder campo personalizado, erro api em inglês, callOptions contact, post v1 contacts, patch v1 contacts]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-10-17
  - web:src/pages/settings/channels/index.tsx
  - web:src/pages/settings/api/index.tsx
  - api:src/modules/messages/v1/messages.public.dto.ts
  - api:src/modules/contacts/v1/contacts.public.dto.ts
  - api:src/modules/custom-fields/custom-fields.dto.ts
  - api:src/shared/filters/all-exceptions.filter.ts
codigo:
  - web:src/pages/settings/channels/index.tsx
  - web:src/pages/settings/api/**
  - api:src/modules/messages/v1/**
  - api:src/modules/contacts/v1/**
  - api:src/modules/custom-fields/**
verificado_em: 2026-12-01
---

## Pergunta

Como escolher o canal ao enviar mensagem pela API pública e como gravar campos personalizados no contato?

## Resposta

Informe o `channelId` no corpo de `POST /v1/messages/send` usando um token criado em **Configurações** → **Integrações** → **API Tokens**.

**Como enviar por um canal específico:**

1. Em **Configurações** → **Integrações** → **API Tokens** (ou aba **API** em **Integrações**), clique em **Criar token**. No modal **Criar token de API**, preencha **Nome do token** e marque **Enviar mensagens ao cliente final** (veja [Criar um token de API](/docs/desenvolvedor/tokens-de-api)).
2. Pegue o `channelId` em **Configurações** → **Chat** → **Canais** abrindo o menu de três pontos da linha do canal e clicando em **Copiar ID**, ou consulte `GET /v1/channels` ([referência](/api-reference/channels/list-all-channels)).
3. Envie a chamada para `POST /v1/messages/send` ([referência](/api-reference/messages/send-a-message)) com `channelId`, `to` e `message`:

```json
{
  "channelId": 103,
  "to": "5511900000001",
  "message": "Olá, lembrete do seu agendamento."
}
```

**Campos personalizados do contato:**

- A rota `POST /v1/messages/send` não aceita campos personalizados; nela você pode enviar apenas nome e e-mail do contato em `callOptions.contact` (`name` e `email`).
- Para gravar campos personalizados no contato, use `POST /v1/contacts` ([criar contato](/api-reference/contacts/create-a-contact)) ou `PATCH /v1/contacts/{id}` ([atualizar contato](/api-reference/contacts/update-a-contact)), exigindo token de escrita e papel com permissão para gerenciar contatos.
- Passe o objeto `customFields` no formato `{ "<placeholder>": { "value": "<valor>" } }` (veja [Campos personalizados](/api-reference/custom-fields)). A chave é o `placeholder` devolvido por `GET /v1/custom-fields` ([listar campos personalizados](/api-reference/custom-fields/list-all-custom-fields)), geralmente o nome do campo em minúsculas (por exemplo, `cpf`). Apenas `value` é lido (o tipo vem do cadastro do campo). Um `placeholder` inexistente é ignorado sem gerar erro.

**Mensagens de erro em inglês:**

As respostas de erro da API pública vêm em inglês no formato `{ "statusCode": 400, "message": "...", "error": "Bad Request" }`. Em erros de validação, `message` vem como lista indicando qual regra não foi atendida (por exemplo, `limit must not be greater than 100`). Para mensagens de permissão de token, veja [Criar um token de API](/docs/desenvolvedor/tokens-de-api).

## Variações

- qual o nome do campo personalizado na api
- como pegar o id do canal
- api retorna erro em inglês
- mandar lembrete de outro sistema pelo whatsapp da kinbox
- integrar meu sistema com o whatsapp via api
- campo personalizado não grava no contato pela api

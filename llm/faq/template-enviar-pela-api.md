---
title: "Como envio um template automaticamente a partir de outro sistema (API da Kinbox)?"
description: Use o endpoint POST /v1/messages/send com um token de API de escopo send e um canal de WhatsApp oficial para disparar templates aprovados a partir de sistemas externos.
keywords: [enviar template api, post /v1/messages/send, api pública template, disparar template externo, agendamento externo whatsapp oficial, executeAt, bodyFields, listar templates api, get /v1/channels templates]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-44
  - api:src/modules/messages/v1/messages.public.controller.ts
  - api:src/modules/messages/v1/messages.public.dto.ts
  - api:src/modules/messages/v1/messages.public.service.ts
  - api:src/modules/channels/v1/channels.public.controller.ts
  - api:src/modules/api-tokens/api-token-scopes.ts
codigo:
  - web:src/pages/settings/channels/whatsappCloud/**
  - web:src/pages/settings/channels/whatsapp/embed/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
  - api:src/modules/messages/v1/**
  - api:src/modules/channels/v1/**
  - api:src/modules/api-tokens/**
verificado_em: 2026-12-01
---

## Pergunta

Como envio um template automaticamente a partir de outro sistema (API da Kinbox)?

## Resposta

Para enviar templates do **WhatsApp oficial** a partir de outro sistema, use o endpoint `POST /v1/messages/send` da API pública da Kinbox autenticado com um token de API (`Authorization: Bearer kb_live_...`) que tenha o escopo de envio (`send`).

### Requisitos e autenticação

- **Canal oficial obrigatório:** templates pela API funcionam apenas em canais de **WhatsApp oficial**. Sem janela de 24 horas aberta, o canal oficial exige o envio de template; com a janela aberta, o campo `message` (texto livre) também pode ser usado.
- **Token de API:** crie o token em **Configurações** → **Integrações** → **API Tokens** (exige a permissão **Integrações** ou ser proprietário do workspace) com o escopo de envio (`send`).
- **Limite de requisições:** até **300 requisições por minuto** no envio de mensagens.
- **Criação de templates:** não existe endpoint público para criar templates; crie e envie para aprovação na tela **Configurações** → **Automação** → **WhatsApp API** (permissão **Gerenciar Canais** ou proprietário do workspace).

### Como listar e enviar templates

1. **Listar os templates aprovados do canal:** chame `GET /v1/channels/{id}/templates`. O retorno lista apenas templates com status **Aprovado**, trazendo `id`, `name`, `language`, `category`, `status` e `components`.
2. **Enviar o template:** chame `POST /v1/messages/send` informando no corpo JSON:
   - `channelId`: ID do canal de WhatsApp oficial.
   - `to`: telefone do destinatário apenas com dígitos (DDI + DDD + número, até 32 caracteres — por exemplo, para `+55 11 90000-0004`, envie `"5511900000004"`).
   - `template`: objeto com `id` (ID do template na Meta) ou `name` + `language`; `components` (no formato da Meta, opcional ao enviar `id`); e `bodyFields` (array com os valores de `{{1}}`, `{{2}}` em ordem).
   - `executeAt` (opcional): data e hora em formato ISO 8601 para agendar o disparo.
   - `externalId` (opcional): identificador externo de até 50 caracteres (repetir o mesmo valor retorna erro `409`).

Exemplo mínimo de requisição (valores fictícios):

```json
{
  "channelId": 103,
  "to": "5511900000004",
  "template": {
    "id": "123456789012345",
    "bodyFields": ["Fulano", "10/10/2026"]
  }
}
```

3. **Acompanhar o envio:** a resposta retorna `{ "id": 123456, "queued": true }`. Consulte o status da fila em `GET /v1/messages/queue/{id}`, que devolve `queue_status` como `not_found`, `waiting`, `executed`, `error` ou `unknown`.

### Limitações e erros comuns

- **Botão com link dinâmico:** a API pública não documenta envio de URL dinâmica em botões de template; segundo orientação de suporte, um contorno é acionar um bot que envie o link em uma mensagem automática.
- **Erros `400` mais comuns:**
  - `"Templates are only available for official WhatsApp channels"` — o `channelId` informado não é de um canal de WhatsApp oficial.
  - `"Invalid template id"` — o `id` do template informado é inválido.
  - `"template.components or message is required"` — faltou informar `template.components` (quando necessário) ou `message`.

Veja como gerar o token em [Criar um token de API](/docs/desenvolvedor/tokens-de-api) e consulte as opções de integração em [Para desenvolvedores: API, plugins, MCP e links](/docs/desenvolvedor/visao-geral).

## Variações

- qual endpoint da api da kinbox envia template do whatsapp oficial
- como disparar template do whatsapp oficial via api externa
- consigo agendar envio de template pela api pública da kinbox
- como listar os templates aprovados de um canal pela api
- dá para criar template do whatsapp oficial pela api da kinbox
- como consultar se o template enviado pela api foi entregue na fila

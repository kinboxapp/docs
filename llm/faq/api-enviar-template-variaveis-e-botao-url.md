---
title: Como enviar um template com variáveis, botão de URL ou mídia pela API de envio?
description: Use POST /v1/messages/send com o objeto template, enviando variáveis do corpo em bodyFields, variável de botão em buttons[].urlFieldsByIndex e mídia do cabeçalho em link.
keywords: [enviar template api, post v1 messages send template, bodyFields, urlFieldsByIndex, headerFields, headerDocumentLink, template variável api, botão url dinâmica template, mídia cabeçalho template api, número internacional api kinbox, queue_status, isMedia]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-10-15
  - api:src/modules/messages/v1/messages.public.controller.ts
  - api:src/modules/messages/v1/messages.public.dto.ts
  - api:src/modules/messages/v1/messages.public.service.ts
  - api:src/modules/messages/v1/recipient-phone.helper.ts
  - api-v0:server/controllers/WbaCloudController.js
codigo:
  - api:src/modules/messages/v1/**
  - api-v0:server/controllers/WbaCloudController.js
verificado_em: 2026-12-01
---

## Pergunta

Como enviar um template do WhatsApp oficial com variáveis, botão de URL dinâmica ou mídia no cabeçalho pela API de envio?

## Resposta

Use `POST /v1/messages/send` ([referência](/api-reference/messages/send-a-message)) com o objeto `template`: as variáveis do corpo vão em `bodyFields`, a variável da URL do botão em `buttons[].urlFieldsByIndex` e a mídia do cabeçalho em `link`.

Templates funcionam apenas em canais de **WhatsApp oficial**; fora da janela de 24 horas, o canal oficial só aceita envio por template (veja [Enviar um template](/docs/canais/whatsapp/whatsapp-templates/enviar-template)).

**Como preparar a chamada:**

1. Crie um token com a permissão **Enviar** (**Enviar mensagens ao cliente final**) com um membro cujo papel permita responder conversas (veja [Criar um token de API](/docs/desenvolvedor/tokens-de-api)).
2. Obtenha o `channelId` em [Listar canais](/api-reference/channels/list-all-channels) e o `id` ou o nome do template aprovado em [Listar templates do canal](/api-reference/channels/list-channel-templates).
3. Envie `POST /v1/messages/send` com `channelId`, `to` e `template`.

**Campos do objeto `template`:**

| Campo | Para que serve |
| --- | --- |
| `id` | ID do template na Meta. Enviando só o `id`, a API busca nome, idioma e estrutura na Meta. |
| `name` e `language` | Nome e idioma do template (ex.: `pt_BR`) para enviar sem buscar na Meta pelo `id`. |
| `bodyFields` | Lista com os valores das variáveis `{{1}}`, `{{2}}`... do corpo, na ordem. Aceita chaves do contato (como `{{name}}`) quando a conversa existe. |
| `headerFields` | Lista com os textos das variáveis do cabeçalho. |
| `link` | URL da mídia do cabeçalho (o tipo de mídia vem da extensão do arquivo). |
| `headerDocumentLink` e `headerDocumentFilename` | URL e nome de arquivo de documento no cabeçalho (nome padrão: `boleto.pdf`). |
| `buttons[i].urlFieldsByIndex` | Lista cujo primeiro valor preenche a variável da URL do botão `i` (índice começa em `0`). Aceita chaves do contato quando a conversa existe. |
| `components` | Serve apenas como texto de referência; não monta a mensagem enviada à Meta. |

**Exemplos de corpo** (`5511900000001` corresponde a `+55 11 90000-0001`):

- Por `id`:

```json
{
  "channelId": 103,
  "to": "5511900000001",
  "template": {
    "id": "123456789012345",
    "bodyFields": ["Fulano", "10/10/2026"]
  }
}
```

- Por `name` e `language`:

```json
{
  "channelId": 103,
  "to": "5511900000001",
  "message": "Olá Fulano, seu pedido foi confirmado.",
  "template": {
    "name": "confirmacao_pedido",
    "language": "pt_BR",
    "bodyFields": ["Fulano"]
  }
}
```

- Com mídia no cabeçalho e botão de URL:

```json
{
  "channelId": 103,
  "to": "5511900000001",
  "template": {
    "name": "confirmacao_pedido",
    "language": "pt_BR",
    "link": "https://exemplo.com/img.png",
    "bodyFields": ["Fulano"],
    "buttons": [{ "urlFieldsByIndex": ["codigo123"] }]
  }
}
```

**Regras e acompanhamento:**

- **Mídia comum (`isMedia`):** `isMedia: true` faz `message` ser enviado como URL de mídia comum (por exemplo, um PDF em anexo fora de template). Ele não substitui o cabeçalho do template — para mídia no cabeçalho, use `template.link` ou `template.headerDocumentLink`.
- **Números de outros países:** não há nenhuma opção para ativar envio para fora do Brasil. Em canais de WhatsApp ou SMS, a API aceita números de qualquer país em `to` no formato DDI + DDD + número, apenas dígitos, de 10 a 13 dígitos; fora desse formato, retorna HTTP 400 (`"to" is not a valid phone number. Use country code + area code + number, digits only...`).
- **Resultado e fila:** no sucesso, a API responde HTTP 201 com `{ "id": "...", "queued": true }`. Acompanhe o status em `GET /v1/messages/queue/{id}` ([referência](/api-reference/messages/retrieve-queued-message-status)), que retorna `queue_status`: `waiting`, `executed`, `error` ou `not_found`. `executed` significa que a mensagem foi repassada à fila de envio, não que foi entregue ao contato; falhas posteriores aparecem em `queue_status: error` e na bolha da mensagem.
- **Erros comuns de validação (HTTP 400, 404 ou 409):**
  - `400 message, callOptions or template is required`: corpo enviado sem `message`, `template` nem `callOptions`.
  - `400 Invalid template id`: `template.id` inválido ou não encontrado na Meta.
  - `400 Templates are only available for official WhatsApp channels`: o canal informado não é de WhatsApp oficial.
  - `409 A message with this externalId was already queued`: `externalId` (até 50 caracteres) repetido em outro envio.

## Variações

- api de envio retorna erro com template
- url dinâmica no botão do template pela api
- enviar pdf como template via api
- n8n enviar template kinbox
- enviar template para número dos estados unidos
- como preencher bodyFields ao enviar template pela api

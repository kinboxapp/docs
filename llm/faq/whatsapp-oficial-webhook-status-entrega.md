---
title: Existe webhook ou API para receber o status de entrega (delivered/read) de mensagens do WhatsApp?
description: A Kinbox não envia webhook de saída nem expõe endpoint na API pública para consultar o status delivered ou read de mensagens individuais no WhatsApp oficial; os tiques aparecem na conversa, e Campanhas tem consulta própria por disparo e lead.
keywords: [webhook status de entrega whatsapp, callback delivered read, api oficial status mensagem entregue lida, evento de entrega mensagem enviada, consultar status entrega api v1]
publico: llm
tipo: faq
fontes:
  - KIN-7985
  - lacuna 6b0c94ca7b8f44290f886be9
  - api:src/modules/messages/v1/messages.public.controller.ts
  - api:src/modules/messages/v1/messages.public.dto.ts
  - api:src/modules/messages/v1/messages.public.service.ts
  - api:src/modules/workflows/workflow.enums.ts
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/chat/auxiliary/sendMessageToClient.js
  - api-v0:server/modules/EventsEnum.js
codigo:
  - api:src/modules/messages/v1/**
  - api:src/modules/workflows/workflow.enums.ts
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/chat/auxiliary/sendMessageToClient.js
  - api-v0:server/modules/EventsEnum.js
verificado_em: 2026-12-01
---

## Pergunta

Existe webhook de saída, gatilho ou endpoint na API oficial/pública da Kinbox para saber se uma mensagem enviada pelo WhatsApp foi entregue (`delivered`) ou lida (`read`) no aparelho do destinatário?

## Resposta

Não para mensagens individuais. A Kinbox processa os eventos `sent`, `delivered` e `read` da Meta internamente para exibir os tiques de envio, entrega e leitura na conversa, mas não possui webhook de saída, gatilho de **Cenários** ou de **Automações**, nem endpoint na API pública `/v1` que notifique ou consulte `delivered` e `read` de cada mensagem enviada no WhatsApp oficial.

Veja o que cada recurso da API pública `/v1` devolve hoje:

- **Fila de envio (`GET /v1/messages/queue/{id}`):** retorna apenas o status interno da fila (`waiting`, `executed`, `error`, `not_found`, `unknown`). O valor `executed` significa que a Kinbox enviou o pedido ao canal — não confirma entrega no aparelho do destinatário.
- **Consulta da mensagem (`GET /v1/messages/{id}` e `GET /v1/conversations/{id}/messages`):** traz `status`, `isSent`, `isError`, `errorDescription` e `viewedAt`. No WhatsApp oficial, assim que a Meta aceita o pedido de envio a mensagem já recebe `status: 6` e `isSent: true`, sem refletir posteriormente os eventos `delivered` ou `read` individuais. Apenas **falhas assíncronas** devolvidas pela Meta atualizam a mensagem com `isError: true`, `isSent: false` e o motivo em `errorDescription`.
- **Exceção para Campanhas:** disparos feitos por **Campanhas** atualizam o rastreamento de entrega e leitura. Pela API pública, `GET /v1/campaigns/{id}` devolve os totais em `resultCounts` (`sent`, `received`, `read`, `answered`) e `GET /v1/campaigns/{id}/chunk-leads` traz o `status` por lead (como `sent` e `read`).

Em **Cenários**, o gatilho **Mensagem de campanha enviada** dispara quando a mensagem entra na fila de envio, e não na confirmação de entrega. Veja também [Tokens de API](/docs/desenvolvedor/tokens-de-api) e [Gatilhos e ações dos cenários](/docs/cenarios/gatilhos-e-acoes).

## Variações

- como receber callback de mensagem entregue ou lida no whatsapp pela kinbox
- a api pública da kinbox informa se o contato recebeu ou leu a mensagem
- existe gatilho de automação ou cenário quando a mensagem é entregue no whatsapp
- o que significa executed em GET /v1/messages/queue
- como consultar status de entrega e leitura de uma campanha pela api

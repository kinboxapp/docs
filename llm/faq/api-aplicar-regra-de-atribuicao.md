---
title: Como aplicar uma regra de atribuição automática pela API?
description: Informe callOptions.execAutoAttributionId em POST /v1/messages/send com o ID obtido em GET /v1/assignment-rules, com ou sem mensagem ao contato.
keywords: [regra de atribuição automática api, execAutoAttributionId, assignmentRuleId, post v1 messages send callOptions, get v1 assignment rules, atribuir conversa por regra api, aplicar atribuição sem enviar mensagem, distribuição automática api, post v1 conversations assign, mcp assign regra]
publico: llm
tipo: faq
fontes:
  - lacuna 6b1155797b8f44290f8aa41c
  - lacuna 6b1156ce7b8f44290f8aa501
  - api:src/modules/messages/v1/messages.public.dto.ts
  - api:src/modules/messages/v1/messages.public.service.ts
  - api:src/modules/mcp/v1/conversations-actions.public.dto.ts
  - api:src/modules/mcp/v1/team.public.controller.ts
  - api-v0:server/controllers/CallController.js
  - api-v0:server/services/AssignmentService.js
  - web:src/components-old/forms/ActionsInput/index.tsx
codigo:
  - api:src/modules/messages/v1/**
  - api:src/modules/mcp/v1/conversations-actions.public.dto.ts
  - api-v0:server/controllers/CallController.js
  - api-v0:server/services/AssignmentService.js
verificado_em: 2026-12-03
---

## Pergunta

Como uso uma regra de atribuição automática ao enviar mensagem pela API, ou sem enviar mensagem nenhuma?

## Resposta

Passe o ID numérico da regra em `callOptions.execAutoAttributionId` no corpo de `POST /v1/messages/send` ([Enviar mensagem](/api-reference/messages/send-a-message)).

**Como usar ao enviar uma mensagem:**

1. Liste as regras em `GET /v1/assignment-rules` ([Listar regras de atribuição](/api-reference/assignment-rules/list-assignment-rules)) para pegar o ID da regra desejada. Essa rota exige a permissão **Atribuição automática** (veja [Referência de permissões](/docs/administracao/referencia-de-permissoes)).
2. Envie a chamada para `POST /v1/messages/send` com `channelId`, `to`, `message` e `callOptions`:

```json
{
  "channelId": 103,
  "to": "5511900000001",
  "message": "Olá, recebemos o seu contato.",
  "callOptions": {
    "execAutoAttributionId": 12
  }
}
```

Em `callOptions`, você também pode enviar `setGroupId` (grupo), `execBotId` (bot) e `contact` (nome e e-mail).

**Aplicar a regra sem enviar mensagem:**

Envie `POST /v1/messages/send` apenas com `channelId`, `to` e `callOptions`, sem `message` nem `template`. A rota exige pelo menos um de `message`, `callOptions` ou `template`; sem conteúdo de mensagem, ela aplica as opções sem mandar mensagem ao contato:

```json
{
  "channelId": 103,
  "to": "5511900000001",
  "callOptions": {
    "execAutoAttributionId": 12
  }
}
```

**Quando a regra é aplicada e quando não:**

- A regra só é aplicada se a sessão não tiver membro responsável. Isso vale para uma sessão nova criada pela chamada e para uma sessão aberta sem responsável; uma sessão que já tem responsável não é reatribuída.
- Sem `callOptions.execAutoAttributionId`, enviar mensagem pela API não executa a regra ativa do workspace (diferente do que ocorre quando uma mensagem chega do contato).
- Se você informar um ID de regra que não existe no workspace, a regra não é aplicada e a chamada segue sem erro.

**O que não aceita regra de atribuição:**

- `POST /v1/conversations/{id}/assign` ([Atribuir conversa](/api-reference/conversations/assign-a-conversation)) aceita apenas `operatorId` (membro específico), não regra.
- `POST /v1/conversations/{id}/group` aceita apenas `groupId`.
- O MCP da Kinbox (`conversations_write` com `assign`) também aceita apenas membro, não regra.

**Alternativa sem API:** crie uma automação com a ação **Atribuir** → **Atribuir usando uma atribuição automática** e escolha a regra no campo **Atribuição automática**. Veja [Estratégias de atribuição automática](/docs/atendimento/estrategias-de-atribuicao) e [Gatilhos, condições e ações das automações](/docs/automacao/gatilhos-e-acoes).

## Variações

- usar execAutoAttributionId em post v1 messages send
- assignmentRuleId não existe na api da kinbox
- distribuir conversa automaticamente ao enviar mensagem pela api
- aplicar regra de atribuição automática pela api sem enviar mensagem
- post v1 conversations assign aceita regra de atribuição
- onde pegar o id da regra de atribuição automática pela api
- enviar mensagem pela api não atribuiu membro automaticamente

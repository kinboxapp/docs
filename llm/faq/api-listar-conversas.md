---
title: Como listar conversas pela API pública, com filtro de canal ou tag?
description: Não existe GET /v1/conversations na API pública; liste sessões em GET /v1/sessions por período e filtre canal, tag, status ou telefone no seu sistema.
keywords: [listar conversas api, get v1 conversations, get v1 sessions, filtrar conversas por tag api, filtrar conversas por canal api, updated_at_from sessions, permissão gerenciar relatórios api, webhook conversas novas, listar atendimentos api pública]
publico: llm
tipo: faq
fontes:
  - lacuna 6b0976887b8f44290f873ccc
codigo:
  - api:src/modules/reports/session-summary/v1/**
  - api:src/modules/messages/v1/conversations-messages.public.controller.ts
  - api:src/modules/mcp/v1/conversations-actions.public.controller.ts
verificado_em: 2026-12-24
---

## Pergunta

Como listar conversas pela API pública, com filtro de canal ou tag?

## Resposta

Não existe uma rota `GET /v1/conversations` na API pública. Para listar atendimentos, use `GET /v1/sessions` ([Listar sessões](/api-reference/sessions/list-all-sessions)), em que cada item retornado é uma sessão.

**Filtros e paginação em `GET /v1/sessions`:**

- Filtros aceitos: `created_at_from`, `created_at_to`, `updated_at_from`, `updated_at_to`, `campaign_id`, `contact_id` e `call_id`.
- Paginação: `limit` de 1 a 100 (padrão 10) e `cursor`.
- Para sincronizar apenas o que mudou desde a última consulta, use `updated_at_from`.
- A rota não filtra por tag, canal, status nem telefone. Como contorno, consulte por período e filtre os dados no seu sistema — cada sessão traz as tags como IDs.

**Permissão e endereço base:** o papel do membro que criou o token precisa da permissão **Gerenciar relatórios**. Consulte o endereço base e o formato de autenticação em [Autenticação](/api-reference/authentication).

**Rotas existentes em `/v1/conversations/{id}`:** você pode ler mensagens em `GET /v1/conversations/{id}/messages` ([Listar mensagens da conversa](/api-reference/messages/list-conversation-messages)) e execuções de ferramentas em `GET /v1/conversations/{id}/agent-tool-executions`, além de agir na conversa com `POST .../resolve`, `POST .../reopen`, `POST .../assign`, `POST .../group`, `POST .../tags` e `DELETE .../tags/{tagId}`.

Se quiser receber conversas novas automaticamente sem ficar consultando a API, use webhooks.

## Variações

- existe endpoint get v1 conversations na api da kinbox
- como filtrar sessões por canal ou etiqueta na api pública
- como puxar apenas conversas atualizadas recentemente pela api
- qual permissão o token precisa para consultar get v1 sessions
- dá para listar conversas abertas ou por telefone na api v1
- quais rotas de conversas existem na api pública da kinbox
- como receber novas conversas sem fazer polling na api

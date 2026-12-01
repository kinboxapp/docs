---
title: Como consultar sessões, mensagens e tags pela API pública e por que a listagem de sessões demora?
description: Consulte sessões em GET /v1/sessions, histórico em GET /v1/conversations/{id}/messages e nomes de tags em GET /v1/tags; use filtros de data e limit 100 para consultas mais leves.
keywords: [api sessões, get v1 sessions, listar atendimentos api, tags pela api, histórico de conversa api, get v1 sessions lento, api sessions demora, erro 403 manage_reports, cursor paginação api, get v1 tags]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-10-14
  - api:src/modules/reports/session-summary/v1/session-summary.public.controller.ts
  - api:src/modules/reports/session-summary/v1/session-summary.public.dto.ts
  - api:src/modules/messages/v1/conversations-messages.public.controller.ts
  - api:src/modules/contacts/contacts.repository.ts
codigo:
  - api:src/modules/reports/session-summary/v1/**
  - api:src/modules/messages/v1/**
  - api:src/modules/contacts/v1/**
verificado_em: 2026-12-01
---

## Pergunta

Como listar atendimentos (sessões), mensagens e tags pela API pública, e por que `GET /v1/sessions` pode demorar?

## Resposta

Sessões são consultadas com `GET /v1/sessions`, o histórico de mensagens com `GET /v1/conversations/{id}/messages` e as tags vêm dentro de cada sessão (com os nomes em `GET /v1/tags`).

| Rota | O que traz | Parâmetros úteis |
| --- | --- | --- |
| `GET /v1/sessions` ([referência](/api-reference/sessions/list-all-sessions)) | Lista de sessões (`{ data, nextCursor }`, da mais recente para a mais antiga), com IDs de tags, campos personalizados, `referral`, `lastMessage`, contadores e resumo de IA. | `limit` (1 a 100, padrão 10), `cursor`, `created_at_from`, `created_at_to`, `updated_at_from`, `updated_at_to`, `campaign_id`, `contact_id`, `call_id`. Sem filtro por tag, canal, status ou telefone. |
| `GET /v1/sessions/{id}` | Uma sessão específica. | `{id}` aceita o ID da sessão ou o número do protocolo (`call.id`). |
| `GET /v1/conversations/{id}/messages` ([referência](/api-reference/messages/list-conversation-messages)) | Histórico de mensagens de uma conversa (`{id}` = ID da conversa). | `limit` (1 a 100, padrão 20), `cursor`, `order` (`asc` ou `desc`), `created_at_from`, `created_at_to`. |
| `GET /v1/messages/{id}` | Uma mensagem específica. | `{id}` da mensagem. |
| `GET /v1/tags` ([referência](/api-reference/tags/list-all-tags)) | Lista de tags com ID e nome. | — |

- **Permissão em `GET /v1/sessions`:** exige token com escopo de leitura (`read`) e que o papel de quem criou o token tenha a permissão **Gerenciar relatórios** (`manage_reports`). Sem ela, a API retorna HTTP 403 (`The role of the user who created this API token lacks permission: manage_reports`). Use o endereço base indicado em [Autenticação](/api-reference/authentication).
- **Tags:** cada sessão traz `tags` como lista de IDs numéricos; cruze com `GET /v1/tags` para obter os nomes. A rota `GET /v1/contacts` não traz tags (retorna apenas os dados do contato e `customFields`); na tela, a exportação de contatos só preenche tags no modo **Por conversa** (veja [Exportar contatos](/docs/clientes/exportar-contatos)).
- **Paginação e datas:** pagine passando `cursor` (ID da última sessão da página anterior) e `limit` até 100 (valores acima de 100 retornam HTTP 400). Datas seguem ISO 8601; sem fuso horário, vale o fuso do workspace.
- **Por que `GET /v1/sessions` pode demorar:** a primeira chamada de listagem pode levar vários segundos e não há tempo de resposta garantido. Para deixar a listagem mais leve, informe filtros de data (`created_at_from` e `created_at_to`), evite combinar `campaign_id`, `contact_id` ou `call_id` quando não precisar deles, use `limit` 100 e respeite o limite de chamadas (veja [Criar um token de API](/docs/desenvolvedor/tokens-de-api)). Como alternativa sem API, consulte os dados nos relatórios da Kinbox.

## Variações

- listar atendimentos pela api
- api de histórico de conversa
- get sessions demora muito
- como pegar as tags de um atendimento pela api
- endpoint de sessões retorna 403
- get contacts não traz tags

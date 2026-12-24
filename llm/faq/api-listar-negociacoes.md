---
title: Como paginar e filtrar as negociações em GET /v1/deals?
description: Use limit (1 a 100) e cursor com o nextCursor da resposta anterior até vir null, combinando filtros como pipeline_id, status e datas de criação ou fechamento.
keywords: [get v1 deals, listar negociações api, paginação cursor deals, nextCursor deals api, filtrar negociações por etapa api, filtrar deals por status api, limite requisições get v1 deals, permissão gerenciar negociações api, get v1 deals id, ordenação deals api]
publico: llm
tipo: faq
fontes:
  - lacuna 6b196bd789a0be384e098e93
  - api:src/modules/deals/v1/deals.public.controller.ts
  - api:src/modules/deals/v1/deals.public.dto.ts
  - api:src/modules/deals/v1/deals.public.service.ts
codigo:
  - api:src/modules/deals/v1/**
verificado_em: 2026-12-24
---

## Pergunta

Como paginar e filtrar as negociações em GET /v1/deals?

## Resposta

Use paginação por cursor com `limit` e `cursor` em `GET /v1/deals` ([Listar negociações](/api-reference/deals/list-all-deals)), que devolve `{ data, nextCursor }` sempre da negociação criada mais recentemente para a mais antiga, sem parâmetro de ordenação.

**Como paginar:**

- Informe `limit` de 1 a 100 (o padrão é 10; acima de 100 retorna HTTP 400).
- Passe o `nextCursor` recebido na resposta anterior no parâmetro `cursor` e repita até `nextCursor` vir `null`.
- Mantenha os mesmos filtros em todas as páginas. Não há paginação por offset nem por número de página.

```text
GET /v1/deals?status=open&limit=100&cursor=<nextCursor>
```

**Filtros disponíveis:** `pipeline_id`, `status` (`open`, `won` ou `lost`), `contact_id`, `organization_id`, `created_at_from`, `created_at_to`, `won_lost_date_from` e `won_lost_date_to`.

**O que não filtra:** a rota não filtra por data de atualização, etapa, responsável nem nome. Como contorno, consulte usando os filtros disponíveis e filtre o resultado no seu sistema. Para consultar uma negociação específica, use `GET /v1/deals/{id}` ([Consultar negociação](/api-reference/deals/retrieve-a-deal)).

**Permissão e limite:** o papel de quem criou o token precisa da permissão **Gerenciar negociações** (veja [Criar um token de API](/docs/desenvolvedor/tokens-de-api)). O limite é de 3 chamadas a cada 3 segundos por workspace e por rota.

## Variações

- como fazer paginação em get v1 deals na api da kinbox
- por que get v1 deals retorna erro 400 com limit acima de 100
- dá para filtrar negociações por etapa ou responsável pela api
- como filtrar negociações ganhas ou perdidas por data em get v1 deals
- get v1 deals aceita ordenação ou parâmetro de página
- qual o rate limit para listar negociações na api pública
- qual permissão o token precisa para consultar negociações na api

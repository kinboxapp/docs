---
title: Como paginar e filtrar os contatos em GET /v1/contacts?
description: Use limit (1 a 100) e cursor com o nextCursor da resposta anterior até vir null, combinando filtros como phone, email e datas de criação.
keywords: [get v1 contacts, listar contatos api, paginação cursor contatos, nextCursor contacts api, filtrar contatos por telefone email api, filtrar contatos por data criação api, filtrar contatos por tag nome campo personalizado api, customFields get v1 contacts, limite requisições get v1 contacts, get v1 contacts id]
publico: llm
tipo: faq
fontes:
  - lacuna 6b196bd689a0be384e098e91
  - api:src/modules/contacts/v1/contacts.public.controller.ts
  - api:src/modules/contacts/v1/contacts.public.dto.ts
  - api:src/modules/contacts/v1/contacts.public.service.ts
codigo:
  - api:src/modules/contacts/v1/**
verificado_em: 2026-12-31
---

## Pergunta

Como paginar e filtrar os contatos em GET /v1/contacts?

## Resposta

Use paginação por cursor com `limit` e `cursor` em `GET /v1/contacts` ([Listar contatos](/api-reference/contacts/list-all-contacts)), que devolve `{ data, nextCursor }` sempre do contato criado mais recentemente para o mais antigo, sem parâmetro de ordenação.

**Como paginar:**

- Informe `limit` de 1 a 100 (o padrão é 10; fora desse intervalo retorna HTTP 400).
- Passe o `nextCursor` recebido na resposta anterior no parâmetro `cursor` e repita até `nextCursor` vir `null`. O valor de `cursor` é numérico; outro formato retorna HTTP 400.
- Mantenha os mesmos filtros em todas as páginas. Não há paginação por offset nem por número de página.

```text
GET /v1/contacts?created_at_from=2026-12-01T00:00:00Z&limit=100&cursor=<nextCursor>
```

**Filtros disponíveis:** `phone` (busca variações com e sem o DDI 55), `email` (correspondência exata), `created_at_from` e `created_at_to` (datas ISO 8601).

**O que não filtra:** a rota não filtra por data de atualização, nome, tag nem campo personalizado. Como contorno, percorra as páginas e filtre no seu sistema. Para consultar um único contato, use `GET /v1/contacts/{id}` ([Consultar contato](/api-reference/contacts/retrieve-a-contact)), que retorna HTTP 404 se não existir.

**Campos, token e limite:** cada contato traz, entre outros, `notes` (observações) e `customFields` no formato `{ "<placeholder>": { "value", "type" } }` (veja [Campos personalizados](/api-reference/custom-fields)). Campos sem valor não aparecem, e valores de campos ocultos para quem criou o token não vêm. A rota exige token com escopo de leitura ([Criar um token de API](/docs/desenvolvedor/tokens-de-api)) e aceita 3 chamadas a cada 3 segundos (acima disso, HTTP 429).

## Variações

- como fazer paginação em get v1 contacts na api da kinbox
- por que get v1 contacts retorna erro 400 no limit ou no cursor
- dá para filtrar contatos por nome tag ou campo personalizado na api
- como buscar contato por telefone ou e-mail em get v1 contacts
- como vêm os campos personalizados customfields e notes na lista de contatos
- qual o limite de requisições de get v1 contacts na api pública
- existe paginação por página ou offset para listar contatos na api

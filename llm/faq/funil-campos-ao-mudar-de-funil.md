---
title: Os campos personalizados e o rastreamento vão junto quando a negociação muda de funil?
description: Ao mover uma negociação para outro funil, campos personalizados e rastreamento continuam nela; duplicar pela tela leva os campos visíveis no destino, sem rastreamento de anúncio, e não existe cópia automática por bot ou Cenários.
keywords: [mudar negociação de funil campos personalizados, mover negócio outro funil rastreamento, copiar campos personalizados para outro funil, duplicar negociação funil, funil operacional mover negócio, criar negócio copiar campos cenário, origem anúncio utm outro funil, mover todos os negócios]
publico: llm
tipo: faq
fontes:
  - KIN-8220
  - kinboxapp/kinbox-api-v2#797
  - kinboxapp/kinbox-web#1191
  - lacuna 6b11611a7b8f44290f8aad1f
  - api:src/modules/deals/deals.service.ts
  - api:src/modules/deals/deals.dto.ts
  - api:src/modules/pipelines/pipeline.schema.ts
  - api:src/modules/workflows/entities/deal/deal.workflow.ts
  - web:src/pages/crm/deals/DealsActions/PipelineActionsModal.tsx
  - web:src/components-old/forms/ActionsInput/index.tsx
  - web:src/components-old/forms/InputVariable/useVariables.tsx
codigo:
  - api:src/modules/deals/deals.service.ts
  - api:src/modules/pipelines/pipeline.schema.ts
  - api:src/modules/workflows/entities/deal/**
  - web:src/pages/crm/deals/DealsActions/PipelineActionsModal.tsx
  - web:src/pages/crm/deals/ViewDeal/DuplicateDealModal.tsx
verificado_em: 2026-12-28
---

## Pergunta

Quando a negociação vai para outro funil, os campos personalizados e o rastreamento de origem vão junto? Dá para copiar automaticamente para uma negociação nova?

## Resposta

Sim, quando você move a negociação para outro funil: ela continua sendo a mesma negociação, então os campos personalizados e o rastreamento de origem (anúncio, UTM, clique) ficam como estavam. Isso vale em todos os caminhos para trocar de funil e etapa: editar a negociação manualmente, usar a ação em lote **Mover todos os negócios** (veja [Ações em lote no funil](/docs/crm/acoes-em-lote)), usar no bot a ação **Mudar etapa da negociação** (**Funil de vendas** e **Etapa do funil**) ou usar em **Cenários** o nó **Atualizar negócio** → **Mudar etapa** (**Funil** e **Etapa**).

Nada se perde porque os campos personalizados de negociação valem para todas as negociações do workspace, e não para um funil isolado. Cada funil pode apenas marcar alguns desses campos como obrigatórios.

**Exceção do Funil Operacional:** ao mover uma negociação para um **Funil Operacional**, o valor é zerado, os produtos são removidos e a negociação recebe um número de ticket. Mesmo assim, os campos personalizados e o rastreamento continuam.

**Negociação nova em outro funil:** existe a opção manual **Duplicar para outro funil** pela tela (menu **⋯** da negociação aberta; veja [Trabalhar com negociações no funil](/docs/crm/gerenciando-funil-de-vendas#duplicar-para-outro-funil)). A cópia leva nome, valor, produtos (exceto em **Funil Operacional**), responsável, grupo, contato, organização, conversa, tags, campos personalizados, descrição, previsão de fechamento, origem e campanha, e nasce **Aberta** na etapa escolhida. Não vão para a cópia: anotações (comentários), arquivos, tarefas, histórico, campos ocultos pela regra **Somente mostrar campos personalizados selecionados** no funil de destino (listados na janela em **Não vão para a cópia**) e o rastreamento de anúncio (a cópia não conta como nova negociação vinda de anúncio). Continua não existindo duplicação automática, regra de funil para criar outra negociação ao ganhar, nem cópia automática de campos ou rastreamento ao criar uma negociação nova pelo bot (**Criar negociação**) ou por **Cenários** (**Criar negócio**). O rastreamento de uma negociação nova criada pelo bot ou por **Cenários** é calculado na criação a partir da conversa e do contato (como anúncio de clique), não copiado de outra negociação; automações e API não gravam esse rastreamento.

**Contorno para copiar campos personalizados automaticamente em negociação nova:** em **Cenários**, use o nó **Buscar negócio** (campo **Modo de busca**: **Um negócio** ou **Todos por funil**) para obter a negociação de origem e, no nó **Criar negócio**, preencha cada campo personalizado com a variável da negociação encontrada (no seletor de variáveis, aparecem como `(Campo Personalizado) …`, no formato `{deal:custom_field:<placeholder>}`). Veja [Criar e publicar um cenário](/docs/cenarios/criar-um-cenario).

## Variações

- mover negócio de um funil para outro perde os campos personalizados
- rastreamento de anúncio e utm acompanha a negociação ao trocar de funil
- tem como duplicar negociação para outro funil mantendo os campos
- criar novo negócio em outro funil ao ganhar e copiar os campos personalizados
- mover negociação para funil operacional zera valor e apaga campos
- copiar campos personalizados de um negócio para outro em cenários

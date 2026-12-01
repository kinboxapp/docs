---
title: A Kinbox envia eventos para a Meta Conversions API (CAPI), Pixel ou Conjunto de dados?
description: A Kinbox não possui integração nativa para enviar eventos de conversão (CAPI, Pixel, Dataset ou eventos CTWA) para a Meta; o app Meta Ads é somente leitura, e o envio manual pode ser feito por Requisição HTTP em Cenários.
keywords: [meta conversions api, capi, api de conversões meta, enviar evento pixel, conjunto de dados meta, dataset meta, evento ctwa, página associada meta, disparar conversão facebook ads]
publico: llm
tipo: faq
fontes:
  - lacuna 6b0b15717b8f44290f8809b0
  - lacuna 6b0b156e7b8f44290f8809ad
  - api:src/modules/marketing/meta-ads/meta-ads.constants.ts
  - api:src/modules/marketing/meta-ads/meta-ads.controller.ts
  - api:src/modules/deals/deal-attribution.helper.ts
  - api:src/modules/workflows/workflow.enums.ts
  - web:src/pages/settings/integrations/Apps.tsx
  - web:src/components-old/forms/ActionsInput/index.tsx
codigo:
  - api:src/modules/marketing/meta-ads/**
  - api:src/modules/deals/deal-attribution.helper.ts
  - api:src/modules/workflows/workflow.enums.ts
  - web:src/pages/settings/integrations/Apps.tsx
  - web:src/components-old/forms/ActionsInput/**
verificado_em: 2026-12-01
---

## Pergunta

A Kinbox tem integração nativa com a Meta Conversions API (API de Conversões / CAPI) para enviar eventos de Pixel, Conjunto de dados (dataset) ou CTWA?

## Resposta

Não. A Kinbox não possui integração, ação nem configuração nativa para enviar eventos para a Meta Conversions API (CAPI), Pixel ou Conjunto de dados (dataset) — inclusive para eventos de anúncios Click to WhatsApp (CTWA).

O que existe nativamente na Kinbox para anúncios da Meta é:

- **Leitura de métricas ([Conectar o Meta Ads](/docs/marketing/meta-ads)):** o app **Meta Ads** é somente leitura e importa dados das suas campanhas para os relatórios de marketing, sem enviar eventos de volta à Meta.
- **Atribuição interna de origem:** quando um contato chega por anúncio Click to WhatsApp (ou pelo [Tracking](/docs/marketing/tracking) do site), a Kinbox captura parâmetros como `ctwa_clid` e `fbclid` para atribuir a origem da negociação dentro do CRM.

Se você precisa disparar eventos para a API de Conversões da Meta (como compra ou qualificação de lead), o contorno é usar a ação **Requisição HTTP** em [Cenários](/docs/cenarios/criar-um-cenario) (ou **Chamar endpoint** no [Bot](/docs/bot/blocos-do-bot)) para enviar o payload diretamente ao endpoint da Meta com o seu token e ID do conjunto de dados. Erros de validação como página associada ou conjunto de dados inválido vêm diretamente da API da Meta e precisam ser conferidos no Gerenciador de Eventos da Meta.

## Variações

- como configurar a api de conversões da meta na kinbox
- dá para enviar eventos ctwa de volta para o facebook ads pela kinbox
- onde coloco o id do pixel ou conjunto de dados da meta na kinbox
- erro de conjunto de dados ou página associada na meta conversion api
- a integração do meta ads na kinbox dispara eventos de conversão

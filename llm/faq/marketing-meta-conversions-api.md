---
title: "Como enviar eventos de conversão (API de Conversões, Pixel) para a Meta pela Kinbox?"
description: O bloco Integração do bot envia eventos para a Meta Conversions API, levando o identificador do clique quando a conversa veio de anúncio de clique para o WhatsApp.
keywords: [meta conversions api, capi, api de conversões meta, enviar evento pixel, conjunto de dados meta, dataset meta, evento ctwa, página associada meta, disparar conversão facebook ads, meta conversão, conversions api, pixel id, token api de conversões, evento lead qualificado, evento compra, ctwa_clid, enviar conversão do crm para meta, integração meta conversão bot]
publico: llm
tipo: faq
fontes:
  - lacuna 6b0b15717b8f44290f8809b0
  - lacuna 6b0b156e7b8f44290f8809ad
  - lacuna suporte-10-03
  - api:src/modules/marketing/meta-ads/meta-ads.constants.ts
  - api:src/modules/marketing/meta-ads/meta-ads.controller.ts
  - api:src/modules/deals/deal-attribution.helper.ts
  - api:src/modules/workflows/workflow.enums.ts
  - api-v0:server/auxiliary/BotIntegrations.js
  - api-v0:server/modules/chat/botFlowV2.js
  - web:src/pages/settings/integrations/Apps.tsx
  - web:src/components-old/forms/ActionsInput/index.tsx
  - web:src/pages/settings/bot/drawers/EditNodeIntegrationDrawer.tsx
codigo:
  - api:src/modules/marketing/meta-ads/**
  - api:src/modules/deals/deal-attribution.helper.ts
  - api:src/modules/workflows/workflow.enums.ts
  - api-v0:server/auxiliary/BotIntegrations.js
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/meta/**
  - web:src/pages/settings/integrations/Apps.tsx
  - web:src/components-old/forms/ActionsInput/**
  - web:src/pages/settings/bot/drawers/EditNodeIntegrationDrawer.tsx
verificado_em: 2026-12-01
---

## Pergunta

Como enviar eventos de conversão (como lead qualificado ou compra) para a API de Conversões da Meta a partir do bot da Kinbox?

## Resposta

A Kinbox envia eventos para a API de Conversões da Meta pelo bloco **Integração** do bot, selecionando a opção **Enviar evento para a Meta Conversions API**.

Você precisa do token da API de Conversões e do Pixel ID do conjunto de dados — no Gerenciador de Eventos da Meta, esses dados ficam nas configurações de API de Conversões do conjunto de dados (os nomes dos menus da Meta podem mudar).

Como configurar:

- Se aparecer o app **Meta Conversão** em **Configurações** → **Integrações** → **Apps**, informe ali o token e o Pixel ID; se o app não aparecer, configure diretamente no bloco **Integração** do bot.
- Em **Configurações** → **Automação** → **Bot**, abra o fluxo, adicione o bloco **Integração** e escolha **Enviar evento para a Meta Conversions API** em **Tipo de integração**.
- Preencha token, Pixel ID, nome do evento e Id da página.
- Cada bloco envia um evento no ponto do fluxo onde foi colocado; para enviar mais de um evento (como lead qualificado e compra), adicione um bloco para cada evento em pontos diferentes do fluxo.

Dados enviados e comportamento:

- Quando a conversa foi iniciada por um anúncio de clique para o WhatsApp, o envio inclui o identificador do clique (`ctwa_clid`) guardado na sessão, além de telefone, e-mail, nome e sobrenome com hash (`sha256`) e identificador externo. Sem anúncio de clique para o WhatsApp, a Meta não consegue ligar o evento a um anúncio.
- O nome do evento é texto livre: espaços são trocados por `_` e, se ficar vazio, a Kinbox envia `custom_event`.
- No canal de mensagens padrão (`whatsapp`, com `action_source` `business_messaging`), o Id da página (número) é obrigatório; sem ele, o envio é interrompido. Para Messenger, também é exigido o ID do usuário na página.

Como acompanhar o envio:

- A conversa registra mensagens de sistema durante o disparo (`[MetaConversionApi] enviando evento para Meta Conversion API...`) e, em caso de falha, o erro devolvido pela Meta (`[MetaConversionApi] erro — <mensagem>`).
- Se faltar token ou Pixel ID, o evento não é enviado e uma mensagem de sistema na conversa avisa a ausência. Cada envio gera um `event_id` aleatório (sem deduplicação) e não há nova tentativa automática.

O app **Meta Ads** (**Configurações** → **Integrações** → **Apps**) é somente leitura de métricas e não envia eventos; veja [Conectar o Meta Ads](/docs/marketing/meta-ads). Para atribuição interna de origem dentro do CRM, a Kinbox guarda identificadores como `ctwa_clid` e `source_id` quando o contato chega por anúncio de clique para o WhatsApp ou pelo [Tracking](/docs/marketing/tracking).

Se preferir montar a chamada manualmente à API de Conversões da Meta, use **Requisição HTTP** em [Cenários](/docs/cenarios/criar-um-cenario) ou **Chamar endpoint** no [bot](/docs/bot/integracoes-do-bot).

## Variações

- como configurar a api de conversões da meta na kinbox
- dá para enviar eventos ctwa de volta para o facebook ads pela kinbox
- onde coloco o id do pixel ou conjunto de dados da meta na kinbox
- erro de conjunto de dados ou página associada na meta conversion api
- a integração do meta ads na kinbox dispara eventos de conversão
- como enviar lead qualificado para a meta pelo bot

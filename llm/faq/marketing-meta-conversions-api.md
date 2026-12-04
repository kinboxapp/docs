---
title: "Como enviar eventos de conversão (API de Conversões, Pixel) para a Meta pela Kinbox?"
description: A Kinbox envia eventos de conversão para a Meta pelo novo bloco Meta · Conversões (recomendado para WhatsApp oficial e conversas de anúncio, sem digitar token) e mantém o bloco antigo Meta Conversão (antigo) com token e Pixel ID.
keywords: [meta conversions api, capi, api de conversões meta, meta conversões, conversões para a meta, enviar evento pixel, conjunto de dados meta, dataset meta, evento ctwa, página associada meta, disparar conversão facebook ads, meta conversão, conversions api, pixel id, token api de conversões, evento lead qualificado, evento compra, ctwa_clid, enviar conversão do crm para meta, integração meta conversão bot, custom_data, value currency meta, campos adicionais meta conversão]
publico: llm
tipo: faq
fontes:
  - lacuna 6b0b15717b8f44290f8809b0
  - lacuna 6b0b156e7b8f44290f8809ad
  - lacuna suporte-10-03
  - lacuna politica-comercial-31
  - lacuna 6b1162be7b8f44290f8aae77
  - api:src/modules/marketing/meta-ads/meta-ads.constants.ts
  - api:src/modules/marketing/meta-ads/meta-ads.controller.ts
  - api:src/modules/deals/deal-attribution.helper.ts
  - api:src/modules/workflows/workflow.enums.ts
  - api-v0:server/auxiliary/BotIntegrations.js
  - api-v0:server/modules/chat/botFlowV2.js
  - web:src/pages/settings/integrations/Apps.tsx
  - web:src/components-old/forms/ActionsInput/index.tsx
  - web:src/pages/settings/bot/drawers/EditNodeIntegrationDrawer.tsx
  - web:src/pages/settings/bot/drawers/integration/MetaConversions/MetaConversionsBlock.tsx
  - web:src/pages/settings/bot/drawers/integration/MetaConversions/MetaConversionsModal.tsx
  - web:src/lib/metaConversions.ts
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
  - web:src/pages/settings/bot/drawers/integration/MetaConversions/**
  - web:src/lib/metaConversions.ts
verificado_em: 2026-12-03
---

## Pergunta

Como enviar eventos de conversão (como lead qualificado ou compra) para a Meta a partir do bot ou do funil da Kinbox?

## Resposta

A Kinbox oferece dois caminhos no bloco **Integração** do bot para enviar eventos de conversão à Meta: o novo bloco **Meta · Conversões** (recomendado para WhatsApp oficial e conversas de anúncio) e o bloco antigo **Meta Conversão (antigo)** (com token, Pixel ID e Id da página digitados).

### 1. Novo caminho (recomendado): **Meta · Conversões**

Disponível no bot, no bloco **Integração**, escolhendo **Meta · Conversões**. Diferente do bloco antigo, você não precisa colar token, Pixel ID nem Id da página: o token, o WhatsApp Business e o conjunto de dados vêm do canal de **WhatsApp oficial** conectado, e o clique vem da conversa que chegou por anúncio.

- **No bloco do bot:** escolha apenas o **Evento desta etapa** (por exemplo: **Lead recebido** · `LeadSubmitted`, **Lead qualificado** · `QualifiedLead`, **Pedido criado** · `OrderCreated`, **Compra** · `Purchase`, **Pedido cancelado** · `OrderCanceled`, **Início de checkout** · `InitiateCheckout`, **Adicionou ao carrinho** · `AddToCart`, **Viu o conteúdo** · `ViewContent`, **Carrinho abandonado** · `CartAbandoned`, **Pedido enviado** · `OrderShipped`, **Pedido entregue** · `OrderDelivered`, **Pedido devolvido** · `OrderReturned`, **Avaliação recebida** · `RatingProvided` ou **Comentário de avaliação recebido** · `ReviewProvided`).
- **Valor em eventos de pedido:** para **Pedido criado**, **Compra**, **Pedido enviado**, **Pedido entregue**, **Pedido cancelado** e **Pedido devolvido**, aparece o campo **Valor (opcional)** em reais (aceita número ou variável do bot). Só **Compra** entra na otimização por venda.
- **Conectar os canais:** no próprio bloco, clique em **Conectar à Meta** (ou **Gerenciar**, se já houver canal conectado; exige permissão para gerenciar bots ou integrações) para abrir o modal **Conversões para a Meta**. Em **WhatsApps conectados**, use **Adicionar WhatsApp**, **Conectar**, **Reconectar** ou **Desconectar** e confira **Conjunto de dados** e **Permissão** (**Concedida**, **Não concedida** ou **Não conferida**). Cada número se conecta uma vez e vale para todos os bots e etapas. Funciona apenas com **WhatsApp oficial** — canais de **WhatsApp por QR Code** não têm autorização da Meta e não enviam conversões.
- **Atribuição:** o evento sai pelo WhatsApp oficial em que a conversa chegou, usando o clique do anúncio da conversa. Conversas sem clique de anúncio não são enviadas.
- **Envio automático pelo funil e registro:** no mesmo modal **Conversões para a Meta**, a seção **Eventos por etapa do funil** permite ligar **Enviar automaticamente** para enviar eventos quando uma negociação avança de **Etapa** em funis comerciais ou em **Negócio ganho** (e clicar em **Salvar**). Em **Últimos envios**, você acompanha o resumo dos últimos 7 dias (**enviados**, **não enviados** e **com erro**) e pode abrir **Ver registro completo**.

### 2. Caminho antigo: **Meta Conversão (antigo)** (com token)

O bloco antigo (**Meta Conversão (antigo)**, anteriormente exibido como **Enviar evento para a Meta Conversions API**, código `meta_conversion`) continua disponível para bots que já o utilizam e exige informar token, Pixel ID e Id da página manualmente.

- **Como configurar:** se aparecer o app **Meta Conversão** em **Configurações** → **Integrações** → **Apps**, informe ali o token e o Pixel ID; se o app não aparecer, configure diretamente no bloco **Integração** do bot, preenchendo token, Pixel ID, nome do evento e Id da página. Cada bloco envia um evento no ponto do fluxo onde foi colocado.
- **Dados enviados e comportamento:** quando a conversa veio de anúncio de clique para o WhatsApp, o envio inclui o identificador do clique (`ctwa_clid`) guardado na sessão, além de telefone, e-mail, nome e sobrenome com hash (`sha256`) e identificador externo. O nome do evento é texto livre (espaços são trocados por `_` e, se ficar vazio, envia `custom_event`). No canal de mensagens padrão (`whatsapp`, com `action_source` `business_messaging`), o Id da página (número) é obrigatório; sem ele, o envio é interrompido. Para Messenger, também é exigido o ID do usuário na página.
- **Valor, moeda e outros campos adicionais:** os campos adicionais aceitam pares nome/valor, um objeto JSON ou uma lista JSON de `{ "field", "value" }` (itens sem nome são ignorados; JSON inválido registra `[MetaConversionApi] Erro ao parsear additionalFields: …` na conversa e envia o evento sem esses campos). Todos os campos adicionais vão para `custom_data` com o nome exatamente como digitado, sem renomear nem filtrar — exceto `page_id`, `pageId`, `page_scoped_user_id` e `pageScopedUserId`, que saem de `custom_data` e são usados como dados da página ou do usuário (sem campos adicionais, `custom_data` não é enviado). Para enviar valor e moeda, crie os campos adicionais `value` e `currency` (se usar um evento padrão como `Purchase`, digite o nome exatamente como a Meta espera, pois a Kinbox não traduz nem ajusta maiúsculas). A Kinbox não define moeda padrão (sem `currency`, o evento vai sem moeda), não converte o valor (ele segue como texto, exatamente como digitado) e não faz validação específica para `Purchase` — confira na documentação da Meta os valores aceitos. Os valores aceitam variáveis no formato `{{chave}}` com dados do contato ou da conversa (variável sem valor vira texto vazio). Para novos envios no WhatsApp oficial, prefira o bloco **Meta · Conversões**, que já traz o campo **Valor (opcional)** em reais nos eventos de pedido.
- **Como acompanhar o envio:** a conversa registra mensagens de sistema durante o disparo (`[MetaConversionApi] enviando evento para Meta Conversion API...`) e, em caso de falha, o erro devolvido (`[MetaConversionApi] erro — <mensagem>`). Se faltar token ou Pixel ID, o evento não é enviado e uma mensagem de sistema avisa a ausência. Cada envio gera um `event_id` aleatório (sem deduplicação) e não há nova tentativa automática.

### Outras opções

O app **Meta Ads** (**Configurações** → **Integrações** → **Apps**) é somente leitura de métricas e não envia eventos; veja [Conectar o Meta Ads](/docs/marketing/meta-ads). Para atribuição interna de origem dentro do CRM, a Kinbox guarda identificadores como `ctwa_clid` e `source_id` quando o contato chega por anúncio de clique para o WhatsApp ou pelo [Tracking](/docs/marketing/tracking).

Se preferir montar a chamada manualmente, use **Requisição HTTP** em [Cenários](/docs/cenarios/criar-um-cenario) ou **Chamar endpoint** no [bot](/docs/bot/integracoes-do-bot).

## Variações

- o novo bloco de conversões para a meta já está disponível na kinbox
- como configurar o bloco meta conversões no bot sem colar token nem pixel id
- como conectar meu whatsapp oficial no modal conversões para a meta
- dá para enviar eventos de conversão para a meta automaticamente por etapa do funil
- qual a diferença entre meta conversões e o bloco antigo da meta conversions api
- onde vejo os últimos envios de conversões para a meta
- a integração do meta ads na kinbox dispara eventos de conversão
- como enviar valor e moeda no bloco antigo meta conversão
- qual formato usar nos campos adicionais e custom_data da meta conversions api

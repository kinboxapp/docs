---
title: "Como enviar eventos de conversão (API de Conversões, Pixel) para a Meta pela Kinbox?"
description: A Kinbox envia eventos de conversão para a Meta pelo novo bloco Meta · Conversões (recomendado para WhatsApp oficial e conversas de anúncio, sem digitar token) e mantém o bloco antigo Meta Conversão (antigo) com token e Pixel ID.
keywords: [meta conversions api, capi, api de conversões meta, meta conversões, conversões para a meta, enviar evento pixel, conjunto de dados meta, dataset meta, evento ctwa, página associada meta, disparar conversão facebook ads, meta conversão, conversions api, pixel id, token api de conversões, evento lead qualificado, evento compra, ctwa_clid, clique do anúncio com mais de 7 dias, 7 dias, funis que enviam sozinhos, evento quando o bot passar aqui, enviar conversão do crm para meta, integração meta conversão bot, custom_data, value currency meta, campos adicionais meta conversão]
publico: llm
tipo: faq
fontes:
  - KIN-8062
  - kinboxapp/kinbox-web#1034
  - kinboxapp/kinbox-api-v2#669
  - KIN-8049
  - kinboxapp/kinbox-web#1039
  - kinboxapp/kinbox-api-v2#671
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
  - api:src/modules/marketing/meta-messaging-conversions/**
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
verificado_em: 2026-12-11
---

## Pergunta

Como enviar eventos de conversão (como lead qualificado ou compra) para a Meta a partir do bot ou do funil da Kinbox?

## Resposta

A Kinbox oferece dois caminhos no bloco **Integração** do bot para enviar eventos de conversão à Meta: o novo bloco **Meta · Conversões** (recomendado para WhatsApp oficial e conversas de anúncio) e o bloco antigo **Meta Conversão (antigo)** (com token, Pixel ID e Id da página digitados).

### 1. Novo caminho (recomendado): **Meta · Conversões**

Disponível em **Configurações** → **Bots** → abrir o bot → bloco **Integração** → **Meta · Conversões** (guia completo em [Enviar conversões para a Meta](/docs/marketing/conversoes-para-a-meta)). Diferente do bloco antigo, você não precisa colar token, Pixel ID nem Id da página: a autorização, a conta do WhatsApp Business e o conjunto de dados vêm do canal de **WhatsApp oficial** conectado, e o clique vem da conversa que chegou por anúncio.

- **No bloco do bot:** escolha o evento em **Evento quando o bot passar aqui** (obrigatório). Os 14 eventos aceitos são: **Lead recebido** (`LeadSubmitted`), **Lead qualificado** (`QualifiedLead`), **Pedido criado** (`OrderCreated`), **Compra** (`Purchase`), **Pedido cancelado** (`OrderCanceled`), **Início de checkout** (`InitiateCheckout`), **Adicionou ao carrinho** (`AddToCart`), **Viu o conteúdo** (`ViewContent`), **Carrinho abandonado** (`CartAbandoned`), **Pedido enviado** (`OrderShipped`), **Pedido entregue** (`OrderDelivered`), **Pedido devolvido** (`OrderReturned`), **Avaliação recebida** (`RatingProvided`) e **Comentário de avaliação recebido** (`ReviewProvided`).
- **Valor em eventos de pedido:** para **Pedido criado**, **Compra**, **Pedido enviado**, **Pedido entregue**, **Pedido cancelado** e **Pedido devolvido**, aparece o campo **Valor (opcional)** em reais (moeda padrão BRL; aceita número ou variável do bot). Só **Compra** entra na otimização por venda. Eventos que não são de pedido valem uma vez por clique de anúncio; os de pedido valem por negócio.
- **Conectar os canais (tela Gerenciar):** no próprio bloco, clique em **Conectar à Meta** (sem canal conectado) ou **Gerenciar** (com canal conectado) para abrir a janela **Conversões para a Meta**. O botão só aparece para quem tem a permissão **Bot** ou **Integrações** (ou é proprietário); sem essas permissões, ainda é possível escolher o evento no bloco e abrir **Ver todos os envios** em modo somente leitura.
  - Em **Contas do WhatsApp que enviam conversões**, os números de **WhatsApp oficial** ficam agrupados por conta do WhatsApp Business (WABA), com botão **Adicionar conta**, status **Conectado**, **Com erro** ou **Conectar**, menu **Mais ações** (**Reconectar** e **Desconectar da Meta**) e **Autorizar de novo** quando falta a autorização extra da Meta para enviar eventos de conversa.
  - Em cada conta, o cartão **Conjunto de dados na Meta** mostra o conjunto criado pela Meta ao conectar o primeiro número daquela conta; todos os números da mesma conta enviam para ele. O cadeado indica que ainda não é possível trocar, usar um conjunto já existente nem desassociar.
  - Cada número se conecta uma vez e vale para todos os bots e funis. Funciona apenas com **WhatsApp oficial** — canais de WhatsApp por QR Code (**Express** ou **Clássica**) não têm autorização da Meta e não enviam conversões.
- **Funis que enviam sozinhos:** na janela **Conversões para a Meta**, a seção **Funis que enviam sozinhos** (**opcional**) permite ativar funis comerciais um a um (**Ativar outro funil**, **Editar e ver envios**, **Remover funil**), com interruptor individual (**Enviando** / **Desligado**), mapa em **Evento de cada etapa** (etapa sem evento não envia) e linha **Negócio ganho** (em qualquer etapa, com o valor do negócio; aceita apenas eventos de pedido; evento sugerido: **Compra**).
  - Um funil novo entra desligado e sem evento e liga sozinho ao escolher o primeiro evento quando há **WhatsApp oficial** conectado; para ligar manualmente, é preciso ter um canal conectado e pelo menos uma etapa com evento.
  - Cada evento sai de um lugar só por funil: eventos que já saem pelo bot ou por outra etapa aparecem bloqueados, e salvar um funil ligado é bloqueado se houver evento repetido no mesmo funil ou **Negócio ganho** sem evento de pedido.
  - Negócios de **Funil Operacional** (tickets) não enviam conversões. Configurações antigas (anteriores a esta tela) continuam valendo até o primeiro **Salvar** de uma mudança nos funis pela tela nova.
- **Últimos envios e registro:** no bloco do bot, clique em **Últimos envios** (começa fechada) para ver o resumo dos últimos 7 dias (**recebidos pela Meta**, **não enviados** e **com erro**), até 5 linhas e o link para ver todos os envios. Na janela **Conversões para a Meta**, **Todos os envios** lista bots e funis dos últimos 7 dias (10 por página), e cada funil mostra **Envios deste funil**. As colunas são **Contato**, **Evento**, **Origem** (funil e etapa, **Negócio ganho**, ou bot e **Bloco do bot**) e **Status** (**Enviado** com `"Recebido pela Meta"` ou `"Meta não recebeu o evento"`, **Não enviado** ou **Erro**).
- **Atribuição, regra dos 7 dias e motivos de não envio:** o evento sai pelo **WhatsApp oficial** em que a conversa chegou, usando o clique do anúncio da conversa, **somente se a sessão que registrou o clique começou há até 7 dias** (a janela não é editável; vale tanto para bot quanto para funil). Se a sessão do disparo não tem clique válido, a Kinbox procura o clique mais recente da mesma conversa dentro dos 7 dias (em até 500 sessões). A atribuição de origem do negócio no CRM continua em **90 dias**. Motivos exibidos quando o evento não é enviado ou falha:
  - **Clique do anúncio com mais de 7 dias:** aparece quando o clique vencido é o da própria sessão do disparo (por exemplo, **Negócio ganho** cuja sessão de origem começou há mais de 7 dias) ou o da sessão mais recente da conversa.
  - **Sem clique de anúncio:** contato que chamou direto sem clique de anúncio, negócio sem conversa nem clique, ou quando a sessão atual não tem clique e o clique antigo está numa sessão anterior da conversa (nesse caso aparece **Sem clique de anúncio**, e não o motivo de 7 dias).
  - **Conversa não encontrada:** disparo pelo bot sem conversa associada.
  - **WhatsApp da conversa não conectado** ou **A Meta recusou o evento:** canal sem conexão válida às conversões ou recusa da Meta.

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

---
title: O agente de IA pode atender só fora do horário comercial ou nos fins de semana?
description: O agente de IA não tem configuração própria de horário; para fazê-lo atender apenas fora do expediente ou nos fins de semana, desconecte o canal do agente e chame o agente por um bot com regra de horário.
keywords: [agente de ia fora do horário comercial, agente de ia fim de semana, horário de atendimento agente de ia, agendar horário agente de ia, agente só à noite, bot com horário chamando agente de ia]
publico: llm
tipo: faq
fontes:
  - lacuna 6b0eabf87b8f44290f894b40
  - web:src/pages/agents/components/EditAgentSettings.tsx
  - web:src/pages/agents/components/connections/ConnectionPicker.tsx
  - web:src/pages/settings/bot/drawers/EditBotSettings.tsx
  - web:src/pages/settings/bot/drawers/EditNodeLLMDrawer.tsx
  - web:src/pages/settings/bot/drawers/EditNodeDecisionDrawer.tsx
  - web:src/components-old/forms/ConditionsInput/index.tsx
  - api:src/modules/agents/agent.schema.ts
  - api:src/modules/agents/agent-bot.service.ts
  - api:src/modules/agents/agents.service.ts
  - api-v0:server/modules/chat/chatBotHandler.js
  - api-v0:server/modules/chat/botFlowV2.js
codigo:
  - web:src/pages/agents/components/EditAgentSettings.tsx
  - web:src/pages/agents/components/connections/**
  - web:src/pages/settings/bot/drawers/EditBotSettings.tsx
  - web:src/pages/settings/bot/drawers/EditNodeLLMDrawer.tsx
  - api:src/modules/agents/agent.schema.ts
  - api:src/modules/agents/agent-bot.service.ts
  - api-v0:server/modules/chat/chatBotHandler.js
  - api-v0:server/modules/chat/botFlowV2.js
verificado_em: 2026-12-01
---

## Pergunta

Como configurar um agente de IA para atender apenas fora do horário comercial ou nos fins de semana?

## Resposta

O agente de IA não possui configuração própria de horário de atendimento. Para que ele responda apenas fora do expediente ou nos fins de semana, desconecte o canal dentro do agente e acione o agente por meio de um **Bot** com condição de horário (ou por uma automação que executa esse bot).

Antes de montar o fluxo, remova o canal de **Canais conectados** no editor do agente de IA. Se o canal continuar ligado diretamente ao agente, o bot gerenciado pelo agente roda antes dos bots comuns e atende o tempo todo.

Existem duas formas principais de configurar pelo **Bot**:

- **No mesmo bot (horário comercial + fora do horário):** cadastre seu horário comercial em **Configurações** → **Ambiente** → **Horários**. Em **Configurações** → **Automação** → **Bot**, ligue **Início** a um bloco **Decisão** com a condição **Contexto** → **Horário** → **está fora de** apontando para o horário comercial. Conecte a saída **Sim** a um bloco **Agente de IA** e a saída **Não** ao atendimento humano.
- **Em um bot exclusivo para fora do horário e fins de semana:** cadastre em **Horários** as faixas em que a IA deve atender (por exemplo, noite, madrugada, sábado e domingo). Nas **Configurações do bot**, escolha esse horário em **Horários**, **desative Atende todos os canais** e marque explicitamente os canais em **Canais que atende**. Se **Atende todos os canais** ficar ativado, o bot ignora o campo **Horários**.

No bloco **Agente de IA** do bot, selecione o agente desejado e marque **Responder última mensagem enviada pelo cliente** para que a IA já responda à primeira mensagem recebida (sem essa opção, o bot aguarda uma segunda mensagem do contato). Também é possível usar uma [automação](/docs/automacao/configurando-automacoes) com gatilho **Nova conversa ou sessão** ou **Mensagem recebida do cliente**, condição **Contexto** → **Horário** → **está fora de** e ação **Executar bot**.

Veja mais em [Ligar o agente aos canais e passar para um humano](/docs/agente-de-ia/conectar-canais), [Definir os horários de atendimento](/docs/configuracoes-no-workspace/criar-e-gerenciar-horarios) e [Blocos do bot](/docs/bot/blocos-do-bot).

## Variações

- agente de ia pode funcionar só depois do expediente
- como limitar o horário de atendimento do agente de ia
- colocar ia para responder no sábado e domingo e fora do horário comercial
- o agente de ia respeita o horário comercial do workspace
- como ativar o agente de ia somente fora do horário de funcionamento

---
title: Como a condição Horário da automação usa o fuso do workspace?
description: Como a condição Horário nas automações usa o fuso horário do workspace, quando vale o fuso padrão de Brasília e o prazo de cache ao trocar o fuso.
keywords: [automação horário errado, condição horário automação, mensagem fora do horário dentro do horário, fuso horário automação, está dentro de, está fora de, mudar fuso horário automação]
publico: llm
tipo: faq
fontes:
  - KIN-8002
  - kinboxapp/kinbox-api-v0#196
  - lacuna suporte-05-28
  - web:src/components-old/forms/ConditionsInput/index.tsx
  - web:src/pages/settings/workspace/index.tsx
  - api-v0:server/controllers/ConditionProcessorController.js
  - api-v0:server/modules/conditionProcessor.js
  - api-v0:server/modules/chat/botFlowV2.js
codigo:
  - web:src/pages/settings/automations/**
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/controllers/ConditionProcessorController.js
  - api-v0:server/modules/conditionProcessor.js
verificado_em: 2026-12-03
---

## Pergunta

Como a condição Horário da automação usa o fuso do workspace?

## Resposta

Em **Automações**, a condição **Horário** (grupo **Contexto**, operadores **está dentro de** e **está fora de**) usa sempre o fuso horário do workspace, com ou sem condição de **Canal** ou **Tipo de canal** na automação.

- **Operadores espelhados:** **está fora de** é o contrário exato de **está dentro de**, usando o mesmo fuso e o mesmo dia da semana.
- **Fuso padrão:** sem um fuso horário válido configurado no workspace, vale o fuso de Brasília (`-3`).
- **Onde fica o fuso:** não existe campo de fuso horário na condição nem no cadastro do horário comercial. O fuso é único para todo o workspace em **Configurações** → **Ambiente** → **Geral** → **Fuso horário**. As ações **Agendar mensagem** e **Executar bot** agendada das automações e o bloco **Decisão** do bot com **Horário** também usam esse fuso.
- **Ao mudar o fuso:** depois de alterar o fuso horário do workspace, automações com canal podem levar até 24 horas para usar o novo fuso por causa do cache do canal.

Veja [Gatilhos, condições e ações das automações](/docs/automacao/gatilhos-e-acoes).

## Variações

- onde configuro o fuso horário na condição de horário da automação
- a condição horário na automação usa o fuso do workspace
- mudei o fuso horário e a automação ainda dispara no horário antigo
- automação com está fora de e está dentro de usa qual fuso
- diferença entre condição horário no bot e na automação

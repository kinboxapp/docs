---
title: Por que a automação com condição de horário dispara fora do esperado?
description: Limitação da condição Horário nas automações em relação ao fuso do workspace e como garantir o disparo no horário correto.
keywords: [automação horário errado, condição horário automação, mensagem fora do horário dentro do horário, fuso horário automação, está fora de sempre dispara, follow-up de madrugada]
publico: llm
tipo: faq
fontes:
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
verificado_em: 2026-12-01
---

## Pergunta

Por que a automação com condição de horário dispara fora do esperado?

## Resposta

Em **Automações**, a condição **Horário** (grupo **Contexto**, operadores **está dentro de** e **está fora de**) usa o fuso horário do workspace apenas quando a mesma automação também tem uma condição de **Canal** ou **Tipo de canal**.

Sem uma condição de **Canal** ou **Tipo de canal** na mesma automação, o operador **está fora de** pode valer sempre (enviando avisos fora do horário durante o expediente ou disparando na madrugada) e **está dentro de** pode usar outro fuso.

**Como resolver:**

- **Para uma regra de horário confiável:** prefira mover a regra para o bloco **Decisão** do bot com a condição **Horário**, que sempre usa o fuso horário do workspace, ou use a **Mensagem quando fora do horário comercial** em **Configurações** → **Ambiente** → **Geral** ([Mensagens automáticas e regras da caixa de entrada](/docs/administracao/mensagens-automaticas)).
- **Onde fica o fuso:** não existe campo de fuso horário na condição nem no cadastro do horário comercial. O fuso é único para todo o workspace em **Configurações** → **Ambiente** → **Geral** → **Fuso horário**. As ações **Agendar mensagem** e **Executar bot** agendada das automações também usam esse fuso.

Veja [Gatilhos, condições e ações das automações](/docs/automacao/gatilhos-e-acoes).

## Variações

- aviso fora do horário comercial disparando dentro do expediente
- automação de follow-up enviando mensagem de madrugada
- onde configuro o fuso horário na condição de horário da automação
- reatribuição por horário na automação não dispara no horário certo
- diferença entre condição horário no bot e na automação
- automação com está fora de disparando o tempo todo

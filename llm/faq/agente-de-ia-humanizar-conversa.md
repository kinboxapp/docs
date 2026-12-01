---
title: Como deixar o agente de IA menos robótico, sem menu de opções numeradas?
description: Como ajustar as instruções do agente de IA e a opção Digitação natural no bloco do bot para obter respostas mais naturais sem menus numerados.
keywords: [agente menos robótico, humanizar agente de ia, tirar menu numerado ia, conversa natural agente de ia, digitação natural, tom de voz agente de ia]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-06-37
  - web:src/pages/settings/bot/drawers/EditNodeLLMDrawer.tsx
  - api:src/modules/agents/agent-bot.service.ts
codigo:
  - web:src/pages/settings/bot/drawers/**
  - api:src/modules/agents/agent-bot.service.ts
verificado_em: 2026-12-01
---

## Pergunta

Como deixar o agente de IA menos robótico, sem menu de opções numeradas?

## Resposta

Remova opções numeradas (como "digite 1 para SIM, 2 para NÃO") das **Instruções**, descreva o tom de voz desejado com exemplos de boas respostas e use a opção **Digitação natural** no bloco **Agente de IA** do bot.

- **Tire menus fixos das instruções:** se as **Instruções** trazem um menu numerado, o agente tende a repetir esse formato. Substitua o menu por uma orientação pedindo conversa em texto natural.
- **Descreva o tom e dê exemplos:** informe nas **Instruções** se o agente deve falar de modo formal ou informal, direto ou detalhado, e inclua exemplos curtos de boas respostas para ele seguir o mesmo estilo.
- **Digitação natural (somente no bloco Agente de IA do bot):** esse interruptor simula o tempo que uma pessoa levaria digitando proporcionalmente ao tamanho da resposta. Ao conectar um agente direto a um canal, o bot criado pela Kinbox já ativa essa opção por padrão.

Veja mais em [Criar um agente de IA](/docs/agente-de-ia/criando-seu-agente-de-ia) e [Bot, automações, cenários e agentes de IA: qual usar](/docs/conceitos/automacao-e-ia).

## Variações

- meu agente de ia está falando igual robô com opções 1 e 2
- como humanizar as respostas do agente de ia
- como fazer o agente conversar em texto livre sem menu de números
- como simular tempo de digitação no agente de ia
- onde fica a opção digitação natural do agente de ia

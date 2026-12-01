---
title: Como usar automação com agente de IA sem disparar quando só a IA atendeu?
description: Por que gatilhos de tempo disparam enquanto só o agente de IA atende, como separar atendimento da IA e atendimento humano usando tags e como acionar um agente de IA por automação.
keywords: [automação com agente de ia, gatilho de tempo agente de ia, tempo pendente agente ia, automação dispara quando ia atende, iniciar agente de ia por automação, condição agente de ia]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-50
  - web:src/pages/settings/automations/EditAutomations.tsx
  - api-v0:server/modules/chat/auxiliary/sendMessageToClient.js
  - api-v0:server/controllers/AutomationEventsController.js
codigo:
  - web:src/pages/settings/automations/**
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/controllers/ConditionProcessorController.js
  - api-v0:server/modules/conditionProcessor.js
verificado_em: 2026-12-01
---

## Pergunta

Como usar automação com agente de IA sem disparar quando só a IA atendeu?

## Resposta

Não existe condição nas automações que identifique se quem está atendendo é um agente de IA ou um humano; para evitar disparos enquanto só a IA atende, aplique uma tag quando a conversa for transferida para atendimento humano e filtre os gatilhos de tempo com a condição **Tags**.

**Por que isso acontece:**

- A condição **Atribuído** verifica apenas se há um membro humano responsável pela conversa.
- Mensagens enviadas por agente de IA ou por bot não contam como resposta de membro e não reiniciam nem cancelam a contagem dos gatilhos de tempo. Por isso, **Tempo sem nenhuma resposta do membro na sessão nova** e **Tempo pendente** podem disparar numa conversa atendida apenas pela IA — apenas a resposta de um membro cancela esses gatilhos.

**Como contornar:**

- Crie uma tag (por exemplo, para marcar o momento em que a conversa passou para um humano) aplicada na transferência para o atendimento humano e adicione a condição **Tags** (**contém** ou **não contém**, conforme o objetivo) nos gatilhos de tempo.
- Quando usada como **condição**, a tag funciona independentemente de quem a aplicou (bot, automação, agente de IA, membro ou API). Apenas **disparar** o gatilho **Ao adicionar tag** exige que a tag venha de um membro, da API pública ou do copiloto.
- Lembre que os gatilhos de tempo têm mínimo de 1 minuto (padrão 3 nos gatilhos de conversa) e podem ter atraso de até 3 minutos.

**Como iniciar um agente de IA usando automação:**

- Não existe gatilho "iniciar agente de IA". O agente roda conectado diretamente ao canal ou dentro de um bot (bloco **Agente de IA**).
- Para fazer o agente responder a partir da primeira mensagem por automação, use o gatilho **Nova conversa ou sessão** com a ação **Executar bot** apontando para o bot que contém o bloco **Agente de IA** (lembre que **Executar bot** substitui o bot que já iniciou na conversa). Também é possível usar uma tag aplicada por membro ou pela API no gatilho **Ao adicionar tag** com a ação **Executar bot**.

Veja [Ligar o agente aos canais e passar para um humano](/docs/agente-de-ia/conectar-canais).

## Variações

- automação de tempo sem resposta disparando enquanto o agente de ia conversa
- como impedir que automação rode em conversa atendida só pela ia
- existe condição na automação para saber se a conversa está com agente de ia
- mensagem do agente de ia cancela o tempo pendente da automação
- como acionar agente de ia a partir de uma automação
- usar tag para separar atendimento da ia do atendimento humano na automação

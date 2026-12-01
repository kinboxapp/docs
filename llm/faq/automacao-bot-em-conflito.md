---
title: Por que a automação e o bot disputam a conversa?
description: Como automações rodam em paralelo com o bot, o que acontece quando a automação executa outro bot e como identificar e resolver o conflito.
keywords: [automação conflita com bot, automação substituiu bot, executar bot automação, outro bot já está em execução, automação mudou atendente do bot, tag do bot não dispara automação]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-12
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/chat/botQueue.js
  - api-v0:server/controllers/CallController.js
codigo:
  - web:src/pages/settings/automations/**
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/controllers/ConditionProcessorController.js
  - api-v0:server/modules/conditionProcessor.js
verificado_em: 2026-12-01
---

## Pergunta

Por que a automação e o bot disputam a conversa?

## Resposta

Vários gatilhos de automação rodam em paralelo enquanto o bot atende (**Nova conversa ou sessão**, **Mensagem recebida do cliente**, gatilhos de tempo e **Ao atribuir membro** quando uma regra de atribuição automática chamada pelo bot grava um membro) e podem alterar o responsável ou substituir o bot ativo.

**O que acontece na prática:**

- **Ação Executar bot:** inicia o novo bot e substitui o bot que estava ativo, sem gerar mensagem na hora da troca. Se o bot anterior estava aguardando (**Esperar um tempo** ou **Esperar tempo** do **Menu**) e volta a rodar, a conversa registra `"Execução do bot cancelada, outro bot já está em execução"`; quando um bot percebe outro ativo, registra `"Bot [nome] não está mais ativo na conversa"`.
- **O que o bot não dispara:** atribuir **Membro** ou **Grupo** fixo pelo bloco **Atendimento** do bot e aplicar tag pelo bloco **Adicionar tag** do bot não disparam os gatilhos **Ao atribuir membro**, **Ao mover grupo** nem **Ao adicionar tag**.
- **Como descobrir qual automação agiu:** olhe as mensagens de sistema na linha do tempo da conversa: `"Automação {nome da automação} executou o bot {nome do bot}"`, `"Conversa transferida por Automação <nome> para <destino>"` e `"Automação atribuiu a tag [X] à conversa"`.

**Como resolver:**

- Leve a regra da automação para dentro do bot usando o bloco **Decisão**; ou
- Adicione condições na automação (**Tags**, **Grupo**, **Atribuído**) para que ela não rode quando o bot já cuidou da conversa; ou
- Mova o bloco **Atendimento** para a última etapa do fluxo do bot.

Veja [O bot não ativa, travou ou repete mensagens](/docs/bot/problemas-comuns) e a referência "Quando uma automação dispara, conflita ou não está disponível".

## Variações

- bot sendo substituído por outro bot sozinho
- automação trocando o responsável que o bot atribuiu
- execução do bot cancelada outro bot já está em execução
- bot não está mais ativo na conversa por causa de automação
- como evitar que automação interfira no bot
- automação e bot rodando ao mesmo tempo na mesma conversa

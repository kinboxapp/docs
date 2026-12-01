---
title: Dá para os atendentes não verem a conversa ou pausar o bot enquanto ele atende?
description: Por que não existe pausar o bot nem ocultar a conversa pelo status do bot, quais papéis enxergam conversas sem responsável e como identificar conversas em atendimento pelo bot.
keywords: [ocultar conversa bot, atendente não ver conversa do bot, pausar bot, impedir atendente responder bot, bot atendendo, acesso as conversas, bloquear resposta durante bot]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-49
  - web:src/pages/settings/roles/permissionSections.tsx
  - web:src/components-old/inbox/ConversationItem/index.tsx
  - web:src/components-old/forms/FiltersInput/session.filter.tsx
  - api-v0:server/modules/chat/auxiliary/sendMessageToClient.js
  - api-v0:server/controllers/CallController.js
codigo:
  - web:src/pages/settings/bot/**
  - web:src/pages/settings/roles/**
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/chat/chatBotHandler.js
verificado_em: 2026-12-01
---

## Pergunta

Dá para os atendentes não verem a conversa ou pausar o bot enquanto ele atende?

## Resposta

Não existe botão para pausar o bot, não existe bloqueio de resposta por tempo (por exemplo, impedir que um membro responda nos primeiros minutos) e não existe uma opção para ocultar a conversa apenas porque o bot está atendendo. Quem enxerga a conversa depende do escopo **Acesso as Conversas** configurado no papel (na tela, **Permissão**) de cada membro.

Quando o bot ainda não atribuiu a conversa a nenhum grupo nem membro, o comportamento de cada escopo de **Acesso as Conversas** é:

| Escopo de **Acesso as Conversas** | O que o membro vê | Vê conversa sem responsável e sem grupo? |
| --- | --- | --- |
| **Global** | Todas as conversas do workspace | Sim |
| **Por Grupo ou sem Grupo** | Conversas de seus grupos, sem grupo ou atribuídas a ele | Sim |
| **Limitado** | Conversas atribuídas a ele, seguindo ou sem atribuição | Sim |
| **Por Grupo** | Apenas conversas de seus grupos ou atribuídas a ele | Não |
| **Por Grupo Limitado** | Apenas conversas de seus grupos atribuídas a ele ou sem atribuição | Não |
| **Restrito** | Apenas conversas atribuídas a ele ou seguindo | Não |

Depois que o bloco **Atendimento** do bot atribui a conversa a um grupo ou a um membro, passa a valer o escopo do destino. Qualquer membro que consiga ver a conversa pode responder.

**Como evitar interferência durante o atendimento do bot:**

- Se um membro envia uma mensagem comum, atribui ou move a conversa manualmente, o bot sai da conversa na hora (e, se a conversa não tinha responsável, o membro que respondeu vira o responsável).
- Para conversar com a equipe dentro da conversa sem tirar o bot, use **Nota pro time**.
- Na lista de conversas, um ícone com a dica **Bot atendendo** indica quais conversas estão com o bot ativo, e você pode usar o filtro **Bot atendendo** para encontrá-las.

Veja [Referência de permissões](/docs/administracao/referencia-de-permissoes) e [Atribuir e transferir](/docs/conversas/atribuir-e-transferir).

## Variações

- esconder conversa dos vendedores enquanto o bot faz a triagem
- como impedir que a equipe responda antes do bot terminar
- existe opção para pausar o bot numa conversa
- bloquear resposta de atendente nos primeiros minutos do atendimento
- atendente entrou na conversa e o bot parou
- como saber quais conversas estão com o bot atendendo

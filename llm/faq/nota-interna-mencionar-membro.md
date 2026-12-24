---
title: O bot ou o agente de IA consegue marcar um membro com @ numa nota interna?
description: O bot sim, usando o bloco Mensagem com Enviar como nota de time e selecionando o membro com @; o agente de IA grava a nota, mas não notifica menções.
keywords: [mencionar membro nota interna bot, marcar com arroba nota de time, enviar como nota de time bot, agente de ia mencionar membro, enviar notas agente de ia, enviar nota de time agente, notificação menção nota interna, usar prompt menção bot, mcp nota interna menção]
publico: llm
tipo: faq
fontes:
  - lacuna 6b1fdf10c38ba842bfc75fe4
  - lacuna 6b23f8b7276067775b829913
  - KIN-6334
  - api-v0:server/modules/chat/botFlowV2.js
  - web:src/pages/settings/bot/drawers/EditNodeMessageDrawer.tsx
  - api:src/modules/agents/tools/send-conversation-message.tool.ts
  - api:src/modules/agents/flow/actions/send-team-note.action.ts
  - api:src/modules/mcp/tools/note-mentions.helper.ts
codigo:
  - api-v0:server/modules/chat/botFlowV2.js
  - web:src/pages/settings/bot/drawers/EditNodeMessageDrawer.tsx
  - api:src/modules/agents/tools/send-conversation-message.tool.ts
  - api:src/modules/agents/flow/actions/send-team-note.action.ts
  - api:src/modules/mcp/tools/note-mentions.helper.ts
verificado_em: 2026-12-24
---

## Pergunta

O bot ou o agente de IA consegue marcar um membro com @ numa nota interna?

## Resposta

O bot consegue e notifica o membro; o agente de IA não notifica menções em nota interna.

**No bot:**

Use o bloco **Mensagem** ([Blocos do bot](/docs/bot/blocos-do-bot)) com **Enviar como nota de time** ligado, digite `@` no campo **Texto** e escolha o membro na lista. O membro recebe uma notificação que leva direto à conversa.

- Só notifica membros ativos do workspace escolhidos na lista; digitar o nome à mão não envia notificação.
- Com **Enviar como nota de time** desligado, ninguém é notificado e o contato recebe o texto da menção (a gaveta mostra um aviso).
- Com **Usar prompt** ativo, valem apenas as menções do campo **Texto**, não as que a IA gerar.

**No agente de IA:**

A ferramenta **Enviar notas** e a ação **Enviar nota de time** gravam a nota na conversa, mas um `@nome` no texto fica como texto comum e não notifica ninguém.

Como contorno, no ponto em que o time deve ser avisado, use **Executar bot** para iniciar um bot com o bloco **Mensagem** em nota de time e o `@` do membro. A conversa passa para esse bot e o agente para. Se o agente já deve encerrar, **Transferir para humano** também serve para passar a conversa a um membro.

**Manual e MCP:**

Notas internas digitadas manualmente na conversa e notas criadas pelo MCP (`conversations_write`) também aceitam menção a membro e enviam notificação. Se a notificação não chegar, confira as configurações em [Receber notificações no navegador e no celular](/docs/conta/notificacoes).

## Variações

- como marcar um colega com arroba na nota de time do bot
- agente de ia notifica quando coloca arroba na nota interna
- digitei o nome com arroba na nota do bot mas o membro não recebeu notificação
- por que a menção no bloco mensagem foi enviada para o cliente
- como avisar um membro do time quando o agente de ia precisa de ajuda
- menção em nota interna funciona com usar prompt no bot
- mcp consegue mencionar um membro na nota interna

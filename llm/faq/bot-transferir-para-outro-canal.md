---
title: Como transferir para outro canal e o que acompanha a conversa?
description: Como configurar Transferir para outro canal no bloco Fim do bot, o que é levado para o canal de destino (membro e tags) e como resolver a conversa de origem no mesmo bloco.
keywords: [transferir para outro canal bot, fim do bot trocar canal, atribuicao ao transferir canal, resolver conversa ao transferir, tags na transferência de canal, transferir número whatsapp bot]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-25
  - web:src/pages/settings/bot/drawers/EditNodeEndDrawer.tsx
  - api-v0:server/controllers/CallController.js
  - api-v0:server/modules/chat/botFlowV2.js
codigo:
  - web:src/pages/settings/bot/**
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/chat/chatBotHandler.js
verificado_em: 2026-12-01
---

## Pergunta

Como transferir para outro canal e o que acompanha a conversa?

## Resposta

Ative **Transferir para outro canal** no bloco **Fim do bot** e escolha o canal de destino (funciona apenas para transferir para outro canal de **WhatsApp**; a lista não filtra por tipo, mas a conversa de destino é criada como WhatsApp).

**O que acompanha a conversa transferida:**

- **Membro responsável:** acompanha a transferência — inclusive se a atribuição foi feita antes pelo bloco **Atendimento** — quando a conversa no canal de destino é nova, estava resolvida ou está sem responsável. Se a conversa de destino já estiver aberta com outro membro responsável, o responsável do destino não muda.
- **Tags:** todas as tags da conversa de origem são copiadas para o destino.
- **Grupo e bot:** não acompanham. A conversa no canal de destino nasce sem grupo e sem bot ativo.

**Regras da transferência pelo Fim do bot:**

- **Reaproveitamento da conversa:** se o contato já tem uma conversa no canal de destino, ela é reaproveitada (e reaberta se estava resolvida); caso contrário, cria-se o vínculo e uma sessão nova.
- **Resolver a origem:** se **Resolver conversa** não estiver marcada no mesmo bloco **Fim do bot**, a conversa de origem continua aberta. Com **Transferir para outro canal** e **Resolver conversa** ligadas no mesmo bloco, o bot transfere primeiro e resolve a origem logo depois (sem precisar de outro bloco). A resolução feita assim não envia a mensagem de resolução nem dispara automação de resolução na origem.
- **Mensagens de sistema e automação:** a origem registra `"Conversa transferida para o canal @{canal} por @{operador}"` (com `[Bot]` como operador) e o destino registra `"Conversa transferida do canal @{canal} por @{operador}"`. A automação **Ao transferir conversa** roda na conversa de destino.
- **Erros sem aviso ao contato:** se o canal escolhido for o mesmo canal atual ou estiver desativado/inexistente, a transferência não acontece e o bot não envia aviso ao contato.

Veja [Atribuir e transferir](/docs/conversas/atribuir-e-transferir).

## Variações

- transferir conversa de um número de whatsapp para outro pelo bot
- quando transfiro de canal pelo bot o atendente se perde
- a conversa antiga continua aberta depois de transferir de canal no bot
- tags vão junto quando o bot muda a conversa de canal
- grupo acompanha a transferência de canal no fim do bot
- posso transferir para outro canal e resolver a origem no mesmo bloco

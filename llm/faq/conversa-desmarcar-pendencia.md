---
title: "Como tirar a pendência (bolinha azul) de várias conversas de uma vez? Dá para desligar a pendência automática?"
description: Não existe ação em lote para desmarcar pendência nem opção para desligar a pendência automática; veja como desmarcar conversa a conversa e como desligar a mudança de cor.
keywords: [desmarcar pendência em massa, desmarcar pendência em lote, bolinha azul, desligar pendência automática, marcar pendência, desmarcar pendência, indicação dinâmica de conversa pendente]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-04-37
  - web:src/components-old/inbox/ConversationItem/ConversationActionsMenu.tsx
  - web:src/components-old/inbox/ConversationItem/index.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - web:src/pages/inbox/Conversations/ConversationSegmentActionsModal.tsx
  - web:src/pages/settings/workspace/index.tsx
  - api-v0:server/controllers/CustomerController.js
codigo:
  - web:src/components-old/inbox/ConversationItem/**
  - web:src/pages/inbox/ChatHeader/index.tsx
  - web:src/pages/inbox/Conversations/ConversationSegmentActionsModal.tsx
  - web:src/pages/settings/workspace/index.tsx
  - api-v0:server/controllers/CustomerController.js
verificado_em: 2026-12-01
---

## Pergunta

Como tirar a pendência (bolinha azul) de várias conversas de uma vez? Dá para desligar a pendência automática?

## Resposta

Não existe ação em lote para desmarcar a pendência de várias conversas de uma vez, nem opção para desligar a pendência automática.

Como contorno, desmarque conversa a conversa: no menu de três pontos (ou botão direito) de cada item da lista, clique em **Desmarcar pendência** (para marcar, **Marcar pendência**), ou abra a conversa e use **Mais ações** → **Desmarcar como pendente** (**Marcar como pendente**). A conversa registra "Pendência desativada por [Nome]" ou "Pendência marcada por [Nome]". As ações em lote (**Executar ação...**, na janela **Executar ação em lote**) oferecem apenas **Resolver**, **Atribuir**, **Mover para grupo**, **Adicionar Tag**, **Remover Tag** e **Exportar conversas**.

A bolinha azul na lista significa "Aguardando resposta do membro". A conversa vira pendente sozinha quando o contato envia mensagem ou quando um bloco de bot **Definir pendência** a marca (conversas iniciadas por **Enviar mensagem** nascem sem pendência). A pendência sai quando um membro envia uma mensagem comum ao contato (nota para o time e mensagem de bot não tiram a pendência) ou quando a conversa é resolvida, e volta sempre que o contato escreve de novo.

O que você pode ajustar ou desligar no workspace (na tela, **ambiente**) é a mudança de cor da bolinha por tempo sem resposta: em **Configurações** → **Ambiente** → **Geral**, cartão **Caixa de Entrada**, configure **Indicação dinâmica de conversa pendente** e **Destacar cor do fundo**. Ao desligar essa opção, fica apenas a bolinha azul. Veja [Atender uma conversa](/docs/conversas/gerenciar-conversas) e [Mensagens automáticas e regras da caixa de entrada](/docs/administracao/mensagens-automaticas).

## Variações

- como remover a bolinha azul de várias conversas ao mesmo tempo
- tem como tirar pendência em massa na caixa de entrada
- consigo desativar a marcação automática de conversa pendente
- por que a conversa volta a ficar pendente depois que respondo
- como desligar a cor amarela e vermelha da conversa pendente
- o que significa a bolinha azul ao lado da conversa

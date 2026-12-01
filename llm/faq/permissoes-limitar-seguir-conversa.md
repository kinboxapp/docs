---
title: Dá para impedir que um membro siga ou acompanhe conversas de outros?
description: Não existe permissão para bloquear o Seguir; o papel controla o que o membro vê e responde, mas qualquer membro pode seguir uma conversa que abre.
keywords: [impedir seguir conversa, limitar seguir, atendente seguindo conversa de outro, visão limitada seguir, restringir acompanhar conversas, seguindo, parar de seguir, permissão seguir conversa]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-07-30
  - web:src/pages/settings/roles/permissionSections.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - web:src/components-old/inbox/ConversationItem/ConversationActionsMenu.tsx
  - api-v0:server/controllers/CallController.js
codigo:
  - web:src/pages/settings/roles/**
  - web:src/pages/inbox/ChatHeader/index.tsx
  - api-v0:server/controllers/CallController.js
verificado_em: 2026-12-01
---

## Pergunta

Dá para impedir que um membro siga ou acompanhe conversas atribuídas a outros membros?

## Resposta

Não existe permissão nem restrição na Kinbox para impedir um membro de usar **Seguir**.

A opção **Seguir** fica no menu da conversa e no menu de contexto da lista; ao seguir, a conversa registra a mensagem `"Operador [nome] passou a seguir o atendimento"`. Para desfazer, o membro usa **Parar de seguir** (no cabeçalho da conversa) ou **Deixar de seguir** (no menu da lista).

Nos papéis (na tela, **Permissão**) com acesso **Limitado** ou **Restrito**, "seguindo" faz parte da descrição de acesso (veja [Referência de permissões](/docs/administracao/referencia-de-permissoes)).

O que você pode limitar em conversas de outros membros fica no papel em **Configurações** → **Ambiente** → **Permissões** (veja [Criar papéis e permissões](/docs/configuracoes-no-workspace/configurar-permissoes-dos-usuarios)):

- **Responder apenas conversas dele** (permite responder apenas às conversas atribuídas a ele);
- as restrições de iniciar chat ativo (como iniciar chat ativo somente com conversa não atribuída);
- **Esconder mensagens se não atribuído.** ou **...com botão de aceitar.** (oculta as mensagens enquanto a conversa não estiver atribuída ao membro).

## Variações

- como bloquear o botão seguir para os atendentes
- atendente com visão limitada ainda consegue seguir conversas de outro colega
- existe permissão para impedir que o usuário acompanhe atendimentos de outros
- como restringir o acesso de quem está seguindo uma conversa na kinbox
- membro com papel restrito está clicando em seguir na conversa de outro operador
- como impedir um membro de responder ou ver mensagens de conversas não atribuídas a ele

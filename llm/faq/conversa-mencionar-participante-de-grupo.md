---
title: "Posso marcar alguém num grupo do WhatsApp pela Kinbox? A pessoa é avisada?"
description: Mencionar participantes em grupos funciona apenas em grupos do WhatsApp na conexão Express no modo de resposta, e o aviso chega só para o participante no WhatsApp.
keywords: [mencionar participante, marcar pessoa no grupo, arroba no grupo, grupo whatsapp, menção em grupo, participante, notificação de menção]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-04-48
  - web:src/lib/groupMentions.ts
  - web:src/pages/inbox/ChatTextEditorPure.tsx
  - web:src/components-old/chat/GroupMentionDrop.tsx
  - web:src/pages/inbox/MessageContentText.tsx
  - api-v0:server/controllers/CallController.js
codigo:
  - web:src/lib/groupMentions.ts
  - web:src/pages/inbox/ChatTextEditorPure.tsx
  - web:src/components-old/chat/GroupMentionDrop.tsx
  - web:src/pages/inbox/MessageContentText.tsx
  - api-v0:server/controllers/CallController.js
verificado_em: 2026-12-01
---

## Pergunta

Posso marcar alguém num grupo do WhatsApp pela Kinbox? A pessoa é avisada?

## Resposta

Sim, mas apenas em grupos de WhatsApp na conexão **Express** (versão **v5**) e no modo de resposta ao contato (não em **Nota pro time**); o aviso chega apenas para o participante marcado no próprio WhatsApp.

A menção em grupo não existe na conexão **Clássica** (**Multidevice**), no **WhatsApp oficial** nem no **Telegram**.

Para marcar alguém no grupo, digite `@` no início da mensagem ou depois de um espaço, ou clique no botão **Mencionar participante** no editor. A lista exibe o nome (ou o telefone) de cada pessoa, o telefone abaixo e a etiqueta **Admin** para administradores (enquanto carrega ou sem resultados, mostra "Carregando participantes..." ou "Nenhum participante disponível").

Participantes cujo número o WhatsApp oculta aparecem como **Participante**. Na conversa, as menções enviadas e recebidas aparecem como `@Nome` (ou "Participante"); quando um contato marca um membro da equipe dentro do grupo, a marcação pode aparecer como número em vez de nome.

A Kinbox não envia notificação quando alguém é mencionado em um grupo do WhatsApp — a notificação "mencionou você na conversa" existe apenas quando um membro menciona outro em uma **Nota pro time**. Veja mais sobre grupos em [Configurações do WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/configuracoes).

## Variações

- como marcar uma pessoa em grupo de whatsapp na kinbox
- dá para usar arroba para mencionar participantes no grupo
- por que o botão mencionar participante não aparece no meu grupo
- o atendente recebe notificação quando é marcado no grupo do whatsapp
- por que aparece participante ou número em vez do nome na menção do grupo
- mencionar contato em grupo funciona na conexão clássica

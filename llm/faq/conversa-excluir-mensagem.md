---
title: "Como apagar uma mensagem que enviei? Por que a opção Excluir não aparece?"
description: Explica como usar Excluir no menu da mensagem, em quais canais funciona, quais permissões exige no WhatsApp por QR Code e o que muda depois da exclusão.
keywords: [excluir mensagem, apagar mensagem enviada, deletar mensagem, mensagem removida, opção excluir não aparece, deletar própria mensagem, deletar mensagens de outros membros]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-04-19
  - web:src/pages/inbox/MessageDrop.tsx
  - web:src/pages/inbox/Message.tsx
  - web:src/pages/settings/roles/permissionSections.tsx
  - api-v0:server/controllers/WppController.js
codigo:
  - web:src/pages/inbox/MessageDrop.tsx
  - web:src/pages/inbox/Message.tsx
  - web:src/pages/settings/roles/permissionSections.tsx
  - api-v0:server/controllers/WppController.js
verificado_em: 2026-12-01
---

## Pergunta

Como apagar uma mensagem que enviei? Por que a opção Excluir não aparece?

## Resposta

Abra o menu de três pontos da mensagem e clique em **Excluir** (confirmação: "Tem certeza que deseja excluir essa mensagem? Essa operação não poderá ser desfeita.").

A opção **Excluir** existe apenas no **WhatsApp por QR Code** e no **Telegram**, sem limite de tempo, para mensagens enviadas por membro ou por bot que já foram entregues ao canal. Ela não existe no **WhatsApp oficial**, Instagram, Facebook, Widget, e-mail, SMS nem em **Nota pro time** — no WhatsApp oficial, o contorno é enviar outra mensagem corrigindo o texto.

No **WhatsApp por QR Code**, **Excluir** só aparece se o seu papel em **Configurações** → **Ambiente** → **Permissões** tiver **Deletar própria mensagem** (para mensagens enviadas por você) ou **Deletar mensagens de outros membros** (para mensagens de outros membros ou do bot). No **Telegram**, essas permissões não são exigidas.

Depois de excluir, a mensagem continua visível no histórico da Kinbox em cinza com o rótulo vermelho **Mensagem removida** (não é possível reagir a ela), e deixa de aparecer para o contato no WhatsApp ou no Telegram.

Se **Excluir** não aparecer na mensagem, confira primeiro se o canal é WhatsApp por QR Code (e não WhatsApp oficial) e peça ao administrador do workspace (na tela, **ambiente**) para ativar a permissão no seu papel; depois de ativar, atualize a página. Veja mais em [Atender uma conversa](/docs/conversas/gerenciar-conversas).

## Variações

- como excluir uma mensagem já enviada ao cliente
- por que não consigo apagar mensagem no whatsapp pela kinbox
- a opção excluir não aparece nos três pontos da mensagem
- qual permissão libera deletar mensagens na conversa
- dá para apagar mensagem enviada no whatsapp oficial
- o que significa mensagem removida na conversa

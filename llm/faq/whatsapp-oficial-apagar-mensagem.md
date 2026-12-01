---
title: Posso apagar ou editar uma mensagem enviada pelo WhatsApp oficial?
description: Não. No WhatsApp oficial, a Kinbox não permite apagar nem editar mensagens já enviadas; edições feitas pelo contato só chegam à conversa em canais de coexistência.
keywords: [apagar mensagem whatsapp oficial, excluir mensagem enviada, deletar mensagem api oficial, remover mensagem para todos, corrigir mensagem enviada, editar mensagem enviada, editar mensagem whatsapp oficial, aviso de edição, cliente editou uma mensagem, ver histórico de edições]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-23
  - web:src/pages/inbox/Message.tsx
  - web:src/pages/inbox/MessageDrop.tsx
  - web:src/pages/inbox/Chat/index.tsx
  - api-v0:server/controllers/WbaCloudController.js
codigo:
  - web:src/pages/inbox/Message.tsx
  - web:src/pages/inbox/MessageDrop.tsx
  - web:src/pages/inbox/Chat/index.tsx
  - api-v0:server/controllers/WbaCloudController.js
verificado_em: 2026-11-26
---

## Pergunta

Posso apagar ou editar uma mensagem enviada pelo WhatsApp oficial?

## Resposta

Não. Em um canal de **WhatsApp oficial**, a opção **Excluir** não aparece para apagar mensagens já enviadas, e a Kinbox não possui opção para editar mensagens enviadas em nenhum canal.

Como contorno, envie uma nova mensagem corrigindo o que foi enviado. Se precisar deixar um registro interno sobre o ocorrido apenas para a equipe, use **Enviar nota de time**.

Quando o próprio contato edita uma mensagem no WhatsApp:

- **WhatsApp oficial (fora de coexistência):** a conversa exibe o aviso `"Seu cliente editou uma mensagem, mas a API oficial do WhatsApp não envia o novo conteúdo. Confirme com ele a alteração."`.
- **WhatsApp oficial em coexistência:** a edição do contato chega à conversa, exibindo o rótulo **Editado** e a opção **Ver histórico de edições** no menu da mensagem.

Veja mais em [Configurações do WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/configuracoes).

## Variações

- consigo excluir uma mensagem que mandei errado no whatsapp oficial
- por que não aparece o botão de apagar mensagem no canal oficial
- tem como deletar mensagem para todos na api oficial do whatsapp
- mandei uma mensagem errada no whatsapp oficial, como apagar
- dá para remover mensagem enviada pelo whatsapp oficial na kinbox
- consigo editar uma mensagem que já enviei no whatsapp oficial
- apareceu aviso de que o cliente editou uma mensagem mas não mostra o texto novo

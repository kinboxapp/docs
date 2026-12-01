---
title: Até quando posso responder no Instagram e dá para usar template?
description: A Kinbox não mostra prazo nem tem template no Instagram e no Facebook; quem define o prazo para responder é a Meta.
keywords: [prazo instagram, janela instagram, template instagram, reabrir conversa instagram, mensagem não enviada instagram, 24 horas instagram]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-03-21
  - web:src/pages/inbox/Chat/index.tsx
  - api-v0:server/controllers/KinboxDirectController.js
  - api-v0:server/controllers/MessengerController.js
codigo:
  - web:src/pages/inbox/Chat/index.tsx
  - api-v0:server/controllers/**
verificado_em: 2026-12-01
---

## Pergunta

Até quando posso responder no Instagram e dá para usar template?

## Resposta

No Instagram e no Facebook Messenger, depois de um tempo desde a última mensagem do contato, a Meta deixa de aceitar o envio, e **não existe template** nesses canais.

A Kinbox não mostra contador de prazo nem bloqueia o campo de resposta no Instagram nem no Facebook. O contador e o botão **Enviar template** existem apenas no WhatsApp oficial (veja [Janela de 24 horas](/docs/canais/whatsapp/whatsapp-cloud-api/janela-de-24-horas)).

A Meta define o prazo: 24 horas após a última mensagem do contato, e até 7 dias para mensagens de atendimento humano. As mensagens que membros enviam pela Kinbox saem com a etiqueta de atendimento humano da Meta. Quem aceita ou recusa o envio é a Meta. Se ela recusar o envio, a mensagem fica com erro na conversa e o motivo aparece ao passar o mouse sobre o ícone de erro.

Passado o prazo, o contato precisa escrever de novo para reabrir a conversa; em geral, responder pelo aplicativo do Instagram reinicia o prazo na Meta. Não dá para iniciar conversa nova pelo Instagram nem pelo Facebook Messenger na Kinbox (veja [Iniciar uma conversa com um contato](/docs/conversas/iniciar-conversa)). Veja também [Conectar o Instagram](/docs/canais/instagram) e [Conectar o Facebook Messenger](/docs/canais/facebook/conectar).

## Variações

- qual o prazo para responder um cliente no instagram
- dá para mandar template no instagram ou no facebook
- mensagem no instagram dá erro depois de alguns dias
- como reabrir conversa antiga no direct do instagram
- existe janela de 24 horas no instagram da kinbox
- não consigo responder uma conversa antiga do instagram

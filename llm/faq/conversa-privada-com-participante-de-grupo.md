---
title: Como mando mensagem no privado para um participante de um grupo do WhatsApp?
description: Na conversa do grupo, abra o menu da mensagem da pessoa e clique em Conversar com seguido do número, quando o WhatsApp enviar o telefone dela.
keywords: [mensagem privada participante grupo whatsapp, conversar no privado grupo whatsapp, chamar participante de grupo no privado, conversar com número grupo, participante número oculto grupo whatsapp, enviar mensagem individual participante grupo, permitir grupos de whatsapp, post v1 messages send participante grupo, iniciar conversa privada grupo]
publico: llm
tipo: faq
fontes:
  - lacuna 6b1718ab7b8f44290f8d236c
  - web:src/pages/inbox/MessageDrop.tsx
  - api:src/modules/messages/v1/recipient-phone.helper.ts
codigo:
  - web:src/pages/inbox/MessageDrop.tsx
  - api:src/modules/messages/v1/recipient-phone.helper.ts
verificado_em: 2026-12-31
---

## Pergunta

Como mando mensagem no privado para um participante de um grupo do WhatsApp?

## Resposta

Na conversa do grupo, abra o menu da mensagem enviada pela pessoa e clique em **Conversar com** seguido do número dela.

- **O que acontece ao clicar:** se já existir uma conversa com esse número no mesmo canal, a Kinbox abre essa conversa. Se não existir, abre a janela de nova mensagem com o número e o canal do grupo já preenchidos (veja [Gerenciar conversas](/docs/conversas/gerenciar-conversas)).
- **Quando a opção não aparece:** o item só aparece quando a Kinbox recebeu o telefone de quem enviou aquela mensagem. Se o participante estiver com o número oculto pelo WhatsApp, a Kinbox não recebe o telefone e a opção não aparece. Nesse caso, peça o número no grupo ou peça que a pessoa envie uma mensagem direta para o canal.
- **Pela API pública:** envie uma mensagem individual em `POST /v1/messages/send` ([Enviar mensagem](/api-reference/messages/send-a-message)) passando o telefone da pessoa em `to`, com 10 a 13 dígitos incluindo DDI. O identificador do grupo é recusado.

Grupos só existem em canais de WhatsApp por QR Code com **Permitir Grupos de WhatsApp** ativado (veja [Configurações do WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/configuracoes)).

## Variações

- como chamar um integrante de grupo do whatsapp no privado pela kinbox
- onde fica a opção conversar com para responder no privado quem mandou mensagem no grupo
- por que não aparece o botão conversar com na mensagem de um participante do grupo
- participante com número oculto no grupo do whatsapp não mostra telefone na kinbox
- consigo mandar mensagem no privado para alguém de um grupo usando a api pública
- ao clicar em conversar com no grupo a kinbox abre a conversa existente ou cria outra
- grupos de whatsapp funcionam no whatsapp oficial ou só no qr code

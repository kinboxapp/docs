---
title: Dá para enviar mensagem para um grupo de WhatsApp pela API?
description: Não, POST /v1/messages/send aceita apenas números de telefone individuais de 10 a 13 dígitos e recusa identificadores de grupo com HTTP 400.
keywords: [enviar mensagem grupo whatsapp api, post v1 messages send grupo, api grupo whatsapp, setGroupId grupo whatsapp, erro 400 to is not a valid phone number, enviar mensagem por conversation id api, ler mensagens grupo whatsapp api, bot grupo whatsapp qr code, whatsapp oficial grupos]
publico: llm
tipo: faq
fontes:
  - lacuna 6b1718ab7b8f44290f8d236c
  - api:src/modules/messages/v1/messages.public.service.ts
  - api:src/modules/messages/v1/recipient-phone.helper.ts
codigo:
  - api:src/modules/messages/v1/messages.public.service.ts
  - api:src/modules/messages/v1/recipient-phone.helper.ts
verificado_em: 2026-12-24
---

## Pergunta

Dá para enviar mensagem para um grupo de WhatsApp pela API?

## Resposta

Não. A API pública não permite enviar mensagens para grupos de WhatsApp.

Em `POST /v1/messages/send` ([Enviar mensagem](/api-reference/messages/send-a-message)), o campo `to` exige um número de telefone com DDI, DDD e número (10 a 13 dígitos, como `5511900000001`). Em canais de WhatsApp e SMS, enviar o identificador de um grupo é recusado com erro HTTP 400 (`"to" is not a valid phone number...`). Também não existe uma rota para enviar mensagem em uma conversa existente usando o ID da conversa.

Atenção ao campo `setGroupId` em `callOptions`: ele define o grupo de membros da Kinbox que recebe a conversa, e não um grupo de WhatsApp.

O que você pode fazer hoje:

- **Ler mensagens do grupo pela API:** as mensagens de uma conversa de grupo podem ser consultadas em `GET /v1/conversations/{id}/messages` ([Listar mensagens da conversa](/api-reference/messages/list-conversation-messages)).
- **Avisar várias pessoas pela API:** faça um envio individual para cada telefone.
- **Responder grupos dentro da Kinbox:** use a **Caixa de entrada** ou um bot com **Atende grupos do WhatsApp** ligado, apenas em canais de WhatsApp por QR Code com o grupo ativado em **Permitir Grupos de WhatsApp** (veja [Configurações do WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/configuracoes)). O WhatsApp oficial não tem grupos.

## Variações

- consigo mandar mensagem em grupo do whatsapp usando post v1 messages send
- por que a api retorna erro 400 quando passo o id do grupo no campo to
- setgroupid serve para enviar mensagem para grupo de whatsapp
- existe rota na api pública para mandar mensagem pelo id da conversa
- como ler as mensagens de um grupo de whatsapp pela api da kinbox
- como responder grupos de whatsapp automaticamente na kinbox
- whatsapp oficial aceita envio para grupos pela api

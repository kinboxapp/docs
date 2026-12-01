---
title: Como impedir que a IA responda junto com a equipe, depois de resolver ou quando a equipe responde pelo celular?
description: Por que o agente de IA para quando um membro responde pela Kinbox mas continua quando a resposta vem do celular no WhatsApp por QR Code, e como evitar com bloco Decisão e tags.
keywords: [agente responde junto com humano, ia responde junto com atendente, responder pelo celular agente continua, celular whatsapp qr code ia, impedir ia de responder, pausar agente de ia, agente reabre conversa resolvida]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-06-24
  - api-v0:server/modules/chat/auxiliary/sendMessageToClient.js
  - api-v0:server/modules/chat/auxiliary/sendMessageByClient.js
  - web:src/components-old/forms/ConditionsInput/index.tsx
  - web:src/pages/settings/bot/drawers/EditNodeDecisionDrawer.tsx
codigo:
  - api-v0:server/modules/chat/auxiliary/**
  - web:src/pages/settings/bot/drawers/**
  - web:src/components-old/forms/ConditionsInput/**
verificado_em: 2026-12-01
---

## Pergunta

Como impedir que a IA responda junto com a equipe, depois de resolver ou quando a equipe responde pelo celular?

## Resposta

Quando um membro envia uma mensagem comum **pela Kinbox** (nota interna e mensagem de sistema não contam), o agente de IA para automaticamente naquela sessão e só volta numa sessão nova; já em canais de **WhatsApp por QR Code**, uma resposta digitada no celular do número entra como **Celular** e não para o agente.

- **Resposta pela Kinbox:** atender direto pela **Caixa de entrada** desliga o bot do agente na sessão em andamento.
- **Resposta pelo celular (somente WhatsApp por QR Code):** a Kinbox não pausa o agente quando alguém responde direto pelo aparelho conectado. Para evitar que a IA continue respondendo nessas conversas, monte o atendimento em um bot com um bloco **Decisão** antes do bloco **Agente de IA** usando a condição **Tags** (**contém** ou **não contém**). Várias condições no mesmo bloco **Decisão** valem com **E** (todas verdadeiras). Quando a equipe atender pelo celular, aplique a tag definida por você (o nome da tag é livre; uma automação também pode aplicá-la) para que o fluxo desvie do agente.
- **Conversa resolvida:** mensagens recebidas dentro do tempo de tolerância após a resolução reabrem a conversa. Para evitar que o agente volte a responder em uma conversa já resolvida, ajuste o desenho do bot — por exemplo, aplicando uma tag na resolução para que o bloco **Decisão** desvie do bloco **Agente de IA**.

Veja mais em [Ligar o agente aos canais e passar para um humano](/docs/agente-de-ia/conectar-canais), [Blocos do bot](/docs/bot/blocos-do-bot) e [Conversas, sessões e status](/docs/conceitos/conversas-e-sessoes).

## Variações

- a ia continua respondendo mesmo depois que eu respondi no whatsapp do celular
- como pausar o agente de ia quando um atendente entra na conversa
- por que o agente de ia responde junto com o atendente
- como bloquear o agente de ia em conversas com uma tag específica
- o agente de ia responde de novo quando a conversa já foi resolvida
- nota interna faz o agente de ia parar de responder

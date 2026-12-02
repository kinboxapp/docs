---
title: O que a opção Apenas Receptivo bloqueia no canal de WhatsApp?
description: Com Apenas Receptivo o canal não inicia conversas nem entra em campanhas; responder uma conversa aberta continua funcionando.
keywords: [apenas receptivo, não consigo iniciar conversa, canal não aparece ao enviar mensagem, chat ativo, erro de permissão de canal, canal fora das campanhas, mandar mensagem nova, só consigo responder, só recebe e responde]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-03-31
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/components-old/inbox/NewMessageModal/index.tsx
  - api-v0:server/controllers/CallController.js
codigo:
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/components-old/inbox/NewMessageModal/index.tsx
  - api-v0:server/controllers/CallController.js
verificado_em: 2026-12-01
---

## Pergunta

O que a opção Apenas Receptivo bloqueia no canal de WhatsApp?

## Resposta

Com **Apenas Receptivo** ligada (opção disponível no WhatsApp por QR Code e no WhatsApp oficial), você consegue responder uma conversa aberta pelo contato, mas não consegue iniciar conversas novas nem usar o canal em campanhas.

- **Sintomas:** o canal não aparece na lista de canais da janela **Enviar mensagem**, iniciar conversa por operador devolve o erro `"Esse canal não tem permissão para chat ativo"` e o canal não aparece ao criar campanhas.
- **Como desativar:** abra o canal em **Configurações** → **Chat** → **Canais**, desligue **Apenas Receptivo** e clique em **Salvar**. A opção fica desativada para quem tem a restrição **Somente pode dar manutenção simples em canais**; se estiver bloqueada para você, peça ao proprietário do workspace ou a quem administra os canais. Para iniciar conversa com um número novo em um canal específico, o canal também precisa estar **Conectado** e o membro precisa da permissão **Iniciar chat ativo** (ou ser proprietário).
- **O que não é:** **Apenas Receptivo** não impede responder uma conversa iniciada pelo contato. Se a mensagem aparece na Kinbox e não chega ao contato, veja a FAQ "O canal aparece conectado, mas as mensagens não chegam" e [Meu WhatsApp desconectou](/docs/canais/whatsapp/whatsapp-app/como-evitar-que-o-celular-desconecte). Se apenas um canal com número novo falhar, costuma ajudar clicar em **Reiniciar canal**.

Veja mais em [Configurações do WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/configuracoes).

## Variações

- para que serve a opção apenas receptivo no whatsapp
- meu canal de whatsapp não aparece em enviar mensagem
- erro esse canal não tem permissão para chat ativo
- não consigo iniciar conversa nova por um canal de whatsapp
- canal de whatsapp não aparece para criar campanha
- apenas receptivo impede responder conversas abertas
- canal não aparece na lista para mandar mensagem nova
- consigo responder mas não consigo mandar mensagem primeiro
- número só recebe e responde, não abre nova conversa
- não consigo chamar o cliente primeiro por esse canal
- canal sumiu da lista quando tento chamar um contato

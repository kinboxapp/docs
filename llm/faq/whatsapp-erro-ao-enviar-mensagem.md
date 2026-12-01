---
title: Aparece erro ao enviar mensagem pelo WhatsApp por QR Code. O que fazer?
description: Como ler o motivo do erro, o que significa o ícone de relógio e o que fazer quando o envio falha no WhatsApp por QR Code (Express e Clássica).
keywords: [erro ao enviar mensagem, connection closed, "428", conexão fechada, erro desconhecido, canal desativado, relógio na mensagem, tentando reenviar, copiar erro, mensagem com erro]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-03-04
  - web:src/pages/inbox/Message.tsx
  - api-v0:server/modules/chat/auxiliary/sendMessageToClient.js
  - api-v0:server/modules/scheduler/callMessagesScheduler.js
codigo:
  - web:src/pages/inbox/Message.tsx
  - web:src/pages/settings/channels/index.tsx
  - api-v0:server/modules/chat/auxiliary/**
  - api-v0:server/modules/scheduler/**
verificado_em: 2026-12-01
---

## Pergunta

Aparece erro ao enviar mensagem pelo WhatsApp por QR Code. O que fazer?

## Resposta

No WhatsApp por QR Code (**Express** e **Clássica**), o erro ao enviar quase sempre indica que o canal estava fora do ar ou desatualizado no momento do envio: passe o mouse sobre o ícone na mensagem para ver o motivo (ou clique em **Copiar erro** no menu da mensagem; sem motivo detalhado, aparece "Erro ao enviar mensagem").

- **Ícone de relógio (só na Clássica):** a Kinbox ainda está tentando reenviar a mensagem sozinha (até 4 tentativas, enquanto o canal está **Conectado** e em até 4 horas) e mostra o erro se todas falharem. Na **Express**, não há reenvio automático: a mensagem fica com erro na hora e você precisa reenviar depois que o canal voltar.
- **Conexão fechada, "Connection Closed", código 428 ou "erro desconhecido" (Clássica):** em geral, indica que a conexão do canal com o WhatsApp caiu no momento do envio.
- **Canal desativado:** o canal foi excluído na Kinbox ("Não é possível enviar mensagem por um canal desativado"). Se você conectar o mesmo número de novo no workspace, a Kinbox reaproveita o canal excluído junto com as conversas.
- **Códigos na Express:** ao passar o mouse sobre o erro, podem aparecer códigos como `instance_not_connected` (canal fora do ar), `phone_not_on_whatsapp` (número sem WhatsApp) ou `media_invalid` (arquivo inválido ou acima do limite).

**O que fazer:** em **Configurações** → **Chat** → **Canais**, clique em **Reiniciar** no menu de três pontos do canal e tente enviar de novo. Se continuar, use **Desconectar** e leia o QR Code de novo com o mesmo número, ou clique em **Recriar** (na **Clássica**, escolhendo **Express** em **Tipo de conexão**). Um erro pontual costuma normalizar sozinho; se persistir, fale com o suporte da Kinbox informando o link da conversa, a data e o horário. Veja mais em [Meu WhatsApp desconectou](/docs/canais/whatsapp/whatsapp-app/como-evitar-que-o-celular-desconecte).

## Variações

- erro connection closed ao enviar no whatsapp
- mensagens dão erro desconhecido e somem
- erro de canal desativado depois de reativar o whatsapp
- não consigo enviar mensagem pelo canal e aparece erro
- mensagem fica com relógio e depois dá erro
- erro 428 no whatsapp da kinbox

---
title: A Kinbox traz as conversas antigas do meu WhatsApp?
description: Tanto a conexão Express quanto a Clássica do WhatsApp por QR Code têm Sincronizar histórico, mas sem trazer o histórico completo do celular; na Express vêm até 50 mensagens recentes enviadas ao conectar, sem mídia.
keywords: [histórico whatsapp, conversas antigas, sincronizar histórico, sincronizar histórico express, conversas antigas express, mídia indisponível, importar mensagens, express, clássica]
publico: llm
tipo: faq
fontes:
  - KIN-7568
  - kinboxapp/kinbox-web#944
  - kinboxapp/kinbox-api-v0#150
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/SyncZapHistoryModal.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - api-v0:server/controllers/WppController.js
  - api-v0:server/services/WorkspacePlatformService.js
codigo:
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/SyncZapHistoryModal.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - api-v0:server/controllers/WppController.js
  - api-v0:server/services/WorkspacePlatformService.js
verificado_em: 2026-11-30
---

## Pergunta

A Kinbox traz as conversas antigas do meu WhatsApp?

## Resposta

Em parte: no WhatsApp por QR Code, tanto a conexão **Express** quanto a **Clássica** têm a ação **Sincronizar histórico** (no WhatsApp oficial ela não existe), mas ela não traz o histórico completo do celular.

- **Na conexão Express (padrão):** **Sincronizar histórico** aparece na lista de canais, na tela do canal (exige permissão **Gerenciar Canais** e canal **Conectado**) e no menu de três pontos dentro da conversa (desativado apenas para quem tem a restrição **Não pode sincronizar histórico**). Ela importa apenas as mensagens recentes que o celular enviou ao conectar (até **50 mensagens por conversa**), sem mídia (fotos, áudios e arquivos entram como um texto avisando que a mídia está indisponível). Na sincronização do canal inteiro, conversas que já existem na Kinbox são puladas — para completar uma delas, use **Sincronizar histórico** dentro da conversa. Logo depois de conectar, aguarde alguns minutos antes de sincronizar; canais conectados antes desse recurso precisam ser reconectados.
- **Na conexão Clássica:** canais conectados têm **Sincronizar histórico** com 10 a 10.000 conversas mais recentes (padrão 500) e 20 (padrão) ou 40 mensagens por conversa, podendo não trazer todo o histórico.
- **Canal excluído e recriado:** se um número já teve um canal excluído na Kinbox e você criar outro canal com o mesmo número, as conversas que já estavam na Kinbox voltam junto.

Veja mais em [O que funciona e o que não funciona no WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/o-que-funciona) e [Configurações do WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/configuracoes).

## Variações

- quando conecto o whatsapp por qr code puxa o histórico do celular
- sincronizar histórico express
- conversas antigas express
- onde fica o botão sincronizar histórico no whatsapp express
- minhas conversas antigas do celular não apareceram na kinbox
- dá para importar mensagens antigas do whatsapp na kinbox
- por que a mídia aparece indisponível depois de sincronizar o histórico
- como sincronizar histórico de conversas do whatsapp

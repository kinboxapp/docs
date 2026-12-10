---
title: A Kinbox traz as conversas antigas do meu WhatsApp?
description: Tanto a conexão Express quanto a Clássica do WhatsApp por QR Code têm Sincronizar histórico, mas sem trazer o histórico completo do celular; na Express vêm até 50 mensagens recentes enviadas ao conectar, sem mídia.
keywords: [histórico whatsapp, conversas antigas, sincronizar histórico, sincronizar histórico express, conversas antigas express, mídia indisponível, importar mensagens, express, clássica, mensagens perdidas, recuperar mensagens que não chegaram, histórico travado em 0%, importar arquivo exportado do whatsapp, já existe uma sincronização de histórico em andamento, sincronização em andamento]
publico: llm
tipo: faq
fontes:
  - KIN-8020
  - kinboxapp/kinbox-api-v0#194
  - kinboxapp/kinbox-api-v0#220
  - KIN-7568
  - kinboxapp/kinbox-web#944
  - kinboxapp/kinbox-api-v0#150
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/SyncZapHistoryModal.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - api-v0:server/controllers/WppController.js
  - api-v0:server/services/WorkspacePlatformService.js
  - lacuna suporte-03-12
codigo:
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/SyncZapHistoryModal.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - api-v0:server/controllers/WppController.js
  - api-v0:server/services/WorkspacePlatformService.js
verificado_em: 2026-12-09
---

## Pergunta

A Kinbox traz as conversas antigas do meu WhatsApp?

## Resposta

Em parte: no WhatsApp por QR Code, tanto a conexão **Express** quanto a **Clássica** têm a ação **Sincronizar histórico** (no WhatsApp oficial ela não existe), mas ela não traz o histórico completo do celular.

- **Na conexão Express (padrão):** **Sincronizar histórico** aparece na lista de canais, na tela do canal (exige permissão **Gerenciar Canais** e canal **Conectado**) e no menu de três pontos dentro da conversa (desativado apenas para quem tem a restrição **Não pode sincronizar histórico**). Ela importa apenas as mensagens recentes que o celular enviou ao conectar (até **50 mensagens por conversa**), sem mídia (fotos, áudios e arquivos entram como um texto avisando que a mídia está indisponível). Na sincronização do canal inteiro, a Kinbox seleciona até a **Quantidade de conversas** escolhida (começando pelas que o celular lista primeiro) e pula conversas que já existem na Kinbox — as conversas puladas contam dentro desse limite, então pode entrar menos do que o número escolhido; para completar uma conversa já existente, use **Sincronizar histórico** dentro da conversa. Entre as conversas importadas na mesma rodada no canal inteiro na **Express**, a de mensagem mais recente fica à frente das mais antigas em **Abertos** (a posição em relação a conversas que já estavam em **Abertos** depende da última mensagem de cada uma), com a prévia mostrando a última mensagem da conversa; conversas importadas antes dessa mudança não são reordenadas. Cada canal **Express** executa apenas **uma** sincronização do canal inteiro por vez (outro canal do mesmo workspace pode sincronizar ao mesmo tempo); essa trava não vale para **Sincronizar histórico** dentro de uma conversa nem para a conexão **Clássica**. Logo depois de conectar, aguarde alguns minutos antes de sincronizar; canais conectados antes desse recurso precisam ser reconectados.
- **Na conexão Clássica:** canais conectados têm **Sincronizar histórico** com 10 a 10.000 conversas mais recentes (padrão 500) e 20 (padrão) ou 40 mensagens por conversa, podendo não trazer todo o histórico.
- **Canal excluído e recriado (mesmo número no WhatsApp por QR Code):** se um número já teve um canal excluído na Kinbox e você criar outro canal com o **mesmo número**, o canal antigo volta com as conversas que já estavam na Kinbox.
- **Mensagens que não chegaram durante uma queda:** mensagens que o canal não recebeu enquanto esteve fora do ar não são recuperadas depois (na **Express**, entram apenas as mensagens recentes enviadas pelo celular ao conectar).
- **Tempo e andamento da sincronização:** **Sincronizar histórico** avisa que o processo pode levar vários minutos, mostra "Sincronizando conversas... 0%" enquanto roda e, ao concluir, o aviso de progresso some e aparece `"Conversas sincronizadas."`. Na conexão **Express**, iniciar outra sincronização do canal inteiro no mesmo canal enquanto uma está em andamento exibe o aviso `"Já existe uma sincronização de histórico em andamento neste canal. Aguarde terminar para sincronizar de novo."` e mantém a janela aberta — aguarde terminar (ou, se algo travar sem andamento, tente de novo depois de alguns minutos). A trava é por canal e não impede usar **Sincronizar histórico** dentro de uma conversa.
- **Arquivo exportado do WhatsApp:** não existe importação de histórico por arquivo exportado do WhatsApp na Kinbox. O que existe é exportar conversas da Kinbox para uma planilha CSV (veja [Ações em lote e exportar conversas](/docs/conversas/acoes-em-lote-e-exportar)).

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
- mensagens que não chegaram durante a queda dá para recuperar
- histórico do whatsapp fica em 0 por cento
- importar conversa exportada do whatsapp para a kinbox
- já existe uma sincronização de histórico em andamento neste canal
- ordem das conversas depois de sincronizar histórico no express

---
title: Quais são os limites de arquivo no bloco Mídia e no Notificar?
description: Limite de upload no bloco Mídia (100 MB), limites menores de entrega do WhatsApp oficial (áudio, vídeo e carrossel) e exigência de anexo em templates no bloco Notificar.
keywords: [limite de mídia bot, tamanho máximo vídeo bot, tamanho máximo áudio bot, bloco mídia não envia, mp3 whatsapp oficial, ogg opus, anexo notificar template, 16 mb whatsapp]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-43
  - web:src/pages/settings/bot/drawers/EditNodeAttachmentDrawer.tsx
  - web:src/pages/settings/bot/drawers/EditNodeNotifyDrawer.tsx
  - api:src/modules/assets/assets.controller.ts
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/chat/botFlowV2.js
codigo:
  - web:src/pages/settings/bot/**
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/chat/chatBotHandler.js
verificado_em: 2026-12-01
---

## Pergunta

Quais são os limites de arquivo no bloco **Mídia** e no **Notificar**?

## Resposta

O upload no bloco **Mídia** (um arquivo por bloco) aceita arquivos de até **100 MB** (e até 20 arquivos por envio; acima de 100 MB aparece `"Arquivo acima do limite de 100 MB"`), mas o envio real segue os limites menores do canal — no WhatsApp oficial, arquivos acima do limite da Meta não são entregues.

**Limites de entrega no WhatsApp oficial:**

- **Áudio:** até **16 MB**, com endereço em HTTPS, nos formatos `audio/aac`, `audio/mp4`, `audio/mpeg` (`.mp3`), `audio/amr` e `audio/ogg`. Áudios `ogg/opus` são enviados como mensagem de voz.
- **Vídeo:** até **16 MB**. Vídeos acima de 16 MB não são enviados — reduza o tamanho do arquivo antes de subir.
- **Carrossel:** imagem até **5 MB** (`jpeg` ou `png`) e vídeo até **16 MB** (`mp4`, `3gp`, `3gpp`).

**Comportamento em caso de falha ou arquivo ausente:**

- Como o upload do bot aceita até 100 MB, um arquivo grande pode subir no editor mas falhar na entrega pelo WhatsApp oficial. Quando ultrapassa o limite da Meta, a mensagem não é enviada e não há aviso ao contato.
- Um bloco **Mídia** sem arquivo anexado não envia nada e o fluxo segue para o próximo bloco.

**Anexo no bloco Notificar (WhatsApp oficial):**

- Quando você escolhe um template com cabeçalho de imagem, vídeo ou documento no bloco **Notificar**, o anexo é obrigatório (`"Necessário escolher um anexo"`). A tela não valida o tamanho do arquivo, mas valem os mesmos limites de entrega do WhatsApp oficial.

Veja [Blocos do bot](/docs/bot/blocos-do-bot).

## Variações

- qual o tamanho máximo de vídeo que o bot envia no whatsapp
- subi um vídeo no bloco mídia mas o cliente não recebeu
- formatos de áudio aceitos no bot no whatsapp oficial
- bot aceita arquivo acima de 16 mb
- erro necessário escolher um anexo no bloco notificar
- limite de imagem e vídeo no carrossel do whatsapp oficial

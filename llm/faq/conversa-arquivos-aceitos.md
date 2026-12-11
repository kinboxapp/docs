---
title: Que arquivos posso mandar e por que o áudio não toca?
description: A Kinbox aceita até 100 MB por arquivo e 20 arquivos por vez, sujeitos aos limites de cada canal; no WhatsApp, imagens são convertidas para JPEG e áudios que não tocam podem ser baixados.
keywords: [arquivos aceitos, tamanho máximo arquivo, limite anexo, 100 mb, 250 mb, áudio não toca, áudio não reproduz, baixar áudio, erro ao enviar arquivo, jpeg, jpg, png, formato de imagem, tipo de arquivo não suportado, tamanho máximo meta, 5 mb, 16 mb, erro ao subir arquivos]
publico: llm
tipo: faq
fontes:
  - KIN-8078
  - kinboxapp/kinbox-api-v0#225
  - lacuna suporte-04-29
  - lacuna suporte-04-02
  - lacuna suporte-04-07
  - api:src/modules/assets/assets.controller.ts
  - api:src/modules/assets/multipart-files.util.ts
  - api:src/modules/whatsapp-api/services/templates/whatsapp-media.rules.ts
  - web:src/pages/inbox/ChatTextEditorPure.tsx
  - web:src/pages/inbox/AttachFileModal.tsx
  - web:src/pages/inbox/ComposerAttachments.tsx
  - web:src/components/base/audio/WhatsAppAudioPlayer.tsx
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/audioConverter.js
  - api-v0:server/modules/**
codigo:
  - api:src/modules/assets/**
  - api:src/modules/whatsapp-api/services/templates/whatsapp-media.rules.ts
  - web:src/pages/inbox/ChatTextEditorPure.tsx
  - web:src/pages/inbox/AttachFileModal.tsx
  - web:src/pages/inbox/ComposerAttachments.tsx
  - web:src/components/base/audio/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/audioConverter.js
  - api-v0:server/modules/**
verificado_em: 2026-12-11
---

## Pergunta

Que arquivos posso mandar e por que o áudio não toca?

## Resposta

No editor da Kinbox você pode enviar até 20 arquivos por vez, com limite de 100 MB por arquivo, sem filtro de formato no editor (imagem, vídeo e áudio são reconhecidos pelo tipo e o restante vai como arquivo). Acima desses limites aparecem os avisos "Arquivo acima do limite de 100 MB" ou "Envie no máximo 20 arquivos por vez". Durante o envio aparece "Subindo arquivos..."; se falhar, aparece "Erro ao subir arquivos" ou "Erro ao enviar" abaixo dos anexos, e os arquivos continuam no editor para tentar de novo.

Em qualquer canal de WhatsApp, toda imagem que não é JPEG (como PNG, WebP, HEIC e GIF) é convertida para JPEG com largura máxima de 1600 pixels antes do envio — por isso, GIF perde a animação e trocar o formato de JPEG para PNG não costuma resolver erros de envio (reduza o tamanho do arquivo e confira o motivo do erro no ícone vermelho). Em Instagram, Messenger e outros canais, os arquivos vão sem conversão de imagem.

Além do limite da Kinbox, cada canal tem regras próprias:

- **WhatsApp oficial:** áudios aceitos nos formatos `aac`, `mp4`, `mpeg`, `amr` e `ogg` até 16 MB (só saem como mensagem de voz em `ogg`, `oga` ou `opus`). Pelas regras da Meta para mensagens do WhatsApp oficial: imagens JPEG ou PNG até 5 MB, vídeos MP4 até 16 MB, áudios até 16 MB e documentos até 100 MB. Em modelos de mensagem (templates) com mídia: imagem JPEG ou PNG até 5 MB, vídeo MP4 até 16 MB e documento PDF até 100 MB.
- **WhatsApp por QR Code (Express):** no recebimento, aceita arquivos de até **250 MB** por mídia (acima de 250 MB, a mensagem entra na conversa com o aviso `"O cliente enviou um arquivo maior que 250 MB (nome, tamanho), que o Kinbox não consegue receber. Veja o arquivo no WhatsApp do celular ou peça que ele envie por outro meio."` e mantém a legenda); no envio, vale o limite de 100 MB da Kinbox.
- **Instagram e Messenger:** áudios de até 25 MB, convertidos para MP4/AAC antes do envio.
- Quando o canal recusa um arquivo, a mensagem fica marcada com erro na conversa: passe o mouse sobre o triângulo vermelho ou use **Copiar erro** no menu da mensagem (veja [Não consigo responder ou ver uma conversa](/docs/conversas/problemas-comuns)).

Se um áudio recebido não tocar na conversa, o player exibe "Não foi possível reproduzir este áudio." e o link **Baixar áudio** (também disponível no menu de três pontos da mensagem) para reproduzir fora da Kinbox. Veja mais soluções em [Não consigo responder ou ver uma conversa](/docs/conversas/problemas-comuns) e [Atender uma conversa](/docs/conversas/gerenciar-conversas).

## Variações

- qual o tamanho máximo de arquivo que posso enviar na conversa
- quantos anexos consigo mandar de uma vez
- por que imagem jpeg ou png dá erro ao enviar no whatsapp
- quais formatos de arquivo e vídeo o whatsapp oficial aceita
- limite de mb para imagem, vídeo, áudio e pdf na caixa de entrada
- apareceu erro ao subir arquivos na conversa
- por que o áudio do cliente não abre nem toca
- não consigo ouvir mensagem de voz na kinbox

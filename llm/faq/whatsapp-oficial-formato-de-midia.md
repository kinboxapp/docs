---
title: "Quais formatos e tamanhos de imagem, vídeo e áudio o WhatsApp oficial aceita (erro de mídia)?"
description: Formatos e limites de mídia no editor de templates e nas conversas do WhatsApp oficial na Kinbox, além do que fazer quando a Meta recusa um arquivo.
keywords: [formato de mídia whatsapp oficial, tamanho máximo vídeo template, tamanho imagem template, tamanho pdf template, erro de mídia whatsapp oficial, "131053", áudio whatsapp oficial, h.264 aac, necessário escolher um anexo, media_invalid]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-09
  - web:src/pages/settings/whatsappApi/components/WhatsappMediaUploadField.tsx
  - web:src/pages/settings/whatsappApi/sections/templateBuilder/fields/HeaderFields.tsx
  - api:src/modules/whatsapp-api/services/templates/whatsapp-media.rules.ts
  - api:src/modules/whatsapp-api/utils/meta-graph-error.mapper.ts
  - web:src/components-old/inbox/NewMessageModal/index.tsx
  - web:src/components-old/inbox/NewMessageModal/NewMessageTemplate.tsx
  - web:src/lib/whatsappTemplateSend.ts
  - web:src/pages/inbox/AttachFileModal.tsx
  - api-v0:server/controllers/WbaCloudController.js
codigo:
  - web:src/pages/settings/channels/whatsappCloud/**
  - web:src/pages/settings/channels/whatsapp/embed/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
  - web:src/pages/settings/whatsappApi/components/WhatsappMediaUploadField.tsx
  - web:src/pages/inbox/AttachFileModal.tsx
  - web:src/lib/whatsappTemplateSend.ts
  - api:src/modules/whatsapp-api/services/templates/whatsapp-media.rules.ts
verificado_em: 2026-12-01
---

## Pergunta

Quais formatos e tamanhos de imagem, vídeo e áudio o WhatsApp oficial aceita (erro de mídia)?

## Resposta

No **WhatsApp oficial**, os formatos e limites variam conforme o lugar em que o arquivo é enviado — no editor de templates (**Configurações** → **Automação** → **WhatsApp API**, exige permissão **Gerenciar Canais** ou ser proprietário do workspace) ou na conversa da **Caixa de entrada**.

### No template (cabeçalho e carrossel)

No editor de templates do **WhatsApp oficial** (campos **Amostra de mídia** — **Nenhum**, **Imagem**, **Vídeo**, **Documento** — e **Mídia do cabeçalho**), a Kinbox valida o tipo real do arquivo e o tamanho antes de enviar à Meta:

| Tipo | Formatos aceitos | Limite de tamanho | Mensagens de validação na tela |
| --- | --- | --- | --- |
| Imagem (cabeçalho e carrossel) | JPG ou PNG | Até 5 MB | `"Formato não permitido. Use JPG ou PNG."` / `"Imagem deve ter no máximo 5 MB."` |
| Vídeo (cabeçalho e carrossel) | MP4 | Até 16 MB | `"Formato não permitido. Use MP4."` / `"Vídeo deve ter no máximo 16 MB."` |
| Documento (cabeçalho) | PDF | Até 100 MB | `"Formato não permitido. Use PDF."` / `"Documento deve ter no máximo 100 MB."` |

- Ao tentar pedir aprovação sem enviar o arquivo de exemplo, aparece `"Envie a mídia do cabeçalho antes de solicitar aprovação."`.
- Se a Meta recusar o arquivo do cabeçalho, a tela exibe `"A Meta não aceitou o arquivo de mídia. Confira o formato e o tamanho do arquivo."`. No carrossel, falhas de envio exibem `"Não foi possível enviar a mídia."`.
- **Ao enviar um template com mídia pela conversa:** na janela **Enviar mensagem**, você precisa clicar em **Anexar** e escolher o arquivo do cabeçalho (sem anexo aparece `"Necessário escolher um anexo"`). Essa janela não confere o formato nem o tamanho do anexo antes de disparar — se o arquivo não atender às regras da Meta, a Meta recusa a entrega.

### Na conversa (WhatsApp oficial)

- **Áudio:** até **16 MB**, nos formatos `aac`, `mp4`, `mpeg` (`mp3`), `amr` e `ogg` (mensagem de voz apenas para `ogg`/`opus`).
- **Imagem:** ao enviar pelo anexo da conversa no WhatsApp (oficial e por QR Code), imagens que não são JPEG são convertidas automaticamente para JPEG (qualidade 0,85, fundo branco, até 1.600 px de largura).
- **Imagem e vídeo no canal oficial:** a Kinbox envia os arquivos diretamente para a Meta sem conferência prévia de tamanho na conversa. Se a Meta recusar o arquivo, a bolha exibe o ícone de alerta com o motivo original da Meta ao passar o mouse (na API pública, o erro `131053` aparece traduzido como `"A Meta não conseguiu processar a mídia. Confira o formato e o tamanho do arquivo."`).

### Se a Meta recusar o arquivo

As regras de codificação abaixo são da Meta e podem mudar (orientação de suporte):

- **Vídeo:** use MP4 com codificação **H.264** e áudio **AAC**. Se um vídeo for recusado, converta e comprima o arquivo antes de reenviar; em templates, crie um novo template com o arquivo corrigido.
- **Imagem:** use JPEG ou PNG; copiar e salvar/colar novamente a imagem pode ajudar a converter arquivos fora do padrão.
- **Áudio:** áudios gravados fora dos formatos aceitos pela Meta podem gerar erro de upload.

Veja também [Criar um template e enviar para aprovação](/docs/canais/criar-templates-dentro-do-kinbox) e [Enviar um template aprovado](/docs/canais/whatsapp/whatsapp-templates/enviar-template).

## Variações

- qual o tamanho máximo de vídeo e imagem para template no whatsapp oficial
- apareceu media_invalid ao enviar imagem ou vídeo no whatsapp oficial
- erro media upload error ou 131053 ao mandar arquivo na api oficial
- quais formatos de áudio o whatsapp oficial aceita na conversa
- por que meu vídeo mp4 dá erro ao subir no cabeçalho do template
- qual formato de documento posso colocar no template do whatsapp oficial
- apareceu necessário escolher um anexo ao enviar template na conversa

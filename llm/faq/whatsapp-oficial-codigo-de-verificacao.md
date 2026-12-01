---
title: "Como recebo o código de verificação do número (SMS ou ligação) se o chip não está num celular?"
description: A Kinbox não recebe o código de verificação da Meta; o chip precisa estar em um aparelho para receber SMS ou ligação, ou você pode escolher ligação em linhas de PABX em nuvem.
keywords: [código de verificação meta, sms verificação whatsapp oficial, ligação verificação whatsapp oficial, chip sem celular, pabx em nuvem whatsapp oficial, código pin meta, não recebo código sms meta]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-34
  - api-v0:server/controllers/WbaCloudController.js
  - web:src/pages/settings/channels/whatsapp/embed/AddWhatsappEmbedded.tsx
codigo:
  - web:src/pages/settings/channels/whatsappCloud/**
  - web:src/pages/settings/channels/whatsapp/embed/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
verificado_em: 2026-12-01
---

## Pergunta

Como recebo o código de verificação do número (SMS ou ligação) se o chip não está num celular?

## Resposta

No **WhatsApp oficial**, a verificação do número acontece diretamente na janela da Meta — a Kinbox não faz nem recebe esse código. Para concluir o cadastro, o chip do número precisa receber o SMS ou a ligação de verificação da Meta.

Orientações para receber o código (as regras e validações são da Meta e podem mudar):

- **Chip fora de um aparelho:** coloque o chip em um celular para receber o código por SMS ou ligação durante a conexão. Remover e adicionar o número novamente na Meta pode exigir uma nova verificação.
- **Linha em PABX em nuvem (sem chip em celular):** segundo orientação de suporte, escolha a opção de verificação por **ligação** na janela da Meta para ouvir o código.
- **Rigor variável da Meta:** a Meta pode aplicar verificações mais rigorosas em determinados períodos, e não foi possível contornar a etapa do código.

Veja mais requisitos antes de conectar em [Antes de conectar o WhatsApp oficial](/docs/canais/requisitos-para-se-ter-uma-api-oficial). Para outros erros durante a janela de conexão, consulte também "Erros ao conectar o WhatsApp oficial na janela da Meta".

## Variações

- meu chip do whatsapp oficial não está no celular, como recebo o código da meta
- consigo verificar número de pabx em nuvem na api oficial do whatsapp
- a kinbox consegue receber o código de verificação do número para mim
- preciso deixar o chip no celular para conectar o whatsapp oficial
- dá para ativar o whatsapp oficial sem receber sms nem ligação no número
- número fixo ou pabx recebe o código de verificação da meta por ligação

---
title: Consigo transcrever um áudio no bot e salvar o texto em um campo personalizado?
description: Os blocos tradicionais do bot não salvam a transcrição de áudio em campo personalizado; Entrada de dados grava apenas a URL do áudio, e Transcrever áudio existe só no bloco Menu para casar opções.
keywords: [transcrição de áudio bot, salvar transcrição em campo personalizado, entrada de dados áudio bot, transcrever áudio menu bot, bot ler áudio do cliente]
publico: llm
tipo: faq
fontes:
  - KIN-7985
  - lacuna 6b096fe57b8f44290f87367b
  - web:src/pages/settings/bot/drawers/EditNodeMenuDrawer.tsx
  - web:src/pages/settings/bot/drawers/EditNodeInputDrawer.tsx
  - web:src/pages/settings/bot/drawers/EditNodeSetFieldDrawer.tsx
  - api-v0:server/modules/chat/botFlowV2.js
  - api:src/modules/assist/assist.service.ts
  - api:src/modules/agents/tools/get-messages.tool.ts
codigo:
  - web:src/pages/settings/bot/drawers/EditNodeMenuDrawer.tsx
  - web:src/pages/settings/bot/drawers/EditNodeInputDrawer.tsx
  - api-v0:server/modules/chat/botFlowV2.js
  - api:src/modules/assist/assist.service.ts
verificado_em: 2026-12-01
---

## Pergunta

Consigo transcrever um áudio enviado pelo contato no bot e salvar o texto transcrito em um campo personalizado?

## Resposta

Não com os blocos tradicionais do **Bot**. O bot não tem um bloco dedicado para transcrever áudio e gravar o texto em campo personalizado, nem uma variável de transcrição de áudio.

Veja como cada bloco do bot se comporta quando o contato envia um áudio:

- **Bloco Entrada de dados:** não tem a opção **Transcrever áudio**. Ele recebe apenas a **URL do arquivo de áudio** — se **Validar resposta** estiver desligado, grava a URL do áudio no campo escolhido; se estiver ligado, rejeita a resposta como inválida.
- **Bloco Menu:** é o único bloco tradicional que possui o interruptor **Transcrever áudio** (até **1 MB**, debitando do saldo da carteira do workspace). A transcrição aparece na conversa e serve **apenas para identificar a opção ou palavra-chave do Menu** — o texto não é salvo em campo personalizado nem fica disponível em variáveis do bot.
- **Bloco Definir campo:** grava apenas valores fixos (não aceita transcrição).

**Alternativa:** use um **Agente de IA** (conectado ao canal ou chamado pelo bloco **Agente de IA** dentro do bot). O agente de IA transcreve automaticamente áudios recentes da conversa para entender o que o contato disse e pode preencher campos personalizados usando ferramentas do agente. Veja [Blocos do bot](/docs/bot/blocos-do-bot) e [Ferramentas do agente de IA](/docs/agente-de-ia/ferramentas).

## Variações

- como gravar o texto de um áudio do whatsapp em um campo personalizado no bot
- o bloco entrada de dados do bot transcreve áudio
- por que o campo personalizado salvou um link em vez do texto do áudio no bot
- onde existe a opção transcrever áudio no bot da kinbox

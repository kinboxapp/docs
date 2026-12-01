---
title: Como separar leads por anúncio no bot e pegar o source ID?
description: Como rotear contatos que chegam por anúncio de clique para WhatsApp usando source_id no bloco Decisão do bot e gravar o criativo em um campo personalizado.
keywords: [source id, source_id, separar leads por anúncio, rotear por anúncio, tag por anúncio, criativo no bot, utm no bot, gclid no bot, click to whatsapp, ctwa]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-03
  - web:src/components-old/forms/ConditionsInput/index.tsx
  - web:src/pages/settings/bot/drawers/EditNodeDecisionDrawer.tsx
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/conditionProcessor.js
codigo:
  - web:src/pages/settings/bot/**
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/chat/chatBotHandler.js
verificado_em: 2026-12-01
---

## Pergunta

Como separar leads por anúncio no bot e pegar o source ID?

## Resposta

Pegue o `source_id` de cada anúncio no Gerenciador de Anúncios da Meta e use o bloco **Decisão** no início do bot que atende o canal de WhatsApp, com uma saída por anúncio.

Isso funciona apenas quando uma **sessão nova** nasce de um clique em anúncio que abre conversa no WhatsApp (Meta) — vale tanto no WhatsApp oficial quanto no WhatsApp por QR Code. Os campos `source_id`, `utm_source`, `utm_medium`, `utm_campaign` e `gclid` estão disponíveis apenas na **Decisão** do bot (ficam desabilitados em **Automações**).

**Como montar na Decisão:**

1. Adicione o bloco **Decisão** logo no início do bot (apenas um bot automático inicia por sessão).
2. Ligue o interruptor **Cada condição do tipo qualquer deve virar uma opção**.
3. Na lista "E quando **qualquer** das condições são verdadeiras", adicione uma condição com `source_id` para cada anúncio (**É igual a** compara texto exato, sem espaço sobrando ao colar; **Contém** ignora maiúsculas de minúsculas).
4. Ligue cada saída ao fluxo daquele anúncio (por exemplo, um bloco **Adicionar tag** para etiquetar ou um bloco **Definir campo** com valor fixo para gravar o criativo em um campo personalizado, pois não existe variável `{{source_id}}` nas mensagens ou campos do bot).
5. Ligue a saída **Nenhum** ao fluxo comum do bot.

**Observações importantes:**

- O **Simular bot** não reproduz origem de anúncio nem UTMs: na simulação a **Decisão** cai sempre em **Nenhum** (ou **Não**). Teste com um anúncio real.
- A condição **Ads** (disponível no bot e em automações) diferencia apenas **Google** × **Meta**, sem separar anúncios individuais.
- Em cenários, a origem do anúncio fica em `crmData.referrals[]` na variável **$json** do contato e em `referral` na variável da conversa.

Veja os detalhes em [Blocos do bot](/docs/bot/blocos-do-bot) e na referência "Rotear leads por anúncio, campanha ou palavra-chave no bot".

## Variações

- como rotear conversas por anúncio do facebook no bot
- onde coloco o source_id na decisão do bot
- colocar tag diferente para cada criativo no whatsapp
- salvar qual anúncio trouxe o cliente num campo personalizado
- usar utm ou gclid no fluxo do bot
- testar source_id no simulador do bot

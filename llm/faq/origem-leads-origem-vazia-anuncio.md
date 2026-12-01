---
title: Por que a origem do lead de anúncio da Meta ou do Google veio vazia?
description: A Kinbox só guarda a origem que chega na primeira mensagem do clique; sem dados do anúncio a origem fica vazia e não é recuperada depois; Lead Ads não tem integração nativa.
keywords: [origem do lead vazia, lead sem origem, anúncio não identificado, ctwa_clid, source_id, fbclid, origem do anúncio meta, lead ads, formulário instantâneo meta, gclid, campanha do lead]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-10-09
  - web:src/lib/referralChannel.ts
  - web:src/components-old/chat/side/SessionInfoPlugin/CampaignBox.tsx
  - web:src/pages/crm/contacts/people/ContactProfile/ContactDetails.tsx
  - api-v0:server/modules/chat/auxiliary/parser.js
  - api-v0:server/controllers/WbaCloudController.js
  - api:src/modules/deals/deal-attribution.helper.ts
codigo:
  - web:src/lib/referralChannel.ts
  - web:src/components-old/chat/side/SessionInfoPlugin/**
  - web:src/pages/crm/contacts/people/ContactProfile/**
  - api-v0:server/modules/chat/auxiliary/parser.js
  - api:src/modules/deals/deal-attribution.helper.ts
verificado_em: 2026-12-01
---

## Pergunta

Por que o contato que veio de um anúncio da Meta ou do Google chegou sem origem (campanha ou anúncio) na Kinbox, e como rastrear?

## Resposta

A Kinbox só mostra a origem que a Meta (ou o link com parâmetros) entrega na mensagem que abre a conversa; se esses dados não chegarem nesse momento, a origem fica vazia e a Kinbox não consegue recuperá-la depois.

- **O que é guardado e onde aparece:** quando o contato inicia conversa por anúncio de clique para o WhatsApp (tanto no WhatsApp oficial quanto no WhatsApp por QR Code), a Kinbox grava na sessão os dados recebidos da Meta (`ctwa_clid`, `source_id`, título, URL etc.) e acumula as origens no perfil do contato. No painel **Detalhes** da conversa aparecem o selo (**Meta Ads**, **Google Ads** ou **Campanha**) e os campos **Título**, **Corpo**, **Origem** e **Mídia**, além do painel de anúncios do perfil do contato. O `ctwa_clid` fica gravado na sessão, mas não aparece na tela; o `fbclid` só é guardado quando vem na URL de origem do clique (`source_url`).
- **Causas mais comuns de origem vazia:**
  - A Meta não enviou os dados do anúncio na primeira mensagem — segundo a Meta, apenas alguns objetivos de campanha repassam esses dados (vendas, engajamento e cadastro).
  - O contato iniciou a conversa sem clicar diretamente no anúncio.
  - O link usado pelo contato não tinha parâmetros de rastreio.
- **Anúncio de formulário (Lead Ads):** a Kinbox não tem integração nativa com formulários instantâneos (Lead Ads) da Meta. Como contorno, você pode enviar os contatos do formulário para uma planilha do Google e integrá-los por um cenário na Kinbox.
- **Google Ads:** links com `gclid`, `gbraid` ou `wbraid` (via Redirecionador de WhatsApp ou widget) registram a origem **Google Ads**, e as conversas com esses identificadores aparecem na aba **Atribuição no Kinbox** do relatório de Google Ads. O rastreio direto de `gclid` vindo de anúncio no WhatsApp está em desenvolvimento.
- **Como rastrear melhor:** use o [Redirecionador de WhatsApp](/docs/desenvolvedor/redirecionador-via-whatsapp) com parâmetros UTM ou o [Widget](/docs/canais/widget) no site (a API de contatos também aceita `gclid` e `fbclid` na origem de campanha, aplicados à próxima sessão do contato por até 7 dias). Veja também [Tracking](/docs/marketing/tracking), [Visão geral de marketing](/docs/marketing/visao-geral), [Conectar o Meta Ads](/docs/marketing/meta-ads) e [Conectar o Google Ads](/docs/marketing/google-ads).

## Variações

- lead do facebook ads sem campanha
- como ver de qual anúncio o contato veio
- origem aparece em branco para anúncio do instagram
- como capturar leads do formulário do facebook
- posso recuperar a origem do anúncio depois
- gclid do google ads não aparece na conversa

---
title: Como acionar um bot para quem veio de uma campanha ou formulário?
description: Diferença entre a condição Campanha da Kinbox e anúncios ou formulários da Meta, como usar tags como condição e quais origens disparam Ao adicionar tag.
keywords: [bot para campanha, campanha meta no bot, formulário facebook bot, lead ads bot, condição campanha, acionar bot por tag, campanha de disparo bot]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-48
  - web:src/components-old/forms/ConditionsInput/index.tsx
  - api-v0:server/modules/conditionProcessor.js
  - api-v0:server/controllers/AutomationEventsController.js
codigo:
  - web:src/pages/settings/bot/**
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/chat/chatBotHandler.js
verificado_em: 2026-12-01
---

## Pergunta

Como acionar um bot para quem veio de uma campanha ou formulário?

## Resposta

Depende da origem do contato: para campanhas de disparo feitas na própria Kinbox, use a condição **Campanha** na **Decisão** do bot ou em **Automações**; para formulários de anúncio da Meta (Lead Ads), não existe gatilho nativo para abrir conversa ou iniciar bot.

**Entenda cada caso:**

- **Campanhas de disparo da Kinbox:** a condição **Campanha** (operadores **É igual a**, **Não é igual a**, **É vazio**, **Não é vazio**) lista as campanhas criadas no módulo **Campanhas** da Kinbox — não as campanhas de anúncio da Meta. A conversa só fica ligada à campanha quando o contato responde dentro da janela de acompanhamento após o disparo; fora dela, o campo **Campanha** fica vazio.
- **Formulário de anúncio da Meta (Lead Ads):** não há gatilho nativo para abrir conversa ou iniciar bot quando alguém preenche o formulário. Para anúncios da Meta com início de bot, o recurso disponível é o anúncio de clique para WhatsApp (onde você separa os contatos usando `source_id` na **Decisão** do bot). Para receber dados de formulários externos, use um cenário com **Webhook recebido** acionado por uma ferramenta externa.
- **Usar tags como condição:** se a conversa recebe uma tag, você pode usar a condição **Tags** (no grupo **Conversa/Sessão**) na **Decisão** do bot ou em **Automações** (em gatilhos que avaliam tags, como **Nova conversa ou sessão**). No bot, o campo **Tag** (no singular, em **Contexto**) não aparece. Lembre que tag aplicada por bot, automação ou cenário não dispara o gatilho **Ao adicionar tag** — esse gatilho só dispara quando a tag é adicionada por um membro, pela API pública ou pelo copiloto.

Veja [Campanhas: visão geral](/docs/campanhas/visao-geral).

## Variações

- condição campanha no bot não mostra minha campanha do facebook
- iniciar bot automaticamente quando cliente preenche formulário da meta
- como disparar bot para quem respondeu uma campanha de disparo
- lead ads pode acionar o bot do whatsapp
- usar tag para iniciar bot em conversa de campanha
- diferença entre condição campanha e anúncio da meta

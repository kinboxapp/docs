---
title: A Kinbox tem integração com a Yampi?
description: Não existe integração nativa com a Yampi, mas dá para integrar usando um cenário com o gatilho Webhook recebido para enviar mensagens ao contato (como carrinho abandonado), com ajuda do suporte.
keywords: [yampi, integrar yampi, integração yampi, carrinho abandonado yampi, webhook yampi, loja yampi kinbox, enviar mensagem carrinho abandonado]
publico: llm
tipo: faq
fontes:
  - lacuna politica-comercial-28
  - web:src/pages/settings/workflows/workflow.defs.tsx
codigo:
  - web:src/pages/settings/workflows/**
verificado_em: 2026-12-02
---

## Pergunta

A Kinbox tem integração com a Yampi?

## Resposta

Não existe integração nativa com a Yampi na Kinbox.

Você pode montar uma integração própria usando **Cenários**: crie um cenário com o gatilho **Webhook recebido** para receber o webhook da Yampi (por exemplo, de carrinho abandonado) e enviar a mensagem ao contato. O suporte da Kinbox ajuda você a montar essa integração.

Veja o passo a passo para receber webhooks em um cenário em [Receber dados de um formulário ou outro sistema por webhook](/docs/cenarios/integrar-via-webhook-com-cenarios).

## Variações

- consigo integrar minha loja yampi com a kinbox
- a kinbox tem app pronto para a yampi
- como mandar mensagem de carrinho abandonado da yampi pelo whatsapp na kinbox
- dá para receber webhook da yampi nos cenários da kinbox
- o suporte ajuda a integrar a yampi com a kinbox

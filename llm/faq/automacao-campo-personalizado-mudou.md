---
title: Dá para disparar uma automação quando um campo personalizado muda?
description: Não existe gatilho para alteração de campo personalizado do contato ou da sessão em Automações nem em Cenários, mas há contornos com condições, tags, bot ou webhook.
keywords: [gatilho campo personalizado alterado, automação quando campo personalizado muda, disparar automação por campo personalizado, cenário campo personalizado atualizado, webhook saída campo alterado, negócio da conversa atualizado, condição campo personalizado automação, ao adicionar tag automação, disparar na data de campo personalizado]
publico: llm
tipo: faq
fontes:
  - lacuna 6b33cb6e7e31c8609e6f50ff
  - api-v0:server/modules/EventsEnum.js
  - web:src/pages/settings/workflows/actions/workflow.triggers.defs.ts
  - web:src/components-old/forms/ConditionsInput/index.tsx
codigo:
  - api-v0:server/modules/EventsEnum.js
  - web:src/pages/settings/workflows/actions/workflow.triggers.defs.ts
  - web:src/components-old/forms/ConditionsInput/index.tsx
verificado_em: 2026-12-31
---

## Pergunta

Dá para disparar uma automação quando um campo personalizado muda?

## Resposta

Não. Não existe gatilho para alteração de campo personalizado do contato nem da sessão nas **Automações** ([Gatilhos e ações de automações](/docs/automacao/gatilhos-e-acoes)) nem nos cinco gatilhos de **Cenários** (**Webhook recebido**, **Mensagem de campanha enviada**, **Nova Sessão**, **Conversa resolvida** e **Agendamento cíclico**, veja [Gatilhos e ações de cenários](/docs/cenarios/gatilhos-e-acoes)).

A Kinbox também não tem gatilho que dispare na data gravada em um campo personalizado nem webhook de saída por evento. O gatilho **Negócio da conversa atualizado** dispara quando uma negociação ligada à conversa é atualizada, mas não cobre campos do contato nem da sessão.

**Contornos possíveis:**

- **Campo como condição:** use um gatilho existente — por exemplo **Mensagem recebida do cliente**, **Ao resolver uma conversa** ou **Ao adicionar tag** — e coloque o campo personalizado nas condições. A automação roda no próximo evento, não no momento da mudança.
- **Tag como sinal:** quem altera o campo também adiciona uma tag (um membro na tela ou pela API pública) e a automação usa **Ao adicionar tag**. Tag aplicada por bot, cenário ou outra automação não dispara esse gatilho.
- **Campo gravado por bot:** siga com a ação no próprio fluxo do bot, logo após o bloco que grava o campo.
- **Campo gravado por sistema externo via API:** faça o sistema acionar o gatilho **Webhook recebido** de um cenário logo depois ([Integrar via webhook com cenários](/docs/cenarios/integrar-via-webhook-com-cenarios)).

## Variações

- existe gatilho de campo personalizado atualizado nas automações da kinbox
- consigo disparar um cenário quando um campo do contato ou da sessão muda
- a kinbox envia webhook de saída quando altero um campo personalizado
- negócio da conversa atualizado funciona para campo personalizado do contato
- como rodar uma automação com base no valor de um campo personalizado
- adicionar tag pelo bot dispara o gatilho ao adicionar tag
- dá para disparar automação na data salva em um campo personalizado

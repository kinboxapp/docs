---
title: A automação tem gatilho de membro offline, de ganho ou remove tag?
description: Por que automações não têm gatilho de membro offline, gatilho de ganho ou classificação nem ação de remover tag, quais origens disparam atribuição e tag e quais contornos usar.
keywords: [gatilho membro offline, automação membro offline, gatilho ganho, automação negócio ganho, gatilho classificação, remover tag automação, retirar tag automação, tag integração não dispara]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-27
  - web:src/pages/settings/automations/EditAutomations.tsx
  - web:src/components-old/forms/ActionsInput/index.tsx
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/controllers/LabelController.js
  - api-v0:server/services/AssignmentService.js
codigo:
  - web:src/pages/settings/automations/**
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/controllers/ConditionProcessorController.js
  - api-v0:server/modules/conditionProcessor.js
verificado_em: 2026-12-01
---

## Pergunta

A automação tem gatilho de membro offline, de ganho ou remove tag?

## Resposta

Não — as automações da Kinbox não possuem gatilho de membro offline, não possuem gatilho de negócio "Ganho" nem de classificação e não têm ação para remover tag.

**O que não existe e o contorno disponível:**

- **Membro offline:** na seção de membro, existe apenas o gatilho **Ao membro ficar online**; não há gatilho quando um membro fica offline.
- **Negócio "Ganho" ou classificação:** não há gatilho de classificação nem de status "Ganho". O gatilho **Negócio da conversa atualizado** dispara a cada atualização da negociação e aceita condições apenas dos grupos **Contato**, **Contexto** e **Conversa/Sessão**, sem filtrar por status Ganho ou por etapa. Como contorno, crie uma etapa **Ganho** no funil ou use uma tag como gatilho (aplicada por um membro ou pela API pública para disparar **Ao adicionar tag**).
- **Remover tag:** existe apenas a ação **Adicionar tag** nas automações, portanto não é possível remover uma tag por automação (por exemplo, ao primeiro envio de um membro). Para remover tags automaticamente em um fluxo, use o bloco **Adicionar tag** do bot, que possui o campo **Remover tags**.

**Quando Ao atribuir membro e Ao adicionar tag disparam:**

- **Ao atribuir membro** dispara quando um membro atribui ou transfere pela conversa e quando uma regra de atribuição automática grava um membro. Não dispara na primeira resposta que torna o membro responsável por uma conversa sem dono, nem pelo bloco **Atendimento** do bot com **Membro** ou **Grupo** fixo, nem por atribuição feita pela integração com o HubSpot.
- **Ao adicionar tag** dispara quando a tag é adicionada por um membro na tela, pela API pública (com token) ou pelo copiloto. Não dispara quando a tag vem de um bot, de outra automação, de um cenário ou da integração com o HubSpot.

Veja [Automações: visão geral](/docs/automacao/visao-geral).

## Variações

- disparar automação quando o atendente ficar offline ou indisponível
- criar automação quando uma negociação for marcada como ganha
- como remover uma tag automaticamente com automação
- retirar tag quando o atendente responder o cliente
- existe gatilho de classificação nas automações
- por que tag aplicada pelo hubspot ou bot não dispara automação

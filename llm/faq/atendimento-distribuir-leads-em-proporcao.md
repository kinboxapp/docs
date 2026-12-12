---
title: Como distribuir conversas em proporção (60/40, 2 para 1, 33% cada)?
description: A Kinbox não tem distribuição por peso ou porcentagem; o rodízio entre membros é de um para um e o bloco Split do bot divide de forma aleatória ou por limite de passagens.
keywords: [distribuir em proporção, distribuição ponderada, dividir leads 60 e 40, distribuição por porcentagem, rodízio com pesos, dividir conversas entre equipes, distribuir igualmente entre três atendentes, split do bot, split por limite, limite de passagens]
publico: llm
tipo: faq
fontes:
  - KIN-8095
  - kinboxapp/kinbox-api-v0#221
  - kinboxapp/kinbox-web#1087
  - lacuna suporte-07-15
  - web:src/pages/settings/bot/drawers/EditNodeSplitDrawer.tsx
  - web:src/pages/settings/assignmentRules/EditAssignmentRule.tsx
  - web:src/pages/settings/roles/permissionSections.tsx
  - api-v0:server/modules/chat/botFlowV2.js
codigo:
  - web:src/pages/settings/bot/**
  - web:src/pages/settings/assignmentRules/**
  - api-v0:server/modules/chat/botFlowV2.js
verificado_em: 2026-12-12
---

## Pergunta

Como distribuir conversas em proporção (como 60/40, 2 para 1 ou 33% para cada pessoa)?

## Resposta

Não existe distribuição por peso ou porcentagem na Kinbox.

As opções disponíveis para dividir conversas são:

- **Rodízio entre membros (1 para 1):** nas regras de **Atribuição automática**, como **Atribuir ciclicamente para um membro** e variações, cada membro disponível recebe uma conversa por vez, sem peso. Para dividir em partes iguais entre três pessoas (33% para cada uma), o rodízio de um para um com os três membros já faz essa divisão (veja [Estratégias de atribuição automática](/docs/atendimento/estrategias-de-atribuicao)).
- **Rodízio entre grupos:** existem as opções **Atribuir ciclicamente para um grupo** (segue a ordem da lista de grupos) e **Distribuição cíclica entre grupos com transbordo** (escolhe o grupo que recebeu menos conversas da regra nas últimas 24 horas), também sem porcentagem.
- **Bloco Split no bot:** oferece dois modos em **Tipo de divisão** (veja [Blocos do bot](/docs/bot/blocos-do-bot)): **Aleatória** (padrão), que usa o campo **Quantidade de caminhos** (a partir de 2) e sorteia uma das saídas ligadas com a mesma chance (divisão aproximada, não em rodízio); e **Por limite**, que envia as primeiras passagens do período (até o número definido em **Limite de passagens pela 1ª saída**) pela 1ª saída e as demais pela 2ª, reiniciando a contagem a cada **1 dia**, **5 dias**, **1 semana** (7 dias corridos), **1 mês (30 dias)** ou um número **Personalizado** de 1 a 365 dias. Nenhum dos dois modos define porcentagem por caminho.

Se você divide as conversas entre duas equipes que não podem ver as conversas uma da outra, coloque cada equipe em um grupo separado e configure o papel (na tela, **Permissão**) com **Acesso as Conversas** em **Por Grupo** (ou **Por Grupo Limitado**, conforme a necessidade — veja [Referência de permissões](/docs/administracao/referencia-de-permissoes)).

## Variações

- dá para dividir leads 60% para uma equipe e 40% para outra
- como configurar rodízio com pesos ou proporção 2 para 1 entre vendedores
- existe distribuição ponderada ou por porcentagem na kinbox
- como distribuir conversas igualmente entre três atendentes (33% cada)
- o bloco split do bot permite definir porcentagem por caminho
- como dividir atendimentos entre dois grupos sem que um veja as conversas do outro

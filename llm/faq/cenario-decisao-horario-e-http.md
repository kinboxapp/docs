---
title: A decisão do cenário tem horário ou lê a resposta da requisição HTTP?
description: Por que a Decisão do cenário não tem condição de horário nem lê a resposta da Requisição HTTP, quais operadores ela aceita e como contornar a regra de horário usando um bot.
keywords: [decisão cenário horário, horário comercial cenário, resposta requisição http cenário, json requisição http vazio, operadores decisão cenário, variável agora cenário]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-44
  - web:src/pages/settings/workflows/entities/utils/decision/Decision.action.tsx
  - web:src/pages/settings/workflows/entities/utils/utils.workflow.def.tsx
  - api:src/modules/workflows/workflow.helper.ts
  - api:src/modules/workflows/workflow.variables.ts
codigo:
  - web:src/pages/settings/workflows/**
  - api:workflows/**
verificado_em: 2026-12-01
---

## Pergunta

A decisão do cenário tem horário ou lê a resposta da requisição HTTP?

## Resposta

Não — a **Decisão** do cenário não possui condição de horário comercial, e a resposta da **Requisição HTTP** não fica disponível nos campos dos passos seguintes (incluindo na **Decisão**).

**Sobre horário nos cenários:**

- A **Decisão** do cenário tem os campos **Campo**, **Operador** e **Valor** com 10 operadores (**é igual a**, **não é igual a**, **é maior que**, **é menor que**, **contém**, **não contém**, **é vazio**, **não é vazio**, **começa com**, **não começa com**). Ela compara os valores como texto (inclusive **é maior que** e **é menor que**), não combina condições com E/OU e não tem operador de horário ou data.
- As variáveis de data do sistema são **Agora** (data e hora em UTC) e **Timestamp**. O único passo que usa horário comercial cadastrado é **Esperar um tempo** → **Considerar horários**, que adia a execução sem criar desvio de caminho.
- **Contorno para desviar por horário:** use o passo **Executar bot** no cenário e faça a **Decisão** com **Horário** (**está dentro de** / **está fora de**) dentro do bot, que sempre usa o fuso horário do workspace.

**Sobre a resposta da Requisição HTTP:**

- Embora a variável **$json** ("Contexto da requisição HTTP") apareça no seletor `{...}`, a resposta da **Requisição HTTP** não fica disponível nos campos dos passos seguintes e sai vazia — inclusive na **Decisão**.
- A resposta da **Requisição HTTP** só é utilizada em passos que percorrem a lista retornada, como **Loop sobre itens da lista**.

**Saídas da Decisão:**

- O passo **Decisão** tem as saídas **Sim** e **Não**. Se **Não** não estiver ligada a outro passo, a execução termina como concluída sem erro.

Veja [Gatilhos e ações dos cenários](/docs/cenarios/gatilhos-e-acoes).

## Variações

- colocar condição de horário comercial na decisão do cenário
- usar a resposta de uma requisição http na decisão do cenário
- variável json da requisição http sempre vem vazia no cenário
- como desviar o fluxo do cenário fora do expediente
- decisão do cenário compara números ou texto
- decisão do cenário permite combinar várias condições com E ou OU

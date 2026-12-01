---
title: Onde acompanho o gasto do agente de IA? Dá para ver o consumo de tokens por conversa?
description: Onde ver os débitos do agente de IA no relatório Saldo, o que o painel Detalhe mostra, como estimar o gasto por sessão e o impacto de imagens enviadas pelo contato.
keywords: [acompanhar gasto agente de ia, relatório de saldo agente de ia, consumo de tokens por conversa, ver tokens gastos kinbox, id da sessão saldo, custo por uso agente, imagens gastam saldo ia]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-06-32
  - web:src/pages/reports/WalletUsage/ViewWalletTransaction.tsx
  - web:src/pages/reports/WalletUsage/WalletUsageServiceDrawer.tsx
  - api:src/modules/agents/agent.runner.ts
codigo:
  - web:src/pages/reports/WalletUsage/**
  - api:src/modules/agents/agent.runner.ts
verificado_em: 2026-12-01
---

## Pergunta

Onde acompanho o gasto do agente de IA? Dá para ver o consumo de tokens por conversa?

## Resposta

Você acompanha o gasto em **Relatórios** → **Saldo**, na categoria **Agente de IA**, abrindo o painel **Detalhe** de cada registro; a Kinbox não mostra a quantidade de tokens nem o consumo agrupado por conversa.

- **O que o painel Detalhe mostra:** cada lançamento da categoria **Agente de IA** (respostas do agente e processamento do conhecimento) exibe **Descrição** (nas respostas, `"Uso do agente de IA no bot"`), **Data**, **Valor consumido (R$)**, **ID da transação**, **Membro**, **ID do Contato** e **ID da Sessão** quando o débito traz esses dados (débitos do agente incluem contato e sessão). A tela não exibe quantidade de tokens nem o modelo usado.
- **Como estimar o gasto de uma conversa:** abra o **Detalhe** dos registros para conferir o **ID da Sessão** e somar os valores daquela sessão. No **Relatório de saldo**, o cartão **Custo por uso** do serviço também mostra a média por uso.
- **Imagens enviadas pelo contato:** imagens recebidas na conversa são enviadas ao modelo e pesam no consumo de saldo. A Kinbox não tem opção no agente para desligar esse envio.

Veja mais em [Relatório de saldo](/docs/relatorios/saldo) e [Saldo da carteira e créditos: o que consome](/docs/conceitos/saldo-e-creditos).

## Variações

- onde vejo quanto o agente de ia está consumindo da carteira
- consigo ver quantos tokens cada conversa gastou
- existe relatório de custo do agente de ia por atendimento
- como saber qual conversa consumiu mais saldo do agente de ia
- fotos que o cliente manda aumentam o gasto do agente de ia

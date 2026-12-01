---
title: Por que a tela de relatórios ou de Ver sessões fica branca ou lenta?
description: O que tentar quando um relatório demora para carregar, fica em branco ou quebra ao abrir a lista Ver sessões.
keywords: [relatório lento, tela branca relatório, ver sessões em branco, visão geral demora, relatórios não carregam, tela preta ver sessões, relatório trava com filtro, limpar cache relatório]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-08-29
  - web:src/pages/reports/ReportOverview/IndividualSummaries.tsx
codigo:
  - web:src/pages/reports/ReportOverview/**
verificado_em: 2026-12-01
---

## Pergunta

Por que a tela de relatórios ou de Ver sessões fica branca ou lenta?

## Resposta

Quando um relatório ou a lista **Ver sessões** fica em branco ou demora para carregar, tente estes passos nesta ordem:

1. Atualize a página limpando o cache (`Ctrl` + `F5`).
2. Teste abrir o relatório em uma aba anônima do navegador, para descartar interferência de extensões.
3. Ao abrir **Ver sessões**, teste sem filtros aplicados (use **Limpar filtros** se houver critérios ativos). A lista carrega por páginas conforme você rola ou pagina, levando os filtros juntos na busca.
4. Reduza o período selecionado no relatório.

Fatores que influenciam o carregamento:

- **Período e volume de dados:** o seletor de período não aceita datas futuras nem datas anteriores a `03/06/2022` e não tem limite máximo de duração, então intervalos muito longos carregam mais dados. A **Visão geral** também pode demorar mais quando há muitos dados para analisar.
- **Cache até a meia-noite:** relatórios de períodos que terminam antes de hoje ficam em cache até a meia-noite; períodos que incluem hoje são calculados na hora.
- **Troca rápida de filtros:** mudar critérios em **Filtrar** ou alterar o período em sequência muito rápida pode fazer a busca falhar; aguarde alguns segundos e tente novamente.

Se a tela continuar em branco mesmo com um período curto e sem filtros, fale com o suporte informando o relatório acessado, o período, o navegador usado e o horário.

Veja mais em [Como os relatórios contam sessões e tempos](/docs/relatorios/como-funcionam) e [Relatório Visão geral (tempo real)](/docs/relatorios/visao-geral).

## Variações

- a tela de relatórios ficou toda branca
- ver sessões abre em branco ou tela preta
- relatório visão geral demora muito para carregar
- os relatórios travam quando aplico filtro
- relatórios não carregam na kinbox o que fazer
- troquei os filtros do relatório rápido e parou de carregar

---
title: Por que o número do dashboard é diferente do funil ou da Produtividade?
description: O cartão do dashboard, o funil do CRM, a Produtividade e a Atribuição usam períodos, datas e unidades diferentes, e por isso os números não batem.
keywords: [dashboard não bate com funil, número diferente do funil, conversão de leads diferente, produtividade diferente do dashboard, atribuição diferente da produtividade, dashboard desatualizado, snapshot, leads do dashboard, vendas do dashboard, cartão do dashboard]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-08-02
  - web:src/pages/reports/CustomDashboard/EditDashboardCard.tsx
  - web:src/pages/reports/CustomDashboard/AddTemplateDashboard.tsx
  - web:src/models/dashboards.ts
  - web:src/pages/crm/deals/DealsActions/FilterMonthDropdown.tsx
codigo:
  - web:src/pages/reports/CustomDashboard/**
  - web:src/models/dashboards.ts
  - web:src/pages/crm/deals/DealsActions/FilterMonthDropdown.tsx
  - api:src/modules/dashboards/**
verificado_em: 2026-12-01
---

## Pergunta

Por que o número do dashboard é diferente do funil ou da Produtividade?

## Resposta

Os números de telas e cartões diferentes não batem porque cada um usa o próprio período, a própria data de referência e, muitas vezes, conta uma unidade diferente (sessões, negociações ou atribuições).

| Onde você olha | O que conta | Período e data |
| --- | --- | --- |
| Cartão **Conversão de leads** (dashboard) | **Sessões** (**Total** de sessões, **Leads**, **Viraram negócios**, **Não viraram negócios** e **Negócios ganhos**). Não tem campo de funil, então não filtra por um funil específico. O campo **O que é o lead?** define quais sessões entram (**Sessão nova de contato novo**, padrão; **Sessão nova qualquer**; ou **Conversa criada no período**). | Começa em **Essa semana** (em dashboard **Individual**; em **Compartilhado**, vale o seletor do topo) e usa a **Data da criação** da sessão. |
| Cartão **Funil de vendas** (dashboard) | **Negociações** do **Funil de vendas** obrigatório escolhido no cartão. | Começa em **Essa semana** (ou o seletor do topo em dashboard **Compartilhado**). O campo **Status** escolhe qual data o período usa: **Data da criação** (padrão), **Ganho/perdido em**, **Previsão de fechamento** ou **Última mudança de etapa**. |
| Funil no CRM (menu **Funis**) | **Negociações** daquele funil. | O padrão do seletor é **Fluxo geral** (mostra todos os negócios, sem limite de período). As opções **Fluxo do mês**, **Fluxo do mês passado**, **Fluxo de 3 meses passados**, **Fluxo de 6 meses passados** e **Fluxo de 12 meses passados** mostram os negócios em andamento ou ganhos/perdidos no período; a escolha fica salva no navegador. |
| **Produtividade** (**Relatórios** → **Produtividade**) | **Sessões**, atribuídas pelo responsável atual (ou responsável na resolução). **Sessões novas** conta sessões criadas no período; **Leads** conta sessões novas de contatos criados junto com a sessão. | Usa o período escolhido no relatório, conforme a data de cada métrica. |
| **Atribuição** (**Relatórios** → **Atribuição**) | Registros de atribuição (eventos), e não sessões — a mesma sessão pode somar várias vezes se for transferida ou reatribuída. | Usa o período escolhido no relatório. |

No cartão **Personalizado**, **Fonte dos dados** escolhe **Negócios**, **Sessões de conversa** ou **Tarefas** — cada cartão conta uma única unidade, nunca sessões e negociações juntas.

### Como conferir

- **Abra a configuração do cartão:** passe o mouse sobre o cartão e abra o menu com **Editar**. Confira **Período** (em dashboards **Compartilhados**, o campo mostra **Selecionado na dashboard** e vale o seletor de datas do topo) e **Condições**. No cartão **Conversão de leads**, confira **O que é o lead?**; no **Funil de vendas**, confira qual data está escolhida no campo **Status**.
- **Compare o período com o funil do CRM:** os modelos **Conversão de leads** e **Funil de vendas** começam com **Período** em **Essa semana**, enquanto o funil do CRM abre em **Fluxo geral**. Sem ajustar o período, você compara uma semana do cartão com o funil inteiro.
- **Atualize o snapshot do dashboard:** os cartões do dashboard mostram um **snapshot** (exceto **Tarefas**), e edições salvas com **Salvar** ou **Criar** só refletem nos números depois de gerar um novo snapshot. Clique em **Obter dados atualizados** e confirme em **Atualizar dados**. Para acessar dashboards e relatórios, seu papel precisa da permissão **Gerenciar relatórios** (o proprietário sempre vê); cartões de negociações exigem também **Gerenciar negociações**.

Veja mais em [Criar dashboards](/docs/relatorios/dashboard), [Relatório de produtividade](/docs/relatorios/produtividade), [Relatório de atribuição](/docs/relatorios/atribuicao) e [Trabalhar com negociações no funil](/docs/crm/gerenciando-funil-de-vendas).

## Variações

- os números do dashboard não batem com o funil de vendas
- por que a conversão de leads mostra um total diferente do crm
- quantidade de leads no dashboard diferente da produtividade
- por que a atribuição tem um número maior que a produtividade
- o cartão funil de vendas no dashboard mostra menos negócios que o funil
- editei o período do cartão do dashboard e o número não mudou

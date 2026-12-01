---
title: A exportação do relatório demora, trava ou dá erro. O que fazer?
description: Como a exportação dos relatórios funciona, por que períodos longos demoram e o que tentar quando aparece o erro ao exportar os dados.
keywords: [exportação travada, exportar relatório demora, exportar sessões trava, erro ao exportar os dados, planilha vazia, não baixa o arquivo, exportando porcentagem, exportar negociações, ver sessões exportar]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-08-03
  - web:src/lib/export.helper.ts
  - web:src/pages/reports/ReportOverview/IndividualSummaries.tsx
  - web:src/pages/crm/deals/DealsActions/PipelineOptionsDropdown.tsx
codigo:
  - web:src/lib/export.helper.ts
  - web:src/pages/reports/ReportOverview/IndividualSummaries.tsx
  - web:src/pages/crm/deals/DealsActions/PipelineOptionsDropdown.tsx
verificado_em: 2026-12-01
---

## Pergunta

A exportação do relatório demora, trava ou dá erro. O que fazer?

## Resposta

A exportação dos relatórios é montada na tela do navegador em páginas de **400** registros, com uma pausa de **1 segundo** entre uma página e a próxima — por isso, períodos longos ou filtros com muitos registros demoram mais, enquanto o aviso **Exportando... N%** mostra o andamento.

Para exportar em **CSV (.csv)** ou **Excel (.xlsx)** nos relatórios, seu papel precisa da permissão **Gerenciar relatórios** e não pode ter a restrição **Não pode exportar relatórios** (o proprietário sempre pode).

O que tentar quando a exportação demorar ou travar:

- **Mantenha a página aberta até terminar:** como o arquivo é montado no navegador, aguarde o progresso em **Exportando... N%** avançar sem sair nem recarregar a página.
- **Exporte um período menor ou aplique filtros:** o período e os filtros definem quantos registros entram na exportação. Dividir períodos longos em intervalos menores reduz a quantidade de páginas buscadas.
- **Saiba que Colunas não acelera em Ver sessões:** o seletor **Colunas** apenas escolhe quais colunas entram na planilha (`relatorio_sessoes`), mas todas as sessões do filtro são buscadas da mesma forma.
- **Atualize com cache limpo ou troque de navegador:** recarregue a página limpando o cache (`Ctrl` + `F5`) e, se continuar travando, tente em outro navegador ou em outro dispositivo.

**Se aparecer "Ocorreu um erro ao exportar os dados":** uma das páginas falhou durante a busca; tente de novo com um período menor. Na lista **Ver sessões**, a exportação é cancelada e nenhum arquivo é baixado. Já na exportação de negociações do funil (**⋯** → **Exportar**, arquivo `relatorio_negocios` ou `relatorio_tickets` em funil operacional), mesmo depois desse erro a tela pode baixar um arquivo sem registros — não use esse arquivo e repita a exportação com um período menor ou com mais filtros.

Se o erro continuar mesmo em um período curto, fale com o suporte informando qual relatório você está exportando, o período escolhido e o horário da tentativa.

Veja todos os relatórios com exportação e as permissões em [Exportar relatórios e quem pode ver cada um](/docs/relatorios/exportar-e-permissoes).

## Variações

- a exportação do relatório travou na porcentagem
- demora muito para exportar a lista ver sessões
- apareceu ocorreu um erro ao exportar os dados no relatório
- exportei as negociações do funil e a planilha veio vazia
- exportar relatório em excel não baixa o arquivo
- esconder colunas em ver sessões deixa a exportação mais rápida?

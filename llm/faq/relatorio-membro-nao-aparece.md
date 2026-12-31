---
title: Por que um membro não aparece no relatório?
description: As causas mais comuns são convite ainda pendente, membro excluído ou inativo, filtros ativos, restrição no papel de quem consulta ou negociação atribuída a outro responsável.
keywords: [membro não aparece no relatório, atendente sumiu do relatório, relatório por membro faltando pessoa, convidado não aparece relatório, excluído id relatório produtividade, restringir relatórios ao membro, vendas recebidas relatório membro, administrador não aparece relatório vendas, responsável negociação dashboard negócios, reenviar convite membro]
publico: llm
tipo: faq
fontes:
  - lacuna 6b3403867e31c8609e6f7e88
  - web:src/pages/reports/useReports.tsx
  - web:src/pages/reports/Productivity/productivity.worker.ts
  - web:src/pages/reports/ReportOverview/overview.worker.ts
  - web:src/pages/settings/members/index.tsx
  - web:src/models/dashboards.ts
codigo:
  - web:src/pages/reports/useReports.tsx
  - web:src/pages/reports/Productivity/productivity.worker.ts
  - web:src/pages/reports/ReportOverview/overview.worker.ts
  - web:src/pages/settings/members/index.tsx
  - web:src/models/dashboards.ts
verificado_em: 2026-12-31
---

## Pergunta

Por que um membro não aparece no relatório?

## Resposta

Um membro pode não aparecer nos relatórios por cinco causas principais: convite ainda pendente, exclusão ou inatividade, filtros aplicados, restrição no papel de quem consulta ou responsabilidade diferente nas negociações.

- **Convite pendente:** nos relatórios agrupados **Por Membro**, entram com o próprio nome apenas membros ativos do workspace (na tela, **ambiente**) que já aceitaram o convite. Quem aparece como **Convidado** em **Configurações** → **Ambiente** → **Membros** não é listado pelo nome, mesmo com o papel **Administrador**. Peça para a pessoa concluir o cadastro pelo e-mail do convite ou use **Reenviar convite** no menu do membro ([Gerenciar membros](/docs/configuracoes-no-workspace/gerenciar-membros)).
- **Membro inativo ou excluído:** em **Produtividade** e **Visão geral**, as sessões dele aparecem em uma linha "Excluído #ID".
- **Filtros aplicados:** verifique e limpe filtros de membro, grupo, canal ou período ativos no relatório ou no cartão ([Como funcionam os relatórios](/docs/relatorios/como-funcionam)).
- **Permissão de quem vê:** se o seu papel tiver **Restringir relatórios ao membro** ou **Restringir relatórios aos grupos do membro**, você só vê os seus dados ou os dos seus grupos ([Exportar e permissões de relatórios](/docs/relatorios/exportar-e-permissoes)).
- **Vendas e negociações:** não existe relatório chamado "vendas recebidas". As vendas são negociações ganhas, vistas nos cartões de **Negócios** em **Dashboards** ([Dashboards](/docs/relatorios/dashboard)) e em **Metas** ([Como as metas são calculadas](/docs/metas/como-as-metas-sao-calculadas)). Agrupado por **Membro**, o valor vai para o responsável da negociação, não para quem a criou ou atendeu — confira o responsável e se a negociação está ganha no período.

## Variações

- por que um administrador não aparece no relatório por membro
- membro convidado aparece nos relatórios da kinbox
- o que significa a linha excluído com id no relatório de produtividade
- não consigo ver outros membros nos relatórios por causa de permissão
- onde vejo vendas recebidas por membro nos relatórios da kinbox
- por que o valor de uma negociação ganha foi para outro membro no dashboard
- atendente que atendeu a semana toda não aparece no relatório de produtividade

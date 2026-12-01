---
title: Como funcionam os relatórios por tag e como listar contatos por tag sem período?
description: Os relatórios por tag usam a data de criação ou resolução da sessão e não têm histórico de alteração de tags; para listar ou exportar contatos pela tag atual sem período, use um filtro de conversa em Contatos.
keywords: [relatório por etiqueta período, histórico de alteração de tag, quando a tag foi adicionada, listar contatos por tag sem período, filtrar contatos por etiqueta atual, exportar contatos por tag]
publico: llm
tipo: faq
fontes:
  - lacuna 6b09964d7b8f44290f875d5f
  - lacuna 6b0996457b8f44290f875d57
  - api:src/modules/reports/session-summary/session-summary.service.ts
  - api:src/modules/reports/session-summary/session-summary.helper.ts
  - api:src/modules/reports/session-summary/session-summary.schema.ts
  - api:src/modules/contacts/contact-list.helper.ts
  - web:src/pages/reports/Productivity/index.tsx
  - web:src/pages/reports/ReportOverview/index.tsx
  - web:src/components-old/inbox/EditSegmentDrawer.tsx
  - web:src/pages/crm/contacts/people/PeopleList.tsx
  - web:src/pages/crm/contacts/people/list/PeopleFilters.tsx
codigo:
  - api:src/modules/reports/session-summary/**
  - api:src/modules/contacts/contact-list.helper.ts
  - web:src/pages/reports/Productivity/index.tsx
  - web:src/pages/reports/ReportOverview/index.tsx
  - web:src/components-old/inbox/EditSegmentDrawer.tsx
  - web:src/pages/crm/contacts/people/**
verificado_em: 2026-12-01
---

## Pergunta

Qual período os relatórios por tag medem, existe relatório com histórico de adição e remoção de tags, e como listar contatos pela tag atual sem filtro de período?

## Resposta

Os relatórios por tag medem a **criação ou resolução da sessão** — não a data em que a tag foi aplicada — e não existe relatório com histórico de quando tags foram adicionadas ou removidas. Para listar ou exportar contatos pela tag atual sem filtro de período, crie um filtro de conversa com a tag e aplique-o na tela **Contatos**.

### Como os relatórios contam por tag

- **Produtividade (agrupado por Tag):** considera sessões criadas ou resolvidas dentro do período selecionado (**Sessões novas** e **Leads** pela data de criação da sessão; **Resolvidas** e **TMA** pela data de resolução), usando as tags **atuais** de cada sessão. Veja [Relatório de produtividade](/docs/relatorios/produtividade).
- **Visão geral (agrupado por Tag):** não usa período, mas mostra apenas sessões **abertas** no momento. Veja [Relatório Visão geral (tempo real)](/docs/relatorios/visao-geral).
- **Histórico de alteração de tag:** não existe relatório de atividades de adição e remoção de tags. O relatório guarda apenas as tags atuais da sessão; quando uma tag é removida, ela sai do registro da sessão. A única forma de ver quando uma tag foi colocada ou tirada é abrir a conversa individual e olhar as mensagens de sistema **Tag adicionada** e **Tag removida**.

### Como listar e exportar contatos pela tag atual sem período

1. Em **Caixa de entrada** → **Filtros** → **Adicionar filtro** (ou **Configurações** → **Filtros de conversas**), adicione a condição **Tags** (com **Deve conter todas as tags** opcional) ou **Tags ausentes**.
2. Em **Estados**, escolha **Aberto** ou **Resolvido** e salve o filtro. Um único filtro não traz conversas abertas e resolvidas juntas (se nenhum estado ficar marcado, o filtro traz apenas abertas); se precisar dos dois estados, crie um filtro para cada.
3. Vá em **Contatos**, clique em **Filtros**, selecione o filtro criado em **Filtro de conversa**, deixe **Criado entre** e **Sessão criada entre** em branco e clique em **Aplicar**.
4. Para exportar a lista, clique em **Mais opções** → **Exportar (CSV)** ou **Exportar (XLSX)** e escolha **Contatos** ou **Por conversa**.

Esse filtro avalia as tags da **última sessão** de cada conversa do contato. Se o contato abriu uma nova sessão depois e **Preservar tags ao resolver uma conversa** estava desligado, a tag da sessão anterior não entra nessa lista. Veja também [Criar filtros de conversa](/docs/conversas/criar-filtros-de-conversa) e [Como os relatórios contam sessões e tempos](/docs/relatorios/como-funcionam).

## Variações

- o relatório de produtividade por tag usa a data em que a etiqueta foi colocada
- existe relatório de histórico de quando adicionaram ou removeram uma tag
- como ver todos os contatos que têm uma tag hoje sem escolher datas
- como exportar contatos filtrados por etiqueta atual
- relatório por etiqueta só traz sessões abertas ou também resolvidas

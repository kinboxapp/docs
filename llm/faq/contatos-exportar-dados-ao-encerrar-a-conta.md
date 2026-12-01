---
title: Como baixo meus dados antes de encerrar a conta?
description: Não há uma exportação única do workspace; exporte contatos, organizações, negociações e conversas separadamente antes de excluir o workspace.
keywords: [backup completo, exportar tudo, exportar dados antes de cancelar, lgpd exportação de dados, migrar para outra plataforma, baixar contatos negócios e conversas, encerrar a conta]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-09-28
  - web:src/pages/crm/contacts/people/PeopleList.tsx
  - web:src/pages/crm/contacts/shared/exportContacts.ts
  - web:src/pages/crm/deals/DealsActions/PipelineOptionsDropdown.tsx
  - web:src/pages/inbox/Conversations/ConversationExport/conversationExport.ts
  - web:src/pages/inbox/Conversations/ConversationSegmentActionsModal.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
codigo:
  - web:src/pages/crm/contacts/people/**
  - web:src/pages/crm/deals/DealsActions/**
  - web:src/pages/inbox/Conversations/ConversationExport/**
verificado_em: 2026-12-01
---

## Pergunta

Como baixo meus dados antes de encerrar a conta?

## Resposta

Não há uma exportação única de todo o workspace: antes de excluir o workspace, exporte contatos, organizações, negociações e conversas separadamente.

- **Contatos:** vá em **Clientes** → **Contatos** → **⋯** → **Exportar (CSV)** ou **Exportar (XLSX)** (**Contatos** ou **Por conversa**); bloqueado pela restrição **Não pode exportar contatos**. Veja [Exportar contatos](/docs/clientes/exportar-contatos).
- **Organizações:** vá em **Clientes** → **Organizações** → **⋯** para exportar em CSV ou XLSX; bloqueado pela restrição **Não pode exportar contatos**. Veja [Organizações](/docs/clientes/organizacoes).
- **Negociações:** no menu do funil, clique em **Exportar** (CSV ou XLSX); bloqueado pela restrição **Não pode exportar negociações**. Veja [Funis e negociações](/docs/crm/gerenciando-funil-de-vendas).
- **Conversas em lote:** na **Caixa de entrada**, vá em **Mais opções** → **Executar ação...** → **Exportar conversas**; gera um único arquivo CSV com até **93 dias** e **10.000 conversas** por exportação (para períodos maiores, exporte por partes); bloqueado pela restrição **Não pode exportar para CSV**. Veja [Ações em lote e exportar](/docs/conversas/acoes-em-lote-e-exportar).
- **Uma conversa:** no cabeçalho da conversa, clique em **Exportar para CSV** (até **9.999 mensagens**); bloqueado pela restrição **Não pode exportar para CSV**.

Para encerrar o ambiente depois de baixar seus dados, veja [Excluir o workspace](/docs/administracao/excluir-workspace).

## Variações

- como fazer backup completo da kinbox antes de cancelar
- quero baixar todos os meus dados antes de encerrar a conta
- como exportar contatos negócios e conversas de uma vez
- existe botão para exportar tudo do workspace
- como solicitar exportação de dados por lgpd
- quero tirar todos os meus dados para migrar de plataforma

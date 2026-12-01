---
title: Dá para exportar cada conversa em um arquivo separado ou em xlsx/txt?
description: A exportação de conversas gera um arquivo CSV; não há opção de xlsx, txt nem de dividir o lote em um arquivo por conversa.
keywords: [exportar conversa em xlsx, exportar conversa em txt, um arquivo por conversa, exportar em excel, exportação de conversas só csv, separar conversas em arquivos]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-09-39
  - web:src/pages/inbox/Conversations/ConversationExport/conversationExport.ts
  - web:src/pages/inbox/Conversations/ConversationExport/ConversationExportFields.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - web:src/lib/exporters/conversation-csv.ts
codigo:
  - web:src/pages/inbox/Conversations/ConversationExport/**
  - web:src/lib/exporters/conversation-csv.ts
verificado_em: 2026-12-01
---

## Pergunta

Dá para exportar cada conversa em um arquivo separado ou em xlsx/txt?

## Resposta

Não: a exportação de conversas gera sempre CSV.

- **Exportação em lote:** gera um único arquivo `.csv` com separador `;` (que abre no Excel), trazendo uma linha por mensagem e o ID do atendimento em todas as linhas (até 93 dias e 10.000 conversas por exportação). Não há opção de formato `.xlsx` ou `.txt` nem de dividir o lote em um arquivo por conversa.
- **Um arquivo por conversa:** abra cada conversa individualmente e clique em **Exportar para CSV** no cabeçalho (até 9.999 mensagens por conversa).
- **Onde existe `.xlsx`:** o formato `.xlsx` existe apenas nas exportações de contatos (incluindo **Por conversa**, que gera uma linha por conversa com dados do contato e da sessão, sem o texto das mensagens), organizações e negociações.

Veja [Ações em lote e exportar](/docs/conversas/acoes-em-lote-e-exportar) e [Exportar contatos](/docs/clientes/exportar-contatos).

## Variações

- consigo exportar conversas em excel xlsx
- dá para baixar o histórico das conversas em txt
- tem como exportar um arquivo separado para cada conversa
- a exportação em lote gera um arquivo por atendimento ou um só
- existe opção de escolher o formato ao exportar conversas
- como baixar cada atendimento em um arquivo individual

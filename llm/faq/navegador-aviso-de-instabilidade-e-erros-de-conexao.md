---
title: O que significa o aviso de instabilidade ou de limite de solicitações na Kinbox e o que fazer?
description: Avisos de limite de solicitações ou falha de conexão indicam excesso temporário de requisições ou problema de contato com o servidor; aguarde alguns instantes, verifique a internet e atualize a página.
keywords: [aviso de instabilidade kinbox, limite de solicitações atingido, erro de conexão sem contato com servidor, erro inesperado no servidor, desconectado do sistema de notificação, tela em branco kinbox]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-10-24
  - web:src/lib/req.jsx
  - web:src/lib/request.ts
  - web:src/components-old/header/index.tsx
codigo:
  - web:src/lib/req.jsx
  - web:src/lib/request.ts
  - web:src/components-old/header/index.tsx
verificado_em: 2026-12-01
---

## Pergunta

O que significa o aviso de instabilidade, de limite de solicitações ou de erro de conexão na Kinbox e o que fazer?

## Resposta

A mensagem de limite de solicitações aparece quando muitas requisições chegam ao mesmo tempo e o sistema interrompe temporariamente para evitar instabilidade, pedindo para aguardar alguns instantes; já os avisos de conexão indicam falha de contato com o servidor.

| O que aparece na tela | Quando aparece | O que fazer |
| --- | --- | --- |
| `Limite de solicitações atingido.` + `Aguarde alguns instantes e tente novamente.` | Muitas requisições ao mesmo tempo (HTTP 429). | Aguarde alguns instantes e tente novamente. |
| `Erro de conexão. Sem contato com servidor` | Falha de rede ao acessar o servidor. | Verifique sua conexão com a internet, aguarde alguns instantes e tente novamente. |
| `Erro inesperado no servidor (Erro <código>)` + mensagem do erro | O servidor devolveu uma resposta fora do formato esperado. | Aguarde alguns instantes, atualize a página e tente novamente. |
| Ícone de desconectado no cabeçalho com a dica `Desconectado do sistema de notificação do servidor. Verifique sua conexão ou aguarde um momento enquanto tentamos reestabelecer o contato. Por enquanto você não receberá notificações, mas pode atualizar a página para ver informações atualizadas.` | Queda temporária da conexão de notificações. | Verifique sua conexão, aguarde o restabelecimento ou atualize a página. |
| Tela em branco (sem texto) | Um componente da página falhou ao carregar. | Atualize a página. |

Se o problema persistir após aguardar alguns instantes, verificar a conexão com a internet e atualizar a página, fale com o suporte.

## Variações

- apareceu limite de solicitações atingido
- erro de conexão sem contato com servidor
- tela em branco depois de abrir a conversa
- ícone de desconectado do sistema de notificação
- aviso de instabilidade no sistema

---
title: "Dá para pesquisar uma palavra nas mensagens das conversas?"
description: Não existe busca global de texto de mensagem em todas as conversas; dentro de uma conversa aberta, use Mais ações → Pesquisar mensagem para buscar até 30 resultados.
keywords: [pesquisar mensagem, buscar texto nas mensagens, pesquisa global de mensagens, buscar palavra na conversa, pesquisar mensagens, encontrar palavra no chat]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-04-52
  - web:src/pages/inbox/ChatHeader/index.tsx
  - web:src/components-old/inbox/SearchMessageDrawer.tsx
  - web:src/components/navigation/GlobalSearch/index.tsx
  - web:src/components/navigation/GlobalSearch/useGlobalSearchCommands.tsx
  - api-v0:server/mongodb/services/CallMessageMDBService.js
  - api-v0:server/services/CustomerPlatformService.js
codigo:
  - web:src/pages/inbox/ChatHeader/index.tsx
  - web:src/components-old/inbox/SearchMessageDrawer.tsx
  - web:src/components/navigation/GlobalSearch/**
  - api-v0:server/mongodb/services/CallMessageMDBService.js
verificado_em: 2026-12-01
---

## Pergunta

Dá para pesquisar uma palavra nas mensagens das conversas?

## Resposta

Não existe busca de texto de mensagem em todas as conversas ao mesmo tempo.

Como contorno, você pode pesquisar uma palavra dentro da conversa aberta: clique em **Mais ações** (três pontos no cabeçalho da conversa) → **Pesquisar mensagem**. A janela **Pesquisar mensagens** busca em todas as sessões daquela conversa, sem diferenciar maiúsculas de minúsculas, e retorna no máximo 30 resultados (os mais recentes primeiro), cada um com o botão **Ver** para ir direto à mensagem.

A pesquisa geral no topo da tela (**Pesquisar** ou `Ctrl+K` / `⌘K`) encontra contatos por nome, telefone, e-mail e campos do contato, e o campo **Pesquisar** da lista procura na visão ou no filtro aberto — nenhum dos dois busca texto dentro das mensagens. Veja mais em [Caixa de entrada: visão geral](/docs/conversas/caixa-de-entrada-do-kinbox).

## Variações

- como buscar uma palavra específica dentro das conversas
- tem pesquisa global por texto de mensagem na kinbox
- quero descobrir em qual conversa um cliente falou uma palavra
- onde fica a opção pesquisar mensagem no chat
- a busca do ctrl k procura texto dentro das mensagens
- quantos resultados aparecem na busca de mensagens da conversa

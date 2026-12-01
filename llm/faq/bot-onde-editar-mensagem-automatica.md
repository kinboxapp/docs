---
title: De onde vem uma mensagem automática e onde edito o texto?
description: Como descobrir se uma mensagem automática veio do bot, de uma automação ou das configurações gerais e onde alterar ou remover o texto.
keywords: [editar mensagem automática, de onde vem mensagem automática, mudar texto do bot, pesquisar ação no bot, mensagem ao expirar, mensagem ao resolver conversa, mensagem fora do horário, mensagem de sistema]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-14
  - web:src/pages/settings/workspace/index.tsx
  - web:src/pages/settings/bot/panels/TopRightPanel.tsx
  - web:src/pages/settings/bot/EditBotSettings.tsx
  - api-v0:server/controllers/EventsController.js
  - api-v0:server/modules/scheduler/callExpirationScheduler.js
codigo:
  - web:src/pages/settings/bot/**
  - web:src/pages/settings/workspace/**
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/chat/chatBotHandler.js
verificado_em: 2026-12-01
---

## Pergunta

De onde vem uma mensagem automática e onde edito o texto?

## Resposta

Uma mensagem automática na Kinbox pode vir de três lugares — um **bot**, uma **automação** ou a tela **Geral** do workspace — e o primeiro passo é conferir na linha do tempo da conversa qual origem disparou o envio.

**Como descobrir a origem:**

- Mensagens enviadas pelo bot aparecem sem nome de membro. Antes delas, a linha do tempo exibe mensagens de sistema como `"Bot [nome] iniciado"` ou `"Automação {nome da automação} executou o bot {nome do bot}"`.
- Mensagens de sistema da linha do tempo (como `"Bot [nome] iniciado"` e `"Conversa transferida por..."`) são fixas e não podem ser editadas nem removidas.

**Onde editar cada tipo de mensagem:**

1. **No bot** (**Configurações** → **Automação** → **Bot**):
   - Abra o bot e use a lupa **Pesquisar ação** no topo à direita: ela lista cada bloco no formato `"Tipo - #id - texto"` para você achar rapidamente por tipo, número ou trecho do texto. Edite o bloco e clique em **Publicar** para a mudança valer nas conversas.
   - Para apagar uma opção antiga de um **Menu**, selecione os blocos correspondentes, use o ícone da lixeira, religue o fluxo e clique em **Publicar**.
   - Para a mensagem de expiração de sessão, abra **Configurações do bot** → **Expirar Sessão** e edite **Mensagem ao expirar** (ou **Executar bot ao expirar**). Sem texto próprio, a conversa registra `"Essa sessão expirou e foi finalizada"`.
2. **Em uma automação** (**Configurações** → **Automação** → **Automações**):
   - Procure nas automações ligadas as ações **Enviar mensagem** (campo **Texto**), **Agendar mensagem** ou **Agendar mensagem template**.
3. **Na tela Geral** (**Configurações** → **Ambiente** → **Geral**, cartão **Caixa de Entrada**):
   - Edite **Mensagem ao resolver conversa**, **Mensagem quando fora do horário comercial** e **Mensagem quando membro indisponível** (enviadas como mensagem de bot).

Veja [Mensagens automáticas e regras da caixa de entrada](/docs/administracao/mensagens-automaticas) e [Criar e publicar um bot](/docs/bot/aprender-a-usar-o-bot).

## Variações

- está saindo uma mensagem sozinha na conversa e não sei onde mudar
- como achar um texto dentro de um bot grande
- onde altero a mensagem de encerramento da conversa
- como editar o aviso de sessão expirada do bot
- dá para editar a mensagem Bot iniciado na conversa
- como remover uma opção antiga do menu do bot

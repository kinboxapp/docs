---
title: O que acontece quando o contato responde algo inválido no menu?
description: Como o bloco Menu trata respostas inválidas, por que não reenvia o menu, como funciona o limite fixo de 15 tentativas e como usar a opção coringa * ou Esperar tempo.
keywords: [resposta inválida menu, bot não reenvia menu, limite de tentativas menu, 15 respostas inválidas, coringa asterisco menu, saída inválido menu, áudio no menu]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-23
  - web:src/pages/settings/bot/drawers/EditNodeMenuDrawer.tsx
  - web:src/pages/settings/bot/nodes/MenuNode.tsx
  - api-v0:server/modules/chat/botFlowV2.js
codigo:
  - web:src/pages/settings/bot/**
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/chat/chatBotHandler.js
verificado_em: 2026-12-01
---

## Pergunta

O que acontece quando o contato responde algo inválido no menu?

## Resposta

O bot envia apenas o aviso de resposta inválida e aguarda a próxima mensagem — ele **não reenvia o menu**.

**Como o Menu trata cada resposta:**

- **O que é aceito:** o número da opção ou o nome da opção (sem diferenciar maiúsculas de minúsculas). Com **Validar similaridade** ligado, textos parecidos também são aceitos. Um áudio enviado sem **Transcrever áudio** ligado (ou sem saldo para transcrição) conta como resposta inválida.
- **Texto do aviso:** o bot envia o texto preenchido em **Mensagem se resposta for inválida:** (exemplo no campo: `"Resposta inválida. Digite 1 ou 2."`). Se o campo ficar vazio, o padrão enviado é `"Opção inválida, por favor tente novamente"`. Se quiser que o contato veja as opções novamente, inclua as opções no texto desse aviso. (No bloco **Entrada de dados**, o padrão de aviso é `"Dado inválido, por favor tente novamente"`.)
- **Limite fixo de 15 tentativas:** o contador de respostas inválidas é fixo em **15** (não é configurável) e é compartilhado entre **Menu** e **Entrada de dados** na mesma execução do bot. Ele zera quando o contato acerta uma opção ou aciona uma **Palavra-chave**. Na 16ª resposta inválida seguida, o bot envia o aviso, registra `"Número máximo de respostas inválidas excedido"` e sai da conversa, deixando-a aberta.
- **Sem saída de inválido:** o **Menu** não tem saída "inválido", nem permite limitar o número de tentativas (por exemplo, a 1 tentativa) ou mandar o aviso só na primeira vez.

**Alternativas no editor:**

- **Opção coringa `*`:** adicione uma opção com valor `*` para capturar qualquer resposta que não casou com as demais. O `*` não aparece na lista exibida ao contato, não envia aviso de erro e não soma no limite de 15 respostas inválidas.
- **Encaminhar quem não responde:** ligue **Esperar tempo** no **Menu** (ao ligar, vem com **Duração** `10` e **Unidade** **Segundos**, máximo 7 dias) e ligue a saída de tempo a um bloco **Atendimento** ou a outro caminho.

Veja [Blocos do bot](/docs/bot/blocos-do-bot).

## Variações

- cliente digitou errado no menu e o bot não mandou as opções de novo
- como mudar o limite de respostas inválidas do bot
- dá para mandar para um atendente se o cliente errar a opção do menu
- cliente mandou áudio no menu e deu opção inválida
- como usar o asterisco coringa no menu do bot
- bot encerrou com número máximo de respostas inválidas excedido

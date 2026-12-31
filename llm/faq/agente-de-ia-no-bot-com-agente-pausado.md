---
title: O bloco Agente de IA do bot funciona com o agente pausado?
description: Sim, o bloco Agente de IA do bot executa o agente mesmo pausado, porque o interruptor Atendendo nos canais conectados controla apenas o atendimento direto nos canais.
keywords: [bloco agente de ia pausado, agente pausado no bot, atendendo nos canais conectados, sair direto, enviar mensagem e sair, executar bot agente de ia, executar outro agente, encerrar agente, condição de saída bloco agente, instruções extras bloco agente de ia, instruções extras subagente]
publico: llm
tipo: faq
fontes:
  - lacuna 6b1adc97c38ba842bfc5db01
  - api:src/modules/agents/agent-bot.service.ts
  - api:src/modules/agents/agents.service.ts
  - api:src/modules/agents/agent.runner.ts
  - api:src/modules/agents/flow/actions/end-flow.action.ts
  - api:src/modules/agents/flow/flow-runner.service.ts
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/controllers/CallController.js
codigo:
  - api:src/modules/agents/agent-bot.service.ts
  - api:src/modules/agents/agents.service.ts
  - api:src/modules/agents/agent.runner.ts
  - api:src/modules/agents/flow/actions/end-flow.action.ts
  - api:src/modules/agents/flow/flow-runner.service.ts
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/controllers/CallController.js
verificado_em: 2026-12-31
---

## Pergunta

O bloco Agente de IA do bot funciona com o agente pausado?

## Resposta

Sim. O interruptor **Atendendo nos canais conectados** liga e desliga apenas o atendimento direto do agente de IA nos canais conectados. O bloco **Agente de IA** no bot não olha esse interruptor, então funciona mesmo com o agente pausado.

Da mesma forma, um bot iniciado manualmente, por automação, cenário ou agente roda mesmo desligado (veja [Bot: visão geral](/docs/bot/visao-geral)).

- **Condições de saída:** a IA avalia a condição na última mensagem do contato. Em **Sair direto**, o texto gerado não é enviado e o bot segue pela saída. Em **Enviar mensagem e sair**, a resposta é enviada antes de o bot continuar. Se a despedida não aparece para o contato, troque **Sair direto** para **Enviar mensagem e sair** ou adicione um bloco **Mensagem** após a saída.
- **Executar bot:** inicia outro bot na conversa, que assume no lugar do agente. O agente não continua, e usar **Encerrar agente** depois de **Executar bot** não para o bot iniciado.
- **Retomar na mesma sessão:** após encerrar ou transferir, o agente fica desligado na sessão. Se alguém ou uma automação executar um bot com o bloco **Agente de IA** nessa sessão, o bot volta a ficar ativo e o agente volta a responder.
- **Executar outro agente:** roda o fluxograma do segundo agente (mesmo pausado) e volta ao primeiro ao terminar; se o segundo esperar o contato, o primeiro também espera. Não encadeia: outro **Executar outro agente** dentro do agente chamado é pulado. Em falha, o fluxo segue pela saída **Erro**, se ligada; sem ela, a falha passa para o agente que chamou.
- **Instruções extras:** o texto do campo **Instruções extras** do bloco **Agente de IA** é somado ao final das instruções do agente, sem substituí-las. Isso continua valendo mesmo se uma etapa tiver instruções próprias no modo que substitui as instruções do agente. Um agente chamado por **Executar outro agente** também recebe essas mesmas instruções extras do bloco.

## Variações

- consigo chamar um agente de ia desligado dentro do fluxo do bot
- agente de ia pausado responde quando acionado pelo bot
- por que a despedida do bloco agente de ia não foi enviada ao contato
- diferença entre sair direto e enviar mensagem e sair no bloco agente de ia
- encerrar agente depois de executar bot cancela o bot iniciado
- executar outro agente funciona se o segundo agente estiver pausado
- bot com agente de ia volta a atender depois que a conversa foi transferida
- instruções extras do bloco agente de ia substituem ou somam às instruções do agente
- agente chamado por executar outro agente recebe as instruções extras do bloco

---
title: Como iniciar um agente de IA pelo Cenário enviando a primeira mensagem com dados recebidos?
description: Cenários não têm ação direta para iniciar um agente de IA; salve os dados no contato ou negócio, crie a conversa e use Executar bot apontando para um bot com bloco Agente de IA, respeitando a janela de 24h no WhatsApp oficial.
keywords: [iniciar agente de ia pelo cenário, cenário chamar agente de ia, primeira mensagem agente de ia via webhook, passar dados do cenário para agente de ia, executar bot agente de ia cenário]
publico: llm
tipo: faq
fontes:
  - KIN-7985
  - lacuna 6b0985ec7b8f44290f874b4a
  - api:src/modules/workflows/workflow.enums.ts
  - api:src/modules/workflows/workflow.helper.ts
  - api:src/modules/workflows/entities/conversation/conversation.workflow.ts
  - api:src/modules/agents/agent.runner.ts
  - api:src/modules/agents/agent.helper.ts
  - api:src/modules/agents/flow/flow-variables.service.ts
  - web:src/pages/settings/workflows/entities/conversation/RunBot.action.tsx
  - web:src/pages/settings/workflows/entities/conversation/send-message/SendMessage.action.tsx
  - web:src/pages/settings/bot/drawers/EditNodeLLMDrawer.tsx
  - api-v0:server/modules/chat/botFlowV2.js
codigo:
  - api:src/modules/workflows/entities/conversation/**
  - api:src/modules/agents/agent.runner.ts
  - api:src/modules/agents/flow/flow-variables.service.ts
  - web:src/pages/settings/bot/drawers/EditNodeLLMDrawer.tsx
  - api-v0:server/modules/chat/botFlowV2.js
verificado_em: 2026-12-01
---

## Pergunta

Como acionar um agente de IA a partir de um Cenário (por exemplo, após receber um webhook) para que ele envie a primeira mensagem já usando os dados recebidos?

## Resposta

Os **Cenários** não têm uma ação direta "Iniciar agente de IA". O caminho é salvar os dados recebidos no **Contato** (ou em um **Negócio**), criar/localizar a conversa e chamar a ação **Executar bot** apontando para um **Bot** que contém o bloco **Agente de IA**.

### Passo a passo do fluxo

1. **Salve os dados do webhook no Contato (ou Negócio):** no cenário (a partir de **Webhook recebido**), use **Criar contato** ou **Buscar contato** + **Atualizar contato** gravando os dados recebidos (`{webhook:body|$.campo|trigger|}`) em campos padrão ou campos personalizados do contato. *(Não tente passar valores dinâmicos pelos campos personalizados da ação **Criar conversa** nem por **Instruções extras** do bloco **Agente de IA** no bot, pois esses campos não interpolam variáveis.)*
2. **Leia esses dados no agente de IA:** nas instruções do agente, referencie os campos do contato com `{{contact.<campo>}}` (ou `{{$contact...}}` / `{{$open_deals...}}` no fluxograma do agente).
3. **Crie ou busque a conversa:** use **Criar conversa** (ou **Buscar conversa**) no canal desejado.
4. **Envie a primeira mensagem e acione o bot com o agente:** o melhor caminho depende do canal:
   - **WhatsApp oficial (fora da janela de 24 horas):** a Meta não permite iniciar conversa com texto livre — a primeira mensagem precisa ser um template aprovado (veja [Janela de 24 horas no WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/janela-de-24-horas)). O padrão mais seguro é colocar no cenário **Enviar mensagem** (usando um template aprovado já preenchido com as variáveis do webhook) e depois **Executar bot** com o bloco **Agente de IA** aguardando a resposta do contato (ou usar a ação **Enviar template WhatsApp** no fluxograma do agente).
   - **WhatsApp por QR Code (ou dentro da janela de 24 horas):** para o bloco **Agente de IA** do bot responder imediatamente em uma conversa recém-criada sem mensagem prévia do contato, ative no bloco **Agente de IA** as duas opções: **Considerar última mensagem do contato** e (em **Personalizar**) **Considerar mensagens do sistema** — sem a primeira, o bot fica esperando o contato responder; sem a segunda, uma conversa recém-criada pelo cenário não tem mensagens de contato para o agente iniciar.

Veja mais em [Integrar via webhook com cenários](/docs/cenarios/integrar-via-webhook-com-cenarios), [Gatilhos e ações dos cenários](/docs/cenarios/gatilhos-e-acoes) e [Blocos do bot](/docs/bot/blocos-do-bot).

## Variações

- como disparar um agente de ia a partir de um webhook na kinbox
- cenário pode acionar agente de ia para mandar a primeira mensagem para um lead
- por que o agente de ia não envia a primeira mensagem quando chamado pelo Executar bot no cenário
- como passar variáveis do webhook do cenário para o prompt do agente de ia

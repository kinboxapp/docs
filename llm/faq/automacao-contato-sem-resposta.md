---
title: Como disparar uma automação quando o contato não responde?
description: Use o gatilho Tempo sem resposta do contato para agir quando o contato para de responder depois da mensagem do atendente; não existe condição de conversa pendente nas automações.
keywords: [contato não responde, cliente parou de responder, lembrete contato sumiu, follow-up automático, tempo sem resposta do contato, condição conversa pendente, automação sem resposta do cliente]
publico: llm
tipo: faq
fontes:
  - KIN-7747
  - kinboxapp/kinbox-web#934
  - kinboxapp/kinbox-api-v0#152
  - web:src/pages/settings/automations/EditAutomations.tsx
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/modules/chat/auxiliary/sendMessageToClient.js
  - api-v0:server/services/V2CompatibilityService.js
codigo:
  - web:src/pages/settings/automations/**
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/modules/chat/auxiliary/sendMessageToClient.js
  - api-v0:server/services/V2CompatibilityService.js
verificado_em: 2026-11-30
---

## Pergunta

Como disparar uma automação quando o contato não responde?

## Resposta

Use o gatilho **Tempo sem resposta do contato** em **Configurações** → **Automação** → **Automações** (exige a permissão **Automações** ou ser o proprietário).

No editor da automação, selecione **Tempo sem resposta do contato** (no grupo **Conversa** de **Gatilho**), preencha **Minutos sem resposta** (mínimo `1`, padrão `3`) e escolha as ações desejadas (por exemplo, **Enviar mensagem** ou **Resolver conversa**).

Regras principais:

- **Quando conta:** inicia depois que um membro responde com mensagem comum pela tela da Kinbox (ou quando a conversa começa não pendente, como em um chat ativo iniciado pelo membro) e é cancelada se o contato responder. Cada nova mensagem comum do membro recomeça a contagem; nota interna, mensagem de bot e mensagem enviada pela própria automação não recomeçam a contagem nem reabrem pendência.
- **Mais de uma vez na mesma conversa:** pode disparar novamente a cada novo ciclo em que um membro responde e o contato fica sem responder, mas não repete sozinho sem uma nova resposta do membro.
- **O que não aciona:** não roda em conversa resolvida, pendente ou aberta pela API ou por integrações (este gatilho não tem a caixa **Habilitar para sessões geradas por API ou Integração**), nem quando o atendente responde pelo celular do canal. Também não é retroativa (vale para sessões iniciadas ou reabertas depois de salvar e ligar) e só **uma** automação ligada vale por gatilho de tempo.
- **Condições:** **não existe uma condição "conversa pendente"** nas automações. Para agir quando o contato não respondeu depois do atendente, use **Tempo sem resposta do contato**; para agir quando o atendente ainda não respondeu ao contato, use **Tempo pendente** ou **Tempo sem nenhuma resposta do membro na sessão nova**.

Veja mais em [Gatilhos, condições e ações das automações](/docs/automacao/gatilhos-e-acoes) e [Minha automação não disparou](/docs/automacao/problemas-comuns).

## Variações

- como mandar mensagem automática quando o cliente para de responder
- existe condição de conversa pendente na automação
- follow-up automático quando o contato some depois da minha resposta
- como encerrar conversa automaticamente se o cliente não responder
- automação de lembrete para cliente sem resposta
- gatilho quando o contato não responde ao atendente

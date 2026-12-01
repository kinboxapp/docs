---
title: Como criar uma automação para abrir uma negociação quando o contato responde a uma campanha?
description: Automações não têm gatilho exclusivo para mensagem de campanha recebida; use o gatilho Nova conversa ou sessão (ou Mensagem recebida do cliente) combinado com a condição Campanha e a ação Criar negociação.
keywords: [automação mensagem de campanha recebida, criar negócio quando responder campanha, gatilho campanha automação, condição campanha automação, criar negociação automação campanha]
publico: llm
tipo: faq
fontes:
  - KIN-7985
  - lacuna 6b09b5aa7b8f44290f87779c
  - web:src/pages/settings/automations/EditAutomations.tsx
  - web:src/components-old/forms/ConditionsInput/index.tsx
  - web:src/components-old/forms/ActionsInput/index.tsx
  - web:src/pages/crm/deals/AddDeal/DealForm.tsx
  - web:src/pages/settings/workflows/actions/workflow.triggers.defs.ts
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/modules/conditionProcessor.js
  - api:src/modules/deals/deals.service.ts
codigo:
  - web:src/pages/settings/automations/EditAutomations.tsx
  - web:src/components-old/forms/ConditionsInput/index.tsx
  - web:src/components-old/forms/ActionsInput/index.tsx
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/modules/conditionProcessor.js
verificado_em: 2026-12-01
---

## Pergunta

Existe gatilho de "mensagem de campanha recebida" em Automações para criar uma negociação automaticamente?

## Resposta

Não existe um gatilho chamado "mensagem de campanha recebida" em **Automações**, mas você consegue fazer isso combinando um gatilho de conversa com a condição **Campanha** e a ação **Criar negociação**.

### Como configurar em Automações

Em **Configurações** → **Automação** → **Automações**:

1. **Gatilho:** escolha **Nova conversa ou sessão** (se quiser disparar na abertura da sessão gerada pela campanha) ou **Mensagem recebida do cliente** (para disparar quando o contato responder — dispara apenas para mensagens do contato, com limite de 10 execuções por automação na mesma sessão).
2. **Condições:** adicione **Conversa/Sessão** → **Campanha** e escolha **É** (selecionando uma campanha específica) ou **Não é vazio** (para qualquer campanha). Se usar **Mensagem recebida do cliente**, adicione também **Negócios abertos da conversa** → **É** → `0` para evitar criar uma negociação repetida a cada nova mensagem do contato.
3. **Ações:** adicione **Criar negociação** e preencha **Nome da negociação**, **Funil de vendas**, **Etapa do funil** e os campos opcionais (**Valor**, **Produto**, **Responsável**, **Grupo**, **Tags**). O campo **Nome da negociação** é salvo com texto fixo (não substitui `{{name}}`). Se deixar **Responsável** ou **Grupo** em branco (ou selecionar **Mesmo da conversa** / **Algum grupo do membro**), a negociação herda os dados da conversa.

### Se quiser criar a negociação no disparo (antes da resposta)

Use **Cenários** em vez de **Automações**: escolha o gatilho **Campanha** → **Mensagem de campanha enviada** (dispara quando a campanha envia a mensagem, não quando o contato responde), seguido de **Buscar contato** e **Criar negócio**.

Veja mais em [Configurar automações](/docs/automacao/configurando-automacoes), [Gatilhos e ações das automações](/docs/automacao/gatilhos-e-acoes) e [Gatilhos e ações dos cenários](/docs/cenarios/gatilhos-e-acoes).

## Variações

- automação para criar negócio no funil quando o cliente responder disparo de campanha
- qual gatilho usar na automação para detectar resposta de campanha
- diferença entre condição Campanha na automação e gatilho Mensagem de campanha enviada no cenário
- como evitar criar negócios duplicados na automação de mensagem recebida

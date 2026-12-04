---
title: Dá para enviar mensagem automática na data de um campo personalizado?
description: A Kinbox não tem gatilho por data de campo personalizado; use Agendar mensagem para datas pontuais ou dispare pela API ou por webhook a partir de um sistema externo.
keywords: [mensagem automática data campo personalizado, enviar mensagem aniversário, mensagem vencimento automático, gatilho data campo personalizado, automação data aniversário, agendamento cíclico campo data, cadência campo data, agendar mensagem mensal, webhook envio agendado, api enviar mensagem agendada]
publico: llm
tipo: faq
fontes:
  - lacuna 6b1167fe7b8f44290f8ab336
  - web:src/pages/settings/customFields/EditCustomField.tsx
  - web:src/pages/settings/automations/EditAutomations.tsx
  - web:src/pages/settings/workflows/actions/workflow.triggers.defs.ts
  - web:src/pages/crm/tasks/TaskCadencePickerDrop.tsx
  - web:src/components-old/inbox/ScheduleMessageModal/index.tsx
codigo:
  - web:src/pages/settings/automations/EditAutomations.tsx
  - web:src/models/automations.ts
  - web:src/pages/settings/workflows/actions/workflow.triggers.defs.ts
  - web:src/pages/crm/tasks/TaskCadencePickerDrop.tsx
  - web:src/components-old/inbox/ScheduleMessageModal/index.tsx
verificado_em: 2026-12-03
---

## Pergunta

Dá para enviar uma mensagem automática no dia gravado num campo personalizado de data, como aniversário ou vencimento?

## Resposta

Não existe gatilho na Kinbox para enviar mensagem automática na data gravada em um campo personalizado — nem em automações, nem em cenários, nem em cadências. Você pode criar campos personalizados do tipo **Data** ou **Data e hora** para contato, negociação e outras entidades, mas nenhum recurso dispara envios lendo essa data.

O que existe de tempo na plataforma e por que não atende esse caso:

- **Automações:** os gatilhos de tempo contam a partir de eventos da conversa ou da criação do contato (**Tempo sem nenhuma resposta do membro na sessão nova**, **Tempo sem nova mensagem**, **Tempo pendente**, **Tempo sem resposta do contato**, **Tempo para expirar a Janela de 24h** e **Tempo sem conversa ao criar contato**). Nenhum lê um campo de data. Veja [Gatilhos, condições e ações das automações](/docs/automacao/gatilhos-e-acoes).
- **Cenários:** o único gatilho de agenda é **Agendamento cíclico** (periodicidade **Diária**, **Semanal**, **Mensal** ou **Cron customizado**, em horário fixo), que não filtra contatos por campo personalizado. A ação **Buscar contato** encontra um contato por ID, telefone ou e-mail e não lista contatos por campo. Veja [Criar e publicar um cenário](/docs/cenarios/criar-um-cenario).
- **Cadências:** as tarefas contam dias a partir da entrada da negociação na etapa ou em um dia fixo do mês (**Após entrar**, **Dias depois da entrada** ou **Dia do mês**), não a partir de um campo personalizado. Veja [Cadências: tarefas automáticas por etapa](/docs/crm/cadencias).

**Contornos disponíveis:**

- **Agendar mensagem na conversa:** abra **Agendar mensagem** dentro da conversa e escolha a **Data** na hora; há também a opção **Repetir mensalmente**. Esse recurso não lê o campo personalizado. Veja [Agendar uma mensagem](/docs/conversas/agendar-mensagem).
- **Sistema externo pela API ou por webhook:** mantenha as datas em um sistema externo, planilha ou ferramenta de automação que, no dia certo, chama `POST /v1/messages/send` ([Enviar mensagem](/api-reference/messages/send-a-message)) ou dispara um cenário com o gatilho **Webhook recebido**. Veja [Receber dados de um formulário ou outro sistema por webhook](/docs/cenarios/integrar-via-webhook-com-cenarios) e [Para desenvolvedores: API, plugins, MCP e links](/docs/desenvolvedor/visao-geral).

## Variações

- enviar mensagem de feliz aniversário automática pela kinbox
- mandar lembrete de vencimento usando campo personalizado de data
- gatilho de automação por data de aniversário do contato
- disparar whatsapp automático no dia gravado em um campo de data
- agendamento cíclico no cenário filtra contatos por campo personalizado
- enviar cobrança automática na data de vencimento do contato

---
title: O evento criado no Google Calendar pelo agente de IA tem link do Google Meet?
description: Por padrão, eventos criados pelo agente de IA no Google Calendar recebem link do Google Meet em contas Google Workspace, mas não em contas Gmail pessoais, sem opção na Kinbox para ativar ou desativar.
keywords: [google calendar google meet, link google meet agente de ia, videochamada agente de ia, criar evento no google calendar, criar evento rápido no google calendar, google workspace meet, gmail pessoal sem link meet, variável link meet, kinbox agenda google calendar]
publico: llm
tipo: faq
fontes:
  - lacuna 6b10f4d67b8f44290f8a960d
  - web:src/pages/agents/flow/actions/googlecalendar-create-event/GoogleCalendarCreateEvent.form.tsx
  - web:src/pages/agents/flow/useFlow.tsx
  - api:src/modules/agents/flow/actions/googlecalendar-create-event.action.ts
  - api:src/modules/agents/flow/actions/googlecalendar-create-quick-event.action.ts
  - api:src/modules/agents/composio-toolkits/googlecalendar.toolkit.ts
codigo:
  - web:src/pages/agents/flow/actions/googlecalendar-create-event/**
  - api:src/modules/agents/flow/actions/googlecalendar-create-event.action.ts
  - api:src/modules/agents/flow/actions/googlecalendar-create-quick-event.action.ts
  - api:src/modules/agents/composio-toolkits/googlecalendar.toolkit.ts
verificado_em: 2026-12-03
---

## Pergunta

Quando o agente de IA cria um evento no Google Calendar, sai um link de videochamada do Google Meet?

## Resposta

Por padrão, sim em contas Google Workspace: tanto na ação do fluxograma **Criar evento no Google Calendar** quanto na ferramenta **Google Calendar** (aba **Apps** de **Selecione uma ferramenta**), o evento recebe link do Google Meet. Em contas Gmail pessoais e outras sem suporte, o evento é criado sem link.

A Kinbox não altera esse padrão e não oferece opção para ligar ou desligar a criação do Google Meet. Na ação **Criar evento no Google Calendar**, os campos disponíveis são **Título**, **Descrição**, **Local**, **Início**, **Duração (minutos)** (padrão 60), **Convidados** (e-mails separados por vírgula) e **Calendar Id** (deixe vazio para usar o calendário primário). O campo **Local** grava apenas texto no evento; digitar "Google Meet" nele não gera link de videochamada.

A ação **Criar evento rápido no Google Calendar** cria o evento a partir de texto livre e também não tem opção de Google Meet.

Quando o link é gerado, ele fica no evento do Google Calendar. A ação não separa o link do Google Meet em uma variável própria: a saída traz se o evento foi criado, o título, o início, o calendário e a resposta completa do Google.

Na Kinbox, o Google Calendar existe apenas como ferramenta do agente de IA; a Agenda da Kinbox não sincroniza com o Google nem cria link de videochamada. Veja mais em [Dar ferramentas ao agente: Agenda, Google Calendar e HubSpot](/docs/agente-de-ia/ferramentas) e [Ações do fluxograma](/docs/agente-de-ia/acoes-do-fluxograma).

## Variações

- agente de ia gera link do google meet ao agendar reunião
- evento criado no google calendar pelo agente sai sem link do meet
- como ativar videochamada do google meet no agente de ia
- colocar google meet no campo local cria link da reunião
- pegar variável do link do google meet no fluxograma do agente
- agenda da kinbox gera link do google meet

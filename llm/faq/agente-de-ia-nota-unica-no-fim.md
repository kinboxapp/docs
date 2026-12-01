---
title: Como fazer o agente de IA enviar uma única nota ou resumo no fim, em vez de uma por mensagem?
description: Como configurar a ferramenta Enviar notas ou a ação Enviar nota de time no fluxograma para o agente registrar uma única nota interna ao final do atendimento.
keywords: [enviar notas agente de ia, nota única agente de ia, resumo no fim da conversa, agente envia várias notas, enviar nota de time fluxograma, nota interna agente]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-06-38
  - web:src/pages/agents/components/tools/tool.defs.tsx
  - web:src/pages/agents/components/tools/forms/BaseSystemToolForm.tsx
  - api:src/modules/agents/flow/actions/send-team-note.action.ts
codigo:
  - web:src/pages/agents/components/tools/**
  - api:src/modules/agents/flow/actions/**
verificado_em: 2026-12-01
---

## Pergunta

Como fazer o agente de IA enviar uma única nota ou resumo no fim, em vez de uma por mensagem?

## Resposta

Você pode fazer isso de duas formas: ajustando as instruções da ferramenta **Enviar notas** para o agente enviar apenas uma nota ao fim da triagem, ou colocando a ação **Enviar nota de time** no fim do caminho do fluxograma (disponível apenas no agente de texto).

- **Pela ferramenta Enviar notas (no cartão Ferramentas):** o agente decide quando chamar a ferramenta **Enviar notas** conforme o texto em **Instruções** e no campo **Descrição (opcional)** da ferramenta (em branco usa o texto padrão; há botões **Mostrar padrão** e **Mostrar original**). Se as instruções mandam registrar uma nota a cada mensagem, o agente cria várias notas. Reescreva as instruções e a **Descrição** orientando o agente a reunir as informações durante a conversa e enviar **uma única nota** quando a triagem terminar.
- **Pela ação Enviar nota de time (no fluxograma do agente de texto):** essa ação envia a nota interna exatamente uma vez, no momento em que o bloco é executado (com o campo **Mensagem** em **Manual**, **Prompt AI** ou **Auto**). Coloque o bloco no fim do caminho desejado para garantir um único resumo.
- **Como a nota aparece:** nos dois casos, a nota é interna (visível apenas para a equipe na conversa) e aparece com o nome e o avatar do agente.

Veja mais em [Dar ferramentas ao agente: Agenda, Google Calendar e HubSpot](/docs/agente-de-ia/ferramentas) e [Ações do fluxograma](/docs/agente-de-ia/acoes-do-fluxograma).

## Variações

- o agente de ia está mandando uma nota interna a cada mensagem do cliente
- como fazer o agente mandar só um resumo no final da triagem
- diferença entre a ferramenta enviar notas e a ação enviar nota de time
- como evitar notas repetidas do agente de ia na conversa
- a nota que o agente envia aparece para o cliente

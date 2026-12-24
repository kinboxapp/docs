---
title: O agente de IA sabe a data e a hora atuais?
description: Sim, a cada resposta o agente de IA recebe a data e a hora atuais no fuso horário do workspace automaticamente, sem precisar configurar variável.
keywords: [agente de ia data e hora, data atual agente de ia, hora atual agente de ia, context now, data e hora atual utc, injetar contexto utilitarios, utils now, fuso horario agente de ia, horario de atendimento agente de ia]
publico: llm
tipo: faq
fontes:
  - lacuna 6b1c2224c38ba842bfc66c9b
  - api:src/modules/agents/agent.runner.ts
  - api:src/modules/agents/flow/actions/set-fields.action.ts
  - api:src/modules/agents/flow/actions/ai-form-item.resolver.ts
codigo:
  - api:src/modules/agents/agent.runner.ts
  - api:src/modules/agents/flow/actions/set-fields.action.ts
  - api:src/modules/agents/flow/actions/ai-form-item.resolver.ts
verificado_em: 2026-12-24
---

## Pergunta

O agente de IA sabe a data e a hora atuais?

## Resposta

Sim, sem precisar configurar nada. A cada resposta, o agente de IA recebe a data e a hora atuais no fuso horário do workspace junto das **Instruções**.

Nas **Instruções**, você pode escrever regras de horário diretamente em texto — por exemplo, "antes das 18h, ofereça horário no mesmo dia" — sem inserir nenhuma variável.

Cuidados ao usar variáveis e fluxograma:

- **Variável de data e hora:** embora exista a opção **Data e hora atual** (`{{context.now}}`), disponível ao digitar `{` no editor no grupo **Contexto**, ela sai no horário universal (UTC), 3 horas à frente do horário de Brasília. Por isso, prefira não usá-la para regras de horário.
- **Campos no fluxograma:** campos configurados em **Prompt AI** ou **Auto** (como na ação **Definir campos**) não recebem a data atual automaticamente. Se o preenchimento depender da data, insira no próprio campo, em **Prompt AI**, a variável `$utils.now` por **Injetar contexto** → **Utilitarios** (esse valor também vem em UTC).
- **Horário de atendimento:** o agente de IA não tem um horário de atendimento próprio para ligar e desligar sozinho.

## Variações

- o agente de ia consegue saber que horas são agora
- preciso colocar variável de data nas instruções do agente de ia
- por que a variável context now mostra 3 horas a mais
- agente de ia usa o fuso horário do workspace
- como passar a data atual para definir campos em prompt ai no fluxograma
- o agente de ia tem horário de funcionamento próprio
- diferença entre data automática nas instruções e data e hora atual no contexto

---
title: Como acionar o agente de IA por gatilho, tag ou automação, inclusive combinando duas tags?
description: Como acionar um agente de IA por automação com tag, combinar duas tags com lógica E e configurar o agente para aplicar tags automaticamente.
keywords: [acionar agente de ia por tag, gatilho agente de ia, automação chamar agente de ia, combinar duas tags bot, tags contém decisão, ferramenta adicionar tag agente, definir tags fluxograma]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-06-41
  - web:src/components-old/forms/ConditionsInput/index.tsx
  - web:src/pages/agents/components/tools/forms/AddTagToolForm.tsx
  - web:src/pages/settings/automations/EditAutomations.tsx
codigo:
  - web:src/components-old/forms/ConditionsInput/**
  - web:src/pages/agents/components/tools/forms/**
  - web:src/pages/settings/automations/**
verificado_em: 2026-12-01
---

## Pergunta

Como acionar o agente de IA por gatilho, tag ou automação, inclusive combinando duas tags?

## Resposta

Como o agente de IA roda dentro de um **Bot** (bloco **Agente de IA**), você o aciona por uma **Automação** com a ação **Executar bot**, combina duas tags usando duas linhas **Tags contém** no mesmo bloco de condições e faz o próprio agente aplicar tags com a ferramenta **Adicionar tag**.

- **Acionar por tag:** crie uma automação com o gatilho **Ao adicionar tag**, selecione a condição **Tag** (disponível somente nesse gatilho) e adicione a ação **Executar bot** apontando para o bot que tem o bloco **Agente de IA**.
- **Combinar duas tags (tag A e tag B):** tanto no bloco **Decisão** do bot quanto nas **Condições** de uma automação, todas as regras dentro do mesmo bloco **Condições** valem com **E** (todas precisam ser verdadeiras); usar "E quando qualquer das condições são verdadeiras" cria um segundo bloco com **OU**. A condição **Tags** (todas as tags da conversa) aceita **contém** e **não contém**: para exigir duas tags juntas, adicione duas linhas **Tags contém** dentro do mesmo bloco.
- **Agente aplicar tag ao coletar um dado:** no cartão **Ferramentas** do agente, adicione **Adicionar tag** e preencha em **Tags permitidas** a **Tag** e a **Condição** (até 1.000 caracteres — por exemplo, `"Quando o cliente informar a data do evento"`). A IA reconhece a informação na conversa e aplica a tag. No fluxograma (somente agente de texto), a ação **Definir tags** (**Adicionar tags** e **Remover tags**, cada uma com **Tag** e **Condição**) faz o mesmo.

Veja mais em [Gatilhos, condições e ações das automações](/docs/automacao/gatilhos-e-acoes), [Blocos do bot](/docs/bot/blocos-do-bot) e [Dar ferramentas ao agente: Agenda, Google Calendar e HubSpot](/docs/agente-de-ia/ferramentas).

## Variações

- como chamar o agente de ia quando uma tag é adicionada na conversa
- como configurar uma condição que exige duas tags juntas no bot ou na automação
- dá para iniciar o agente de ia a partir de uma automação
- como fazer o agente de ia colocar uma tag quando o cliente informa uma data
- diferença entre condição E e OU nas tags do bloco decisão

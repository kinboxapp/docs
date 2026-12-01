---
title: O agente de IA parou ou deu erro por falha do modelo. O que acontece e devo trocar o modelo?
description: O que acontece quando o modelo de IA falha durante o atendimento do agente, como funciona a saída Erro e como trocar o modelo nas configurações.
keywords: [erro do modelo agente de ia, houve um erro ao processar a mensagem, houve falha durante a execução, trocar modelo do agente, agente parou com erro, instabilidade do modelo, cifrões do modelo]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-06-13
  - api:src/modules/agents/agent.runner.ts
  - api-v0:server/modules/chat/botFlowV2.js
  - web:src/pages/agents/components/EditAgentSettings.tsx
codigo:
  - api:src/modules/agents/**
  - api-v0:server/modules/chat/botFlowV2.js
  - web:src/pages/agents/components/**
verificado_em: 2026-12-01
---

## Pergunta

O agente de IA parou ou deu erro por falha do modelo. O que acontece e devo trocar o modelo?

## Resposta

Quando o modelo falha, o agente tenta de novo sozinho em alguns erros temporários (como falta de resposta no prazo, resposta vazia ou imagem que não baixou a tempo) e, se a falha persistir, a conversa mostra para a equipe a mensagem de sistema `"Houve um erro ao processar a mensagem pelo Agente de IA"` e o contato fica sem resposta até enviar uma nova mensagem.

- **O que aparece na conversa:** a mensagem de sistema aparece na conversa da equipe, e o painel **Execução do agente** registra `"Houve falha durante a execução."`.
- **Agente conectado direto ao canal × bloco do bot:** ao conectar um agente direto a um canal, o bot criado pela Kinbox não liga a saída **Erro**, então o agente aguarda a próxima mensagem do contato para tentar de novo. No bloco **Agente de IA** de um bot, se você ligar a saída **Erro**, o fluxo segue por ela; sem ela, o bot também fica parado esperando a próxima mensagem do contato.
- **Cobrança:** os tokens já consumidos antes da falha são cobrados do saldo da carteira.
- **Trocar o modelo:** quando um modelo falha ou fica lento, trocar para outro da lista costuma resolver. Abra o agente em **Configurações** → **Automação** → **Agentes de IA**, clique em **Abrir configuração** → bloco **LLM** → campo **Modelo** e clique em **Salvar**. Em blocos **Subagente** e **Coletar dados** do fluxograma, você também pode escolher um **Modelo LLM** próprio (padrão: `Usar modelo padrão do agente`).
- **Cifrões da lista:** os sinais **$**, **$$** e **$$$** ao lado de cada opção comparam o custo relativo entre os modelos da própria lista e não indicam qualidade nem disponibilidade.

Veja mais em [O agente não responde ou responde errado](/docs/agente-de-ia/problemas-comuns) e [Criar um agente de IA](/docs/agente-de-ia/criando-seu-agente-de-ia).

## Variações

- apareceu houve um erro ao processar a mensagem pelo agente de ia
- o agente de ia falhou e não respondeu o cliente
- o cliente recebe alguma mensagem quando o modelo de ia dá erro
- devo trocar o modelo do agente quando ele dá erro ou fica lento
- o que significa houve falha durante a execução no agente de ia
- o erro do modelo desconta saldo da carteira

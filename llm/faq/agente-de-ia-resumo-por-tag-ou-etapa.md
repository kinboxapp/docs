---
title: Como gerar o resumo da conversa por um agente de IA acionado por uma tag ou mudança de etapa?
description: Como combinar automações com a ação Executar bot e um agente de IA com Enviar notas para gerar resumos de conversa por tag ou atualização de negociação.
keywords: [resumo por tag agente de ia, resumo ao mudar etapa funil, automação executar bot agente de ia, ao adicionar tag resumo, negócio da conversa atualizado, agente de ia resumir conversa]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-06-39
  - web:src/pages/settings/automations/EditAutomations.tsx
  - web:src/pages/agents/components/tools/tool.defs.tsx
codigo:
  - web:src/pages/settings/automations/**
  - web:src/pages/agents/components/tools/**
verificado_em: 2026-12-01
---

## Pergunta

Como gerar o resumo da conversa por um agente de IA acionado por uma tag ou mudança de etapa?

## Resposta

Monte um agente de IA configurado para escrever o resumo, coloque-o em um **Bot** com o bloco **Agente de IA** e acione esse bot por duas **Automações** separadas: uma com o gatilho **Ao adicionar tag** e outra com o gatilho **Negócio da conversa atualizado**.

1. **Crie o agente de resumo:** nas **Instruções**, defina o formato do resumo desejado (por exemplo, resumo comercial ou resumo jurídico, conforme a tag) e adicione a ferramenta **Enviar notas** (para registrar como nota interna) ou **Atualizar sessão** / **Atualizar contato** (para gravar em um campo).
2. **Crie um Bot com o bloco Agente de IA:** aponte o bloco para esse agente. Para o bloco rodar sem depender de uma nova mensagem enviada pelo contato, ative **Considerar última mensagem do contato** e **Considerar mensagens do sistema** no bloco.
3. **Crie a automação para tag:** use o gatilho **Ao adicionar tag**, selecione a condição **Tag** com a tag escolhida por você (o nome da tag é livre; a condição **Tag** só aparece nesse gatilho) e adicione a ação **Executar bot** chamando esse bot. Se a tag voltar a ser aplicada depois, o agente pode atualizar o resumo com as novas informações.
4. **Crie uma segunda automação para atualização de negociação:** use o gatilho **Negócio da conversa atualizado** e a mesma ação **Executar bot**. Confira na tela de condições do gatilho se a condição **Etapa do negócio** aparece disponível para filtrar a etapa desejada.

- **Saldo e manutenção:** blocos do bot sem IA não gastam saldo; apenas a execução do agente de IA consome saldo da carteira. Se o resumo deixar de sair no formato esperado, revise primeiro as instruções do agente.
- **Alternativa sem automação:** para gerar um resumo pontual direto na conversa, use o comando de resumo no menu do copiloto.

Veja mais em [Gatilhos, condições e ações das automações](/docs/automacao/gatilhos-e-acoes), [Criar uma automação](/docs/automacao/configurando-automacoes), [Dar ferramentas ao agente: Agenda, Google Calendar e HubSpot](/docs/agente-de-ia/ferramentas) e [Usar o copiloto na conversa](/docs/copiloto/usar-o-copiloto-de-ia).

## Variações

- como disparar um agente de ia para resumir a conversa ao colocar uma tag
- como gerar resumo automático quando o negócio muda de etapa no funil
- posso criar resumos diferentes conforme a tag aplicada na conversa
- como usar a ação executar bot para rodar um agente de ia de resumo
- dá para resumir a conversa sem montar automação

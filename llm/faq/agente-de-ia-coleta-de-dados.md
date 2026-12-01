---
title: 'Como definir a ordem da coleta de dados do agente, validar datas e usar "Tentar inferir da conversa"?'
description: Como o bloco Coletar dados do fluxograma define a ordem das perguntas, usa Tentar inferir da conversa, orienta o formato de datas e repete a seta Sem resposta.
keywords: [coletar dados agente de ia, ordem da coleta de dados, tentar inferir da conversa, validar data agente de ia, valores possíveis temporário, repetir sem resposta, escalonar sem resposta]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-06-25
  - web:src/pages/agents/flow/actions/collect-fields/CollectFieldDrawer.tsx
  - web:src/pages/agents/flow/drawers/EditEdgeDrawer.tsx
  - api:src/modules/agents/flow/flow-collect-fields.helper.ts
codigo:
  - web:src/pages/agents/flow/actions/collect-fields/**
  - web:src/pages/agents/flow/drawers/**
  - api:src/modules/agents/flow/flow-collect-fields.helper.ts
verificado_em: 2026-12-01
---

## Pergunta

Como definir a ordem da coleta de dados do agente, validar datas e usar "Tentar inferir da conversa"?

## Resposta

No bloco **Coletar dados** do fluxograma (disponível apenas no agente de texto), o agente pergunta um dado por vez seguindo a ordem da lista do bloco, usa **Tentar inferir da conversa** para extrair informações ditas antes e depende da **Descrição** e dos **Exemplos de pergunta** para orientar o formato (como datas completas).

- **Ordem das perguntas:** o agente pede o primeiro dado pendente da lista e só passa ao próximo quando ele é preenchido. Para mudar a sequência, reordene os itens na lista do bloco. Se o dado já estiver preenchido no contato, na sessão ou na variável, o agente pula a pergunta (use **Coletar dados** em vez de **Enviar mensagem** fixa quando quiser isso).
- **Tentar inferir da conversa:** vem marcado por padrão e faz a IA tentar extrair o dado de mensagens anteriores antes de perguntar. Quando você desmarca essa opção, a IA só tenta extrair o dado depois de já ter feito a pergunta uma vez, evitando gastar tokens tentando inferir algo que o contato ainda não disse.
- **Formato do dado e datas:** a Kinbox não valida o formato do dado automaticamente. Para obter um formato específico (como uma data completa), escreva a regra na **Descrição** do dado (até 1.000 caracteres — por exemplo, `"data completa com dia, mês e ano"`) e peça esse formato nos **Exemplos de pergunta**.
- **Valores possíveis:** em dados do tipo **Temporário**, preencha **Valores possíveis** para obrigar a IA a devolver exatamente uma das opções listadas.
- **Obrigatório:** quando um dado está marcado como **Obrigatório**, o fluxo permanece no bloco e não libera as condições de saída enquanto o dado não for coletado.
- **Repetir e Escalonar na seta Sem resposta:** em **Subagente**, **Coletar dados** e **Aguardar mensagem do cliente**, ligar **Repetir** faz a seta **Sem resposta** disparar mais de uma vez sem resposta do contato, até o **Número máximo de tentativas** (de `1` a `10`; a contagem zera quando o contato envia uma mensagem). Ligar **Escalonar** dobra o intervalo a cada tentativa (por exemplo, 5 min → 10 min → 20 min).

Veja mais em [Ações do fluxograma](/docs/agente-de-ia/acoes-do-fluxograma) e [Montar o fluxograma do agente](/docs/agente-de-ia/fluxograma-e-etapas).

## Variações

- como escolher a ordem em que o agente de ia faz as perguntas
- para que serve a opção tentar inferir da conversa no coletar dados
- como fazer o agente exigir data completa com dia mês e ano
- o agente pula a pergunta se o campo já estiver preenchido no contato
- como restringir a resposta do coletar dados a uma lista fixa de opções
- como configurar o repetir e o escalonar na seta sem resposta

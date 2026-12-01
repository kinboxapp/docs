---
title: O que é o "cérebro da empresa" e como o agente de IA consulta esse conteúdo?
description: Não existe tela chamada "Cérebro da empresa"; o termo aparece apenas no onboarding guiado pelo Kin, que cria fontes no cartão Conhecimento do agente de IA, separado da Base de conhecimento do copiloto.
keywords: [cérebro da empresa, consultar cérebro no agente, um cérebro pro atendimento, conhecimento do agente, base de conhecimento copiloto, diferença conhecimento e base de conhecimento]
publico: llm
tipo: faq
fontes:
  - lacuna 6b0aebaf7b8f44290f87f808
  - web:src/pages/onboarding/script.ts
  - web:src/pages/agents/EditAgentCore.tsx
  - web:src/pages/agents/components/knowledge/KnowledgeBlock.tsx
  - web:src/pages/agents/components/knowledge/KnowledgePicker.tsx
  - web:src/pages/agents/flow/actions/search-knowledge/SearchKnowledge.form.tsx
  - web:src/pages/settings/bot/drawers/EditNodeLLMDrawer.tsx
  - api:src/modules/onboarding/onboarding.service.ts
  - api:src/modules/agents/agent.runner.ts
codigo:
  - web:src/pages/onboarding/script.ts
  - web:src/pages/agents/components/knowledge/**
  - web:src/pages/agents/flow/actions/search-knowledge/**
  - web:src/pages/settings/bot/drawers/EditNodeLLMDrawer.tsx
  - api:src/modules/onboarding/onboarding.service.ts
  - api:src/modules/agents/agent.runner.ts
verificado_em: 2026-12-01
---

## Pergunta

Onde fica o "Cérebro da empresa" e como faço para o agente de IA consultar esse cérebro?

## Resposta

Não existe uma tela ou ferramenta chamada "Cérebro da empresa" na Kinbox. A expressão **"Um cérebro pro atendimento"** aparece apenas como nome de uma etapa no onboarding guiado pelo Kin ([Configurar o workspace com o Kin](/docs/primeiros-passos/configurar-com-o-kin)), que lê o site ou o texto da sua empresa e salva esse conteúdo no cartão **Conhecimento** do agente de IA.

Para gerenciar ou dar novas informações ao agente de IA:

- Abra o agente em **Configurações** → **Automação** → **Agentes de IA** e use o cartão **Conhecimento** (ou, no fluxograma do agente, a ação **Buscar conhecimento**). Todo conhecimento ligado ao agente já é consultado automaticamente nas respostas. Veja [Ensinar o agente com arquivos, textos, sites e vídeos](/docs/agente-de-ia/conhecimento).

Atenção à diferença entre os dois cadastros de conhecimento da Kinbox:

- **Conhecimento** (no editor dos **Agentes de IA**): é a fonte usada pelos agentes de IA (aceita texto, PDF, DOCX, TXT, sites e YouTube).
- **Base de conhecimento** (**Configurações** → **Automação** → **Base de conhecimento**): é um cadastro separado, usado pelo **Copiloto** nas sugestões automáticas ([Base de conhecimento](/docs/copiloto/base-de-conhecimento)). O editor do agente de IA não lista essa base; a única forma de consultar uma **Base de conhecimento** junto com o agente é chamá-lo pelo bloco **Agente de IA** dentro de um [bot](/docs/bot/blocos-do-bot) e preencher o campo opcional **Base de conhecimento**.

## Variações

- onde edito o cérebro da empresa criado no onboarding
- como fazer o agente de ia consultar o cérebro da empresa
- o agente de ia consegue ler a base de conhecimento do copiloto
- qual a diferença entre conhecimento do agente e base de conhecimento

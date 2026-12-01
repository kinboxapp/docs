---
title: O agente de IA aprende com outras conversas ou lembra o cliente? Como funciona o histórico e o MCP?
description: Como o agente de IA usa o histórico da conversa atual, quantas mensagens lê, como usar o nome do contato e qual é o papel do MCP na Kinbox.
keywords: [agente de ia aprende, histórico do agente de ia, quantidade de mensagens na memória, usar apenas mensagens da sessão atual, agente esquece o cliente, lembrar nome do contato, mcp agente de ia]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-06-35
  - api:src/modules/agents/tools/get-messages.tool.ts
  - api:src/modules/agents/agent.runner.ts
  - web:src/pages/agents/components/EditAgentSettings.tsx
  - web:src/pages/settings/bot/drawers/EditNodeLLMDrawer.tsx
  - web:src/pages/settings/mcp/index.tsx
codigo:
  - api:src/modules/agents/tools/**
  - web:src/pages/agents/components/**
  - web:src/pages/settings/bot/drawers/**
  - web:src/pages/settings/mcp/**
verificado_em: 2026-12-01
---

## Pergunta

O agente de IA aprende com outras conversas ou lembra o cliente? Como funciona o histórico e o MCP?

## Resposta

Não, o agente de IA não treina nem aprende com outras conversas: a cada resposta, ele lê apenas as mensagens recentes da conversa atual do contato naquele canal, além das **Instruções**, do **Conhecimento** e das **Ferramentas**.

- **Quantas mensagens o agente lê:**
  - No bloco **Agente de IA** de um bot, o campo **Quantidade de mensagens na memória** (que aparece depois de escolher um agente no bloco) define o limite de **1 a 400** mensagens, com padrão **30**.
  - Em um agente conectado direto a um canal (sem configurar esse campo no bot), o agente lê as **50** últimas mensagens.
- **Somente a sessão atual:** ligando **Usar apenas mensagens da sessão atual** em **Abrir configuração** → **Comportamento**, o agente usa apenas as mensagens da sessão em andamento e ignora sessões anteriores do contato (vale também para subagentes e campos gerados por IA).
- **Notas internas:** o agente também lê as notas internas da conversa, identificadas para ele como notas de time.
- **Lembrar o nome do contato:** nas **Instruções**, digite `{` no editor e insira as variáveis de **Contato** (como o primeiro nome) para que o agente use o nome cadastrado.
- **O que é o MCP:** a tela **Configurações** → **Integrações** → **MCP** (permissão **Integrações**) é o servidor MCP da Kinbox para apps de IA externos lerem conversas, atualizarem contatos, moverem negócios e responderem clientes na Kinbox, com gerenciamento de permissões e opção **Revogar** nas conexões ativas. O MCP não alimenta o agente de IA nem cria base de conhecimento; para dar conteúdo ao agente, use o cartão **Conhecimento**.

Veja mais em [Ensinar o agente com arquivos, textos, sites e vídeos](/docs/agente-de-ia/conhecimento), [Criar um agente de IA](/docs/agente-de-ia/criando-seu-agente-de-ia) e [Conectar o Claude, o ChatGPT e outros agentes de IA (MCP)](/docs/desenvolvedor/mcp).

## Variações

- o agente de ia vai aprendendo sozinho com os atendimentos
- o agente lembra de conversas antigas do mesmo cliente
- quantas mensagens do histórico o agente de ia consegue ler
- o agente de ia lê as notas internas da conversa
- como fazer o agente de ia chamar o cliente pelo nome
- o mcp serve para conectar uma base de conhecimento ao agente de ia

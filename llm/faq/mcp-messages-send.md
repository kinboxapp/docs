---
title: O que a ferramenta messages_send do MCP faz?
description: A ferramenta messages_send do MCP envia textos, mídias, reações, encaminhamentos, exclusões e novas conversas ao contato em nome do membro conectado.
keywords: [messages_send mcp, ferramentas mcp kinbox, send_text mcp, send_media mcp, start_conversation mcp, react forward delete_message mcp, enviar mensagem pelo mcp, frase rápida mcp, catalog_read quick_phrases, conversations_write nota interna]
publico: llm
tipo: faq
fontes:
  - lacuna 6b1dd707c38ba842bfc6ff39
  - api:src/modules/mcp/tools/conversations.tools.ts
codigo:
  - api:src/modules/mcp/tools/conversations.tools.ts
verificado_em: 2026-12-24
---

## Pergunta

O que a ferramenta messages_send do MCP faz?

## Resposta

A ferramenta `messages_send` do MCP envia mensagens e executa ações de envio ao contato em nome do membro que conectou a integração. Ela só aparece quando a conexão tem **Enviar mensagens aos seus clientes** ativado.

Ações disponíveis (o texto em `text` aceita até 4.000 caracteres):

| Ação | Parâmetros principais | Observações |
| --- | --- | --- |
| `send_text` | `conversationId`, `text` | Envia mensagem de texto na conversa. |
| `send_media` | `conversationId`, `mediaUrl`, `kind` (`image`, `audio`, `video` ou `document`) | `fileName` obrigatório em `document`; `caption` opcional. |
| `start_conversation` | `channelId` (WhatsApp ou SMS), `phone`, `text` ou `templateId` + `bodyFields` | `groupId` opcional (grupo de membros). Entra em fila; consulte o resultado em `conversations_read` (`send_status`). |
| `react` | `messageId`, `emoji` | Apenas WhatsApp. |
| `forward` | `messageId`, `conversationId` de destino | Encaminha a mensagem para outra conversa. |
| `delete_message` | `messageId` | Apaga para todos no WhatsApp por QR Code e no Telegram; pede confirmação. |

Detalhes importantes:

- **Frases rápidas:** `messages_send` não tem parâmetro para frase rápida. A IA lê as frases com `catalog_read` (`quick_phrases`) e envia o texto usando `send_text`.
- **Permissões do papel:** responder exige **Responder** (ou **Responder apenas conversas dele**, só nas conversas do membro); iniciar conversa exige **Iniciar chat ativo**.
- **Nota interna e agendamento:** ficam na ferramenta `conversations_write`, não em `messages_send`.

Para limites, janela de 24 horas, conversas resolvidas há mais de 30 dias e erros, veja [Conectar o Claude, o ChatGPT e outros agentes de IA (MCP)](/docs/desenvolvedor/mcp).

## Variações

- quais ações a tool messages_send do mcp da kinbox suporta
- por que a ferramenta messages_send não aparece no meu mcp
- como iniciar conversa ativa pelo mcp da kinbox
- como enviar mídia ou documento com messages_send no mcp
- dá para enviar frase rápida usando messages_send no mcp
- onde conferir se start_conversation do mcp foi entregue
- qual ferramenta do mcp cria nota interna ou agenda mensagem

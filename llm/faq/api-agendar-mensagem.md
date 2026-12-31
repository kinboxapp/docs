---
title: Dá para agendar uma mensagem pela API pública?
description: Sim, informe executeAt em formato ISO 8601 com fuso horário em POST /v1/messages/send; não há rota pública para listar, editar ou cancelar o agendamento.
keywords: [agendar mensagem api pública, executeAt post v1 messages send, programar envio mensagem api kinbox, cancelar mensagem agendada api, get v1 messages queue status, externalId evitar duplicidade mensagem, agendar mensagem mcp conversations_write, kinboxjs enviar agendar mensagem plugin, janela 24 horas mensagem agendada whatsapp oficial]
publico: llm
tipo: faq
fontes:
  - lacuna 6b2c1c5a276067775b85e283
  - api:src/modules/messages/v1/messages.public.dto.ts
  - api:src/modules/messages/v1/messages.public.service.ts
  - api:src/modules/mcp/tools/conversations.tools.ts
  - api-v0:server/services/IntegrationCallMessageService.js
codigo:
  - api:src/modules/messages/v1/**
  - api:src/modules/mcp/tools/conversations.tools.ts
  - api-v0:server/services/IntegrationCallMessageService.js
verificado_em: 2026-12-31
---

## Pergunta

Dá para agendar uma mensagem pela API pública?

## Resposta

Sim. Informe o campo `executeAt` em data e hora ISO 8601 com fuso horário (`Z` ou `-03:00`) em `POST /v1/messages/send` ([Enviar mensagem](/api-reference/messages/send-a-message)). Sem `executeAt` ou com data passada, a mensagem entra na fila para envio imediato. Não existe uma rota própria só para agendamento.

```json
{
  "channelId": 103,
  "to": "5511900000001",
  "message": "Olá, lembrete do seu horário.",
  "executeAt": "2027-01-15T09:00:00-03:00"
}
```

- **Token e destinatário:** exige token com escopo **Enviar mensagens ao cliente final** ([Criar um token de API](/docs/desenvolvedor/tokens-de-api)). O envio usa `channelId` e `to` (telefone), não o ID da conversa.
- **Fila e status:** a fila é verificada a cada 30 segundos, com até 10 mensagens por canal por ciclo, então o envio pode sair um pouco após a hora marcada. A resposta traz `id`; consulte o andamento em `GET /v1/messages/queue/{id}` ([Consultar status na fila](/api-reference/messages/retrieve-queued-message-status)), que retorna `waiting`, `executed` ou `error`.
- **Limitações:** não há rota pública para listar, editar ou cancelar uma mensagem agendada assim. Use `externalId` para evitar duplicidade (valor repetido retorna HTTP 409). No WhatsApp oficial, vale a janela de 24 horas no momento do envio; fora dela, envie `template`.
- **Outras formas:** na conversa, use **Agendar mensagem** ([Agendar mensagem](/docs/conversas/agendar-mensagem)). Pelo MCP, use `conversations_write` com `schedule` para agendar numa conversa, e `edit_schedule` ou `cancel_schedule` para mudar ou cancelar esse agendamento ([MCP](/docs/desenvolvedor/mcp)).
- **Plugins:** a biblioteca `kinboxjs.js` não tem função para enviar ou agendar mensagens nem criar nota interna. O plugin pode chamar o seu próprio servidor, e o servidor usa a API pública — nunca coloque o token de API no código da página do plugin ([Criando plugin de integração](/docs/desenvolvedor/criando-plugin-integracao)).

## Variações

- como programar o envio de uma mensagem pela api da kinbox
- qual formato de data e hora usar no campo executeat de post v1 messages send
- consigo cancelar ou editar uma mensagem agendada pela api pública
- como acompanhar se uma mensagem agendada na api já foi enviada
- por que a mensagem agendada pela api saiu alguns segundos depois do horário
- como agendar e cancelar mensagens usando o mcp da kinbox
- um plugin com kinboxjs consegue agendar ou enviar mensagem direto

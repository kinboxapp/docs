---
title: "O que é o erro 131000 (OAuthException) ao enviar mensagens?"
description: O erro 131000 costuma indicar instabilidade momentânea na Meta, mas também pode estar ligado a permissões do canal oficial; aguarde alguns minutos e, se persistir, reconecte o canal.
keywords: [erro 131000, "131000", "131016", oauthexception, meta instável, erro ao enviar mensagem whatsapp oficial, oauthexception 131000]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-29
  - api:src/modules/whatsapp-api/utils/meta-graph-error.mapper.ts
  - api-v0:server/controllers/WbaCloudController.js
  - web:src/pages/inbox/Message.tsx
codigo:
  - web:src/pages/settings/channels/whatsappCloud/**
  - web:src/pages/settings/channels/whatsapp/embed/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
  - api:src/modules/whatsapp-api/utils/meta-graph-error.mapper.ts
  - web:src/pages/inbox/Message.tsx
verificado_em: 2026-12-01
---

## Pergunta

O que é o erro 131000 (OAuthException) ao enviar mensagens?

## Resposta

No **WhatsApp oficial**, o código `131000` (assim como o `131016`) costuma ocorrer por uma instabilidade momentânea na Meta, mas também pode aparecer por falta de permissão na conta conectada.

Como o erro aparece na Kinbox (apenas no WhatsApp oficial):

- **Na conversa da Caixa de entrada:** a mensagem fica com ícone de alerta e o motivo aparece sem tradução no formato `(131000 OAuthException) detalhe` ao passar o mouse sobre o ícone.
- **Na API pública e nas telas de template:** quando a Meta retorna erro HTTP 500 ou superior (ou não responde), os códigos `131000` e `131016` são traduzidos como `"A Meta está instável no momento. Tente novamente em alguns minutos."`.

**O que fazer:**

1. Aguarde alguns minutos e tente enviar a mensagem novamente (em casos recentes, tratava-se de instabilidade momentânea da Meta).
2. Se o erro continuar, reconecte o mesmo número pelo botão **Conectar WhatsApp** em **Configurações** → **Chat** → **Canais** → **Novo canal** → **WhatsApp** → **API Oficial**, no mesmo modo em que o canal estava (padrão ou coexistência), concedendo todas as permissões pedidas na janela da Meta. A reconexão exige ser proprietário do workspace ou ter a permissão **Gerenciar Canais** (sem a restrição **Somente pode dar manutenção simples em canais**) e reaproveita o canal e as conversas.

Veja também [Problemas ao conectar ou enviar pelo WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/problemas-comuns).

## Variações

- apareceu 131000 oauthexception ao enviar mensagem no whatsapp oficial
- o que significa o código de erro 131000 da meta
- minhas mensagens no whatsapp oficial estão falhando com oauthexception
- erro 131016 na api oficial do whatsapp
- como resolver o erro 131000 no envio de mensagens da kinbox

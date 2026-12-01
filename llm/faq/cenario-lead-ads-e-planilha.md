---
title: Posso receber leads do formulário da Meta ou da planilha Google por cenário?
description: Por que não existe gatilho nativo para formulários da Meta (Lead Ads) nem para planilhas Google nos cenários e como integrar usando o gatilho Webhook recebido.
keywords: [lead ads cenário, formulário facebook cenário, planilha google cenário, google sheets cenário, integrar formulário meta kinbox, webhook recebido leads, contato duplicado webhook, lead sem telefone cenário]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-17
  - api:src/modules/webhooks/inbound.controller.ts
  - api:src/modules/webhooks/webhooks.service.ts
  - api:src/modules/workflows/entities/contact/contact.workflow.ts
  - api:src/modules/workflows/entities/deal/deal.workflow.ts
  - api:src/modules/workflows/entities/conversation/conversation.workflow.ts
codigo:
  - web:src/pages/settings/workflows/**
  - api:workflows/**
verificado_em: 2026-12-01
---

## Pergunta

Posso receber leads do formulário da Meta ou da planilha Google por cenário?

## Resposta

Não existe gatilho nativo para formulários da Meta (Lead Ads) nem para planilhas do Google nos cenários da Kinbox; o contorno é usar uma ferramenta externa ou um script próprio para enviar cada lead em JSON para o **Endereço Url** do gatilho **Webhook recebido**.

Os gatilhos disponíveis nos cenários são apenas **Webhook recebido**, **Mensagem de campanha enviada**, **Nova Sessão** e **Agendamento cíclico**.

**Como montar o contorno com Webhook recebido:**

1. Crie um cenário com o gatilho **Webhook recebido**, determine a estrutura com uma amostra em JSON e mapeie os campos recebidos em `{...}` (`$.campo do Webhook`).
2. Configure a planilha ou ferramenta externa para chamar o **Endereço Url** a cada novo lead. O endereço é público (sem token), aceita POST, PUT, PATCH, DELETE e GET (GET envia apenas parâmetros de query) e responde `success: true` quando o cenário está ligado e publicado.
3. Monte **um passo por ação** — por exemplo, **Criar contato** e depois **Criar negócio**.
   - **Criar negócio** nunca deduplica (cada execução cria uma negociação nova) e exige nome do negócio ou contato (`"Necessário informar nome do negócio ou contato."`).
   - **Buscar negócio** só funciona se houver ID, contato ou conversa (`"Necessário informar id ou contato ou conversa para buscar negócio."`).
4. Mantenha o cenário **ligado e publicado**.

**Cuidados com telefone e campos ausentes:**

- **Evite duplicar contatos:** envie o telefone apenas com dígitos (sem `+` na frente). **Criar contato** descarta campos vazios e reaproveita um contato existente com o mesmo telefone (com ou sem DDI `55`, com ou sem o 9º dígito), mas números enviados com `+` podem não ser reconhecidos como o mesmo contato.
- **Lead sem telefone:** **Buscar contato** sem ID, celular nem e-mail falha com `"Necessário informar id, número de telefone ou email para buscar contato."`; **Criar contato** cria o contato sem telefone; **Criar conversa** falha com `"Erro ao criar conversa."` (segue por **Em caso de falha** se estiver ligada; senão a execução falha).
- **Campo ausente no JSON:** uma variável que aponta para um campo que não veio no envio resolve para vazio, sem erro.

Veja [Receber dados de um formulário ou outro sistema por webhook](/docs/cenarios/integrar-via-webhook-com-cenarios).

## Variações

- integrar formulário do facebook ads direto na kinbox
- conectar google sheets nos cenários da kinbox
- receber leads do meta lead ads automaticamente
- existe gatilho nativo de planilha do google nos cenários
- como enviar linhas novas de uma planilha para um cenário
- lead sem whatsapp ou sem telefone dá erro no cenário

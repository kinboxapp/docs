---
title: A Kinbox tem webhook de mensagens e eventos? Que dados ela envia ao meu sistema?
description: Não há webhook de saída para cadastrar; para enviar dados de nova sessão, anúncio ou mensagem ao seu sistema use o bloco Chamar endpoint do bot ou um cenário com o gatilho Nova Sessão.
keywords: [webhook kinbox, webhook nova sessão, webhook mensagem recebida, evento nova sessão, enviar dados do anúncio para meu sistema, ctwa_clid webhook, source_id, referral, timeoutSeconds, chamar endpoint, requisição http cenário, histórico de conversa por api]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-10-07
  - web:src/pages/settings/integrations/index.tsx
  - web:src/pages/settings/bot/drawers/EditNodeIntegrationDrawer.tsx
  - web:src/pages/settings/workflows/actions/workflow.triggers.defs.ts
  - web:src/pages/settings/workflows/entities/conversation/conversation.workflow.def.tsx
  - api:src/modules/flow-validation/node-reference/bot.reference.ts
  - api:src/modules/messages/v1/conversations-messages.public.controller.ts
  - api-v0:server/modules/chat/botFlowV2.js
codigo:
  - web:src/pages/settings/integrations/index.tsx
  - web:src/pages/settings/bot/drawers/EditNodeIntegrationDrawer.tsx
  - web:src/pages/settings/workflows/**
  - api:src/modules/workflows/**
  - api:src/modules/messages/v1/**
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/chat/auxiliary/parser.js
verificado_em: 2026-12-01
---

## Pergunta

A Kinbox tem webhook de saída (para nova sessão ou mensagem recebida) e quais dados ela envia ao meu sistema?

## Resposta

Não existe webhook de saída nativo para cadastrar na Kinbox: não há tela para isso em **Configurações** → **Integrações**, e a plataforma não avisa seu sistema automaticamente a cada mensagem recebida.

Para enviar dados da Kinbox ao seu sistema, use uma das alternativas abaixo:

1. **Bloco Integração do bot (Chamar endpoint):** em **Configurações** → **Automação** → **Bot**, adicione o bloco **Integração** e escolha **Chamar endpoint** em **Tipo de integração** (veja [Chamar um sistema externo no bot](/docs/bot/integracoes-do-bot)). No editor **Json**, configure `url` (obrigatória), `method` (padrão `get`), `headers`, `body`, `params`, `mapReturnToCustomField` e `timeoutSeconds` (tempo máximo de espera em segundos; sem ele, não há limite definido pela Kinbox). Variáveis `{{...}}` são substituídas antes do envio. Se o seu sistema responder com `text`, o bot envia esse texto ao contato; `userProps` grava propriedades no contato. Em caso de erro ou tempo esgotado, o fluxo segue pela única saída do bloco sem aviso na conversa. O bloco roda toda vez que o fluxo passa por ele; para vários envios no mesmo fluxo, use um bloco para cada envio.
2. **Cenário com Nova Sessão + Requisição HTTP:** em **Configurações** → **Cenários**, crie um cenário com o gatilho **Nova Sessão** (categoria **Conversa**, com filtro opcional de **Canais**) e o passo **Requisição HTTP** (veja [Gatilhos e ações de cenários](/docs/cenarios/gatilhos-e-acoes) e [Criar um cenário](/docs/cenarios/criar-um-cenario)). Também existe o gatilho **Conversa resolvida** (além de **Mensagem de campanha enviada**, **Agendamento cíclico** e **Webhook recebido**, que é apenas de entrada).
   - **Quando dispara:** **Nova Sessão** dispara sempre que o contato manda mensagem e abre um atendimento novo (sessão), não só no primeiro contato. Não dispara para sessão aberta por API, campanha ou conversa ativa.
   - **Nova sessão × nova conversa:** conversa é a troca de mensagens com um contato em um canal; sessão é cada atendimento aberto dentro dessa conversa.
   - **Dados entregues em Conversa #trigger:**

     | Dado | O que traz |
     | --- | --- |
     | **ID da sessão**, **Protocolo**, **Atribuído**, **Grupo**, **Canal** | Identificação e roteamento da sessão. |
     | **Veio de anúncio Meta** e **ID do anúncio Meta** | Indica origem de anúncio e traz o `source_id` do anúncio. |
     | `$json` → `referral` | Presente apenas quando a conversa veio de anúncio: traz `ctwa_clid` (não há variável própria fora de `$json`), `headline`, `body`, `source_id`, `source_url`, `source_type`, `media_type`, `image_url`, `video_url`, `thumbnail_url` e parâmetros `utm_*`. |

3. **Canal customizado:** em integrações de canal próprio, a Kinbox envia ao endereço configurado as respostas dos membros e o evento de resolução da conversa (veja [Integrar seu sistema como canal customizado (API)](/docs/desenvolvedor/criando-canal-customizado)).

**Histórico de conversa:** o histórico não sai por webhook. Pela API pública, consulte `GET /v1/conversations/{id}/messages` (`{id}` = ID da conversa), com os parâmetros `limit` (1 a 100, padrão 20), `cursor`, `order` (`asc` ou `desc`), `created_at_from` e `created_at_to` — veja [Listar mensagens da conversa](/api-reference/messages/list-conversation-messages). A chamada exige token com permissão de leitura (`read`) e que o papel de quem criou o token não tenha restrição de leitura de conversas. Para baixar conversas pela tela, use a ação em lote **Exportar conversas** (até 93 dias e 10.000 conversas; veja [Ações em lote e exportar conversas](/docs/conversas/acoes-em-lote-e-exportar)).

**Escopos de token:** não existe escopo "v3" nos tokens de API; os escopos são `read`, `write`, `send` (e `partner` no MCP), e o **Token v0** vale apenas para canal customizado e continuar bot por webhook (veja [Criar um token de API](/docs/desenvolvedor/tokens-de-api)).

## Variações

- como configurar webhook de nova sessão
- o webhook envia o texto da mensagem do lead
- como pegar o ctwa_clid do anúncio
- webhook quando o operador responde
- enviar dados do anúncio para meu crm
- evento nova sessão é o primeiro contato?

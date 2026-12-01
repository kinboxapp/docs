---
title: "Lojas virtuais, carrinho abandonado e Tiny ERP: o que a Kinbox faz e o que depende de webhook"
description: A Kinbox não tem app nativo para plataformas de loja virtual nem recurso pronto de carrinho abandonado; eventos de loja entram via webhook em Cenários e o app Tiny ERP consulta e cria clientes.
keywords: [shopify, yampi, tiny erp, carrinho abandonado, pedido de venda, loja virtual, integrar loja, webhook da loja, nuvemshop, woocommerce]
publico: llm
tipo: referencia
fontes:
  - lacuna suporte-10-18
  - web:src/pages/settings/integrations/Apps.tsx
  - web:src/pages/settings/workflows/actions/workflow.triggers.defs.ts
  - web:src/pages/settings/integrations/EditTinyErp.tsx
  - web:src/components-old/chat/side/integrationApps/TinyErpApp/Service.ts
  - api-v0:server/auxiliary/BotIntegrations.js
codigo:
  - web:src/pages/settings/integrations/Apps.tsx
  - web:src/pages/settings/workflows/**
  - web:src/components-old/chat/side/integrationApps/TinyErpApp/**
  - api-v0:server/auxiliary/BotIntegrations.js
verificado_em: 2026-12-01
---

## Quais lojas têm integração pronta

A lista de apps nativos em **Configurações** → **Integrações** → **Apps** não inclui Shopify, Yampi, VTEX, Nuvemshop, WooCommerce nem Loja Integrada. Para ver os apps prontos disponíveis, acesse [Integrações: visão geral](/docs/integracoes/visao-geral).

## Receber eventos da loja com um cenário

Para receber eventos de uma loja virtual (como Shopify ou outra plataforma que consiga enviar webhooks), monte um fluxo em **Configurações** → **Cenários** com o gatilho **Webhook recebido** (veja [Integrar via webhook com cenários](/docs/cenarios/integrar-via-webhook-com-cenarios)):

- Copie o **Endereço Url** do gatilho para configurar o webhook na loja e clique em **Determinar estrutura** para mapear os campos recebidos (a tela abre a janela "Webhook de Recebimento" com "Aguardando recebimento de dados...").
- Combine com ações como **Buscar conversa**, **Criar conversa**, **Enviar mensagem** (com **Canal**, **Modelo de mensagem** ou **Texto livre**), **Atraso**, **Decisão** e **Requisição HTTP**.
- Em canais de **WhatsApp oficial**, fora da janela de 24 horas o envio deve usar **Modelo de mensagem** (template aprovado).

## Carrinho abandonado

Não existe recurso pronto, gatilho nem ação nativa de carrinho abandonado de loja na Kinbox. Se a sua plataforma de e-commerce enviar um webhook quando um carrinho é abandonado, você pode montar o fluxo em **Configurações** → **Cenários** com o gatilho **Webhook recebido** descrito acima.

## Tiny ERP

O app nativo **Tiny ERP** (**Configurações** → **Integrações** → **Apps**, configurado com **Token**) funciona como quadro na conversa para consultar o contato e criar cliente no Tiny ERP; ele não lista nem cria pedidos de venda (veja [Integrar com o Tiny ERP](/docs/integracoes/tiny-erp)).

O bot não possui ação pronta do Tiny ERP nem de pedido de venda. Para consultar ou criar pedidos pela API do Tiny ERP, o contorno é usar **Chamar endpoint** no [bot](/docs/bot/integracoes-do-bot) ou **Requisição HTTP** em [Cenários](/docs/cenarios/criar-um-cenario) apontando para a API do Tiny ERP, com configuração a cargo de quem integra.

## Outras ações do bot ligadas a loja

No bloco **Integração** do bot existem duas ações prontas voltadas a loja: **Busca produtos em estoque no ShopSystem** e **Calcular frete no Melhor Envio**.

---
title: Contato bloqueado ainda recebe campanha por planilha?
description: Bloquear um contato na Kinbox não tira o número de uma lista de campanha enviada por planilha; revise a lista antes de enviar.
keywords: [contato bloqueado campanha, bloqueei o contato e ele recebeu o disparo, campanha para número bloqueado, bloqueio não impede disparo, remover bloqueados da planilha]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-09-37
  - api-v0:server/controllers/CampaignController.js
  - api-v0:server/controllers/CallController.js
codigo:
  - api-v0:server/controllers/CampaignController.js
  - web:src/pages/crm/campaigns/AddCampaign/**
verificado_em: 2026-12-01
---

## Pergunta

Contato bloqueado ainda recebe campanha por planilha?

## Resposta

Sim: bloquear o contato na Kinbox não o retira de uma lista enviada por planilha.

Bloquear um contato marca o cadastro como bloqueado na Kinbox (e, no WhatsApp, aciona o bloqueio no canal), mas o número continua na lista da campanha. Antes de criar a campanha por **Upload**, revise a planilha e remova manualmente os contatos bloqueados.

Veja [Criar uma campanha](/docs/campanhas/campanhas-no-kinbox) e [Gerenciar conversas](/docs/conversas/gerenciar-conversas).

## Variações

- bloqueei um contato e ele recebeu a campanha
- contato bloqueado recebe disparo em massa por planilha
- preciso tirar números bloqueados do csv da campanha
- bloquear o contato na kinbox impede ele de receber campanhas
- campanha por upload envia para quem está bloqueado
- como evitar enviar campanha para contato bloqueado

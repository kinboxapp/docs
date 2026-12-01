---
title: Os grupos de WhatsApp aparecem na Kinbox?
description: Por padrão a Kinbox ignora mensagens de grupo; para atender grupos no WhatsApp por QR Code, ative e selecione os grupos em Permitir Grupos de WhatsApp na tela do canal.
keywords: [grupos whatsapp, permitir grupos de whatsapp, mensagens de grupo, atender grupo na kinbox, lista de grupos vazia, grupo não aparece, grupo duplicado, ver participantes do grupo, criar grupo pela kinbox, adicionar número ao grupo, atendimento em grupo]
publico: llm
tipo: faq
fontes:
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/WhatsappGroups.tsx
  - api-v0:server/modules
  - api-v0:server/controllers
  - lacuna suporte-03-10
  - lacuna suporte-03-22
codigo:
  - web:src/pages/settings/channels/whatsapp/**
  - api-v0:server/controllers/**
  - api-v0:server/modules/**
  - api-v0:server/controllers/IntegrationsController.js
  - web:src/pages/settings/channels/warmbox/**
  - web:src/pages/settings/channels/index.tsx
verificado_em: 2026-11-26
---

## Pergunta

Os grupos de WhatsApp aparecem na Kinbox?

## Resposta

Só se você ativar e selecionar cada grupo: por padrão, a Kinbox ignora todas as mensagens de grupo de WhatsApp.

No canal de WhatsApp por QR Code, abra o canal em **Configurações** → **Chat** → **Canais**, ative **Permitir Grupos de WhatsApp** e marque os grupos que você quer ler e responder pela Kinbox (no WhatsApp oficial não existe opção de grupos). A lista de grupos vem do WhatsApp do número e aparece vazia se o canal estiver desconectado.

Nas conversas de grupo, o contato é o próprio grupo (sem número de telefone), quem escreveu aparece identificado na mensagem, você pode mencionar participantes com `@` (participante com número ocultado pelo WhatsApp aparece como "Participante"; na lista para mencionar, com mais de um nessa situação, ganha os últimos 4 dígitos do identificador) e não há tiques de entrega/leitura. Veja mais em [Configurações do WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/configuracoes) e [O que funciona e o que não funciona no WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/o-que-funciona).

### Problemas comuns com grupos

- O número do canal precisa participar do grupo no WhatsApp.
- A lista de grupos em **Permitir Grupos de WhatsApp** vem do WhatsApp do número e fica vazia com o canal fora do ar.
- Só entram mensagens de grupos marcados; mensagens que chegaram antes de marcar o grupo não voltam depois.
- Marcar o grupo não cria a conversa na hora: a conversa aparece quando chega a primeira mensagem no grupo depois de marcado.
- Um grupo marcado em dois canais gera duas conversas (uma em cada canal). Para não duplicar, deixe o grupo marcado em apenas um canal.
- Depois de passar um canal da **Clássica** para a **Express**, os grupos já marcados continuam funcionando.
- Em geral, um grupo novo costuma levar de alguns minutos a cerca de 1 hora para aparecer na lista; mandar uma mensagem no grupo pelo celular ajuda a sincronizar. Se um grupo falhar, costuma ajudar desmarcar o grupo e clicar em **Salvar**, usar **Reiniciar canal**, marcar o grupo de novo e clicar em **Salvar**.

### O que dá para fazer com grupos

- Grupos funcionam apenas no WhatsApp por QR Code (no WhatsApp oficial não existe opção de grupos).
- Não existe tela de participantes na Kinbox: os participantes aparecem na lista para mencionar com `@`, e quem escreveu aparece identificado em cada mensagem.
- Não existe criar grupo nem adicionar o número a um grupo pela Kinbox: faça isso no WhatsApp do celular e depois marque o grupo no canal.
- A conversa de grupo funciona como qualquer outra conversa do canal na **Caixa de entrada**.
- Para um bot responder em grupos, ligue **Atende grupos do WhatsApp** no bot (veja [Bot: como funciona e quando inicia](/docs/bot/visao-geral)).
- Em geral, colocar o número conectado por QR Code em muitos grupos aumenta o risco de bloqueio pelo WhatsApp.

## Variações

- como ativar grupos do whatsapp na kinbox
- as mensagens dos meus grupos não estão caindo na kinbox
- por que a lista de grupos do whatsapp aparece vazia
- dá para responder grupo de whatsapp pela kinbox
- consigo mencionar pessoas com arroba em grupo pela kinbox
- grupos funcionam no whatsapp oficial da kinbox
- o grupo que adicionei não aparece na kinbox
- dá para criar grupo de whatsapp pela kinbox
- consigo ver os participantes do grupo
- por que o grupo aparece duplicado

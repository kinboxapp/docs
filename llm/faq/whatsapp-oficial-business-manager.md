---
title: "Como acesso, crio ou descubro o portfólio empresarial (Business Manager) da Meta do meu canal?"
description: A Kinbox não exibe qual portfólio empresarial da Meta o canal oficial usa; a criação, consulta e liberação de acesso acontecem diretamente na Meta.
keywords: [portfólio empresarial, business manager, bm meta, descobrir bm do whatsapp, criar business manager, dar acesso portfólio meta, pessoas business manager, qual bm está meu número]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-19
  - api-v0:server/controllers/WbaCloudController.js
  - web:src/pages/settings/channels/whatsappCloud/EditWhatsappCloud.tsx
  - web:src/pages/settings/channels/whatsapp/embed/AddWhatsappEmbedded.tsx
codigo:
  - web:src/pages/settings/channels/whatsappCloud/**
  - web:src/pages/settings/channels/whatsapp/embed/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
verificado_em: 2026-12-01
---

## Pergunta

Como acesso, crio ou descubro o portfólio empresarial (Business Manager) da Meta do meu canal?

## Resposta

No **WhatsApp oficial**, a Kinbox não mostra qual portfólio empresarial (antes chamado Business Manager ou BM) está ligado ao canal: a Kinbox guarda apenas a conta do WhatsApp Business, o identificador do número e o nome verificado, sem exibir o portfólio em nenhuma tela. A criação, consulta e gestão de acessos do portfólio acontecem diretamente na Meta (as telas e exigências da Meta podem mudar).

- **Como criar um portfólio empresarial:** segundo a Meta e orientação de suporte, acesse `business.facebook.com` com um perfil pessoal do Facebook e informe o nome da empresa, o seu nome e um e-mail comercial.
- **Como descobrir em qual portfólio o número está:** confira diretamente na Meta, na conta do WhatsApp Business associada ao número. Quem administra a conta na Meta ou quem conectou o canal consegue visualizar o portfólio na janela da Meta.
- **Como dar acesso a outra pessoa:** segundo orientação de suporte, convide a pessoa na seção **Pessoas** do portfólio empresarial na Meta; um administrador do portfólio precisa aprovar o acesso. Para conectar números na Kinbox, ter acesso ao portfólio na Meta já permite concluir o processo (além da permissão **Gerenciar Canais** ou ser proprietário do workspace na Kinbox).
- **Permissões pedidas ao conectar:** na janela da Meta, a Kinbox solicita permissão para gerenciar a conta do WhatsApp Business, enviar mensagens e acessar a empresa (portfólio).

Veja mais em [Antes de conectar o WhatsApp oficial](/docs/canais/requisitos-para-se-ter-uma-api-oficial) e [Conectar o WhatsApp oficial](/docs/canais/whatsapp-api-oficial-padrao).

## Variações

- onde vejo qual business manager está conectado ao meu whatsapp na kinbox
- como criar um portfólio empresarial na meta para usar o whatsapp oficial
- não sei em qual bm está meu número do whatsapp oficial, como descubro
- como dar acesso no business manager para outro funcionário conectar o whatsapp
- a kinbox mostra o id do portfólio empresarial do canal oficial
- quais permissões do business manager preciso aceitar ao conectar na kinbox

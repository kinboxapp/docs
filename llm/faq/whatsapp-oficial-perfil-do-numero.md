---
title: Como troco o nome, a foto ou a descrição do número oficial?
description: A Kinbox não altera nome de exibição, foto nem descrição do perfil do WhatsApp oficial; essas mudanças precisam ser feitas diretamente na Meta.
keywords: [trocar foto whatsapp oficial, mudar nome whatsapp oficial, alterar perfil whatsapp, foto de perfil api oficial, descrição do canal, nome de exibição, "131037", erro 131037, nome em análise, nome de exibição pendente, canal só recebe]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-42
  - web:src/pages/settings/channels/whatsappCloud/EditWhatsappCloud.tsx
  - api-v0:server/controllers/WbaCloudController.js
codigo:
  - web:src/pages/settings/channels/whatsappCloud/**
  - web:src/pages/settings/channels/index.tsx
  - web:src/pages/settings/channels/whatsapp/ForwardZapModal.tsx
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/controllers/IntegrationsController.js
verificado_em: 2026-11-26
---

## Pergunta

Como troco o nome, a foto ou a descrição do número oficial?

## Resposta

A Kinbox não permite alterar o nome de exibição, a foto nem a descrição do perfil do seu número no WhatsApp oficial.

O campo **Descrição** nas configurações do canal serve apenas como o nome interno do canal dentro da Kinbox: ele nasce preenchido com o nome verificado na Meta, mas editá-lo não muda nada no WhatsApp. A Kinbox também não mostra o status de aprovação do nome de exibição na Meta. Para trocar nome, foto ou descrição vistos pelos contatos, faça a alteração diretamente na Meta (consulte o status do nome e a verificação da empresa no WhatsApp Manager).

Segundo orientação de suporte (as regras e prazos são da Meta e podem mudar):

- **Prazo de atualização:** a troca da foto de perfil costuma atualizar na hora, enquanto a aprovação do nome de exibição na Meta costuma levar cerca de 24 horas, podendo chegar a até 48 horas.
- **Erro `131037` e canal que só recebe:** na conversa da **Caixa de entrada**, o erro `131037` aparece sem tradução no ícone de alerta da mensagem. Ele costuma ocorrer quando o nome de exibição está pendente ou reprovado na Meta — nessa situação, a Meta recusa o envio de mensagens, mas o canal continua recebendo mensagens normalmente. Evite nomes genéricos (por exemplo, "comércio").

Veja mais em [Configurações do WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/configuracoes).

## Variações

- onde mudo a foto de perfil do whatsapp oficial na kinbox
- mudei a descrição do canal mas o nome no whatsapp não mudou
- como editar o recado e a imagem do número da api oficial
- dá para trocar o nome de exibição do whatsapp oficial pela kinbox
- alterei o nome do canal na kinbox e os clientes continuam vendo o nome antigo
- o que significa o erro 131037 no whatsapp oficial
- meu nome de exibição está em análise na meta e o canal só recebe mensagens
- quanto tempo demora para aprovar o nome de exibição no whatsapp oficial

---
title: Como trago meu número oficial de outro provedor?
description: Conecte o número pelo caminho padrão da API Oficial escolhendo a conta e o número na janela da Meta; conversas antigas do outro provedor não são importadas.
keywords: [migrar número oficial, trocar de provedor, trazer número de outra plataforma, portabilidade whatsapp oficial, migração api oficial, mais de um app conectado, migrar do app whatsapp, whatsapp business para api oficial, excluir conta app whatsapp, número fora do whatsapp]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-14
  - lacuna suporte-02-17
  - web:src/pages/settings/channels/AddChannelWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/embed/AddWhatsappEmbedded.tsx
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
codigo:
  - web:src/pages/settings/channels/AddChannel.tsx
  - web:src/pages/settings/channels/AddChannelWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/embed/**
  - web:src/pages/settings/channels/whatsappCloud/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
  - api-v0:server/routes/IntegrationsApiRoutes.js
verificado_em: 2026-11-26
---

## Pergunta

Como trago meu número oficial de outro provedor?

## Resposta

A Kinbox não tem uma tela própria de migração: o número entra pelo mesmo caminho de uma conexão nova, em **Configurações** → **Chat** → **Canais** → **Novo canal** → **WhatsApp** → **API Oficial**, clicando em **Conectar WhatsApp** e escolhendo a conta do WhatsApp Business e o número na janela da Meta.

Alguns pontos importantes ao trazer um número de outra plataforma para o **WhatsApp oficial**:

- Segundo a Meta e orientação de suporte, um número só pode estar ativo em uma plataforma do WhatsApp oficial por vez; se permanecer em duas ao mesmo tempo, uma delas pode cair (regras da Meta podem mudar). Antes de conectar na Kinbox, remova o número (ou exclua o app privado e a conta, conforme a plataforma anterior) no provedor antigo e depois faça a conexão normalmente pela janela da Meta.
- A Kinbox não confere antes se o número ainda está ligado a outra plataforma: se a Meta recusar a conexão, a tela mostra o texto fixo `"Erro ao conectar canal de WhatsApp."` junto com o motivo devolvido pela Meta.
- Se o outro provedor continuar ligado à mesma conta do WhatsApp Business, o painel do canal na Kinbox pode mostrar o aviso `"Canal com mais de um App conectado. Uma ação é necessária para evitar indisponibilidade do canal."`. Remova o acesso da outra plataforma à conta. O aviso sumir (ou não aparecer) não prova que só a Kinbox ficou ligada: confira na Meta qual integração ficou e teste o recebimento mandando uma mensagem de outro celular para o número.
- Se a Meta recusar o registro do número durante a conexão, a Kinbox exibe o erro na tela; nesse caso, fale com o suporte.
- Em canais de coexistência, segundo orientação de suporte, é preciso aguardar o fim de eventuais restrições da Meta.
- Conversas antigas mantidas no outro provedor não vêm para a Kinbox.

### Número que está no app WhatsApp ou WhatsApp Business

- **Para usar no modo padrão (só na Kinbox):** segundo orientação de suporte, faça backup das conversas no celular, exclua a conta do número no app WhatsApp ou WhatsApp Business, aguarde alguns minutos e conecte o número pela janela da Meta (em **Configurações** → **Chat** → **Canais** → **Novo canal** → **WhatsApp** → **API Oficial**, exige permissão **Gerenciar Canais** ou ser proprietário do workspace). O chip continua no telefone apenas para receber o código de verificação por ligação ou SMS. Ao migrar do WhatsApp Business para o WhatsApp oficial, o número é tratado como novo e pode aparecer como fora do WhatsApp no celular de alguns contatos; excluir a conversa e o contato no celular costuma resolver.
- **Alternativa sem apagar a conta no app:** use o modo de coexistência para manter o número no app WhatsApp Business e na Kinbox ao mesmo tempo (veja [Usar o mesmo número no app WhatsApp Business e na Kinbox (coexistência)](/docs/canais/whatsapp-api-oficial-coexistente)).
- **Histórico de conversas:** conversas antigas do app não vêm para a Kinbox (nem no modo padrão nem na coexistência).

Veja mais em [Antes de conectar o WhatsApp oficial](/docs/canais/requisitos-para-se-ter-uma-api-oficial), [Conectar o WhatsApp oficial](/docs/canais/whatsapp-api-oficial-padrao) e [Problemas ao conectar ou enviar pelo WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/problemas-comuns).

## Variações

- já uso a api oficial em outra ferramenta, como migro para a kinbox
- dá para transferir meu número do whatsapp oficial para a kinbox
- se eu trouxer meu número de outro sistema as conversas antigas vêm junto
- como conectar na kinbox um número que já estava em outro provedor de whatsapp
- mudei de plataforma e apareceu aviso de mais de um app conectado
- como migrar um número que está no app whatsapp business para o whatsapp oficial
- preciso apagar a conta do app whatsapp para conectar na api oficial padrão
- depois de migrar do app whatsapp business o número aparece fora do whatsapp no celular

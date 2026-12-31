---
title: Posso trocar o número do WhatsApp por QR Code para o oficial (ou o contrário) sem perder as conversas?
description: Sim, dá para trocar entre WhatsApp por QR Code e WhatsApp oficial sem perder as conversas na Kinbox, conectando o outro tipo de canal e usando Migrar conversas quando necessário.
keywords: [trocar whatsapp qr code para oficial, migrar whatsapp oficial para qr code, mudar tipo de canal whatsapp, migrar conversas whatsapp, perder conversas ao trocar whatsapp, reaproveitar canal whatsapp express, excluir canal apaga conversas, trocar whatsapp sem perder histórico, coexistência whatsapp oficial, mudar número whatsapp kinbox]
publico: llm
tipo: faq
fontes:
  - lacuna 6b2537a3276067775b832ce1
  - web:src/pages/settings/channels/whatsapp/ForwardZapModal.tsx
  - web:src/pages/settings/channels/index.tsx
  - api-v0:server/controllers/CallController.js
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/controllers/WaboxController.js
  - api-v0:server/services/WorkspacePlatformService.js
codigo:
  - web:src/pages/settings/channels/whatsapp/ForwardZapModal.tsx
  - web:src/pages/settings/channels/index.tsx
  - api-v0:server/controllers/CallController.js
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/controllers/WaboxController.js
  - api-v0:server/services/WorkspacePlatformService.js
verificado_em: 2026-12-31
---

## Pergunta

Posso trocar o número do WhatsApp por QR Code para o oficial (ou o contrário) sem perder as conversas?

## Resposta

Sim. Dá para trocar nos dois sentidos sem perder conversas da Kinbox. Não há botão para mudar o tipo do canal: conecte o outro tipo e, se necessário, use **Migrar conversas**.

Contatos (nome, telefone e campos personalizados) são do workspace, não do canal. Excluir um canal não apaga conversas, mas confira o histórico antes. Conversas do celular ou de fora da Kinbox não vêm nessa troca.

**De QR Code para oficial:**

- Conecte em **Novo canal** → **WhatsApp** → **API Oficial** → **Conectar WhatsApp** ([requisitos](/docs/canais/requisitos-para-se-ter-uma-api-oficial), [modo padrão](/docs/canais/whatsapp-api-oficial-padrao) ou [coexistência](/docs/canais/whatsapp-api-oficial-coexistente)). No modo padrão, você exclui antes a conta do número no app do celular; na coexistência, o número continua no app WhatsApp Business.
- Se surgir um canal separado, use **Migrar conversas**; se aproveitar o registro existente, as conversas já ficam nele.
- No canal oficial, as conversas migradas só aceitam template até o contato escrever ([janela de 24 horas](/docs/canais/whatsapp/whatsapp-cloud-api/janela-de-24-horas)), e grupos deixam de ser grupos.

**De oficial para QR Code (mesmo número):**

- O número precisa estar ativo no WhatsApp ou WhatsApp Business para ler o QR Code (no modo padrão não fica no app; na coexistência já está).
- Exclua o canal oficial na Kinbox (enquanto ativo, criar QR Code com o mesmo número é recusado) e crie **Novo canal** → **WhatsApp** → **Modo QRCode** na conexão **Express** ([Conectar WhatsApp por QR Code](/docs/canais/conectar-whatsapp-app)): a Kinbox reaproveita o canal, com o mesmo ID e conversas. A **Clássica** não reaproveita canal oficial.
- No QR Code não há limite de 24 horas para responder, mas também não há envio de templates, botões nem listas.

**Migrar e revisar:** em **Configurações** → **Chat** → **Canais**, abra o menu do canal → **Migrar conversas** → **Migrar para:** → **Migrar** ([Migrar conversas](/docs/canais/visao-geral#migrar-conversas)). Pode levar horas, serve para números diferentes e deixa as conversas como se sempre fossem do destino; contato que já existe no destino com conversa aberta na origem fica de fora (resolva e migre de novo). Atualize bots, agentes de IA, cenários e automações — excluir um canal **Express** o remove dos bots ([visão geral](/docs/canais/whatsapp/visao-geral)).

## Variações

- consigo mudar meu whatsapp do qr code para o whatsapp oficial sem perder o histórico
- como migrar do whatsapp oficial de volta para o modo qrcode com o mesmo número
- excluir um canal de whatsapp na kinbox apaga as conversas antigas
- por que dá erro de canal já ativo ao tentar criar qr code com número do oficial
- o que acontece com grupos e janela de 24 horas ao migrar para o whatsapp oficial
- a conexão clássica reaproveita o canal oficial ao voltar para qr code
- como transferir conversas de um número de whatsapp para outro na kinbox

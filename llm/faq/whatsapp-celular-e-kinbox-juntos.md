---
title: Posso usar o WhatsApp no celular e na Kinbox ao mesmo tempo?
description: Sim, você pode usar o WhatsApp no celular junto com a Kinbox no QR Code, e as mensagens enviadas pelo celular entram na conversa, mas o celular costuma parar de receber notificações.
keywords: [usar celular junto, whatsapp no celular e na kinbox, notificações pararam no celular, mensagem enviada pelo celular, marcar como lida, mesmo número em outro sistema, whatsapp web aberto, duas conexões do mesmo número, outro app integrado ao número]
publico: llm
tipo: faq
fontes:
  - api-v0:server/controllers
  - api-v0:server/modules
  - motor-qr:apps/docs/resources/limitations.mdx
  - lacuna suporte-03-32
codigo:
  - api-v0:server/modules/**
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - motor-qr:apps/docs/resources/limitations.mdx
  - motor-qr:apps/engine/internal/wa/**
verificado_em: 2026-11-26
---

## Pergunta

Posso usar o WhatsApp no celular e na Kinbox ao mesmo tempo?

## Resposta

Sim. No WhatsApp por QR Code (conexão **Express**), você pode continuar usando o WhatsApp no celular enquanto atende pela Kinbox, e as mensagens enviadas pelo celular entram na conversa da Kinbox.

Pontos importantes desse uso conjunto:
- **Exceção de privacidade**: em conversas em que o WhatsApp informa apenas o identificador de privacidade do contato (sem número de telefone), as mensagens enviadas pelo celular não entram na Kinbox.
- **Notificações no celular**: na conexão **Express**, a Kinbox mantém o número online no WhatsApp para exibir se o contato está online; por isso, o celular costuma parar de receber notificações do WhatsApp.
- **Leitura**: a Kinbox não marca automaticamente as mensagens como lidas no celular.
- **Manutenção no celular**: abra o WhatsApp no celular de tempos em tempos para manter o aparelho principal ativo.
- **Outra conexão do mesmo número (WhatsApp por QR Code, Express e Clássica)**: usar o mesmo número em outro sistema ou aplicativo integrado, ou no WhatsApp Web, ao mesmo tempo que a Kinbox não é recomendado e costuma causar falhas de envio e de recebimento e deixar mensagens fora do histórico. Em geral, use o número apenas no celular e na Kinbox.

Veja todos os detalhes em [O que funciona e o que não funciona no WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/o-que-funciona).

## Variações

- se eu responder pelo celular aparece na kinbox
- posso abrir o whatsapp no telefone com a kinbox conectada
- por que o meu celular parou de tocar notificação do whatsapp depois de conectar na kinbox
- se eu ler a mensagem no celular ela deixa de aparecer na kinbox
- a kinbox marca as mensagens como lidas no celular sozinha
- posso usar o mesmo número no whatsapp web e na kinbox
- outro sistema conectado ao mesmo número do whatsapp
- mensagens de outro app não aparecem na kinbox

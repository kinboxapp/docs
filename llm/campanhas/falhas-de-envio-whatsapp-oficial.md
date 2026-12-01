---
title: Falhas de envio no WhatsApp oficial (131049, 131026, 131042, 131053)
description: Como ver o motivo da falha de uma campanha pelo WhatsApp oficial, o que significam os códigos mais comuns da Meta e o que fazer.
keywords: [campanha falhou, erro 131049, message undeliverable, mensagem não entregue marketing, engajamento saudável, grupo de controle, erro 131026, erro 131042, pendência de pagamento, forma de pagamento meta, erro 131053, mídia recusada, motivo desconhecido, falha em todas as mensagens, muitos envios falharam, campanha whatsapp oficial falhando]
publico: llm
tipo: solucao-de-problema
fontes:
  - lacuna suporte-09-09
  - lacuna suporte-09-34
  - lacuna suporte-09-08
  - web:src/pages/crm/campaigns/ChunkLeadsDrawer.tsx
  - web:src/pages/crm/campaigns/ViewCampaign.tsx
  - api-v0:server/services/ConversationMessageStatusService.js
  - api-v0:server/controllers/WbaCloudController.js
  - api:src/modules/whatsapp-api/utils/meta-graph-error.mapper.ts
codigo:
  - web:src/pages/crm/campaigns/**
  - api-v0:server/services/ConversationMessageStatusService.js
  - api-v0:server/controllers/WbaCloudController.js
  - api:src/modules/whatsapp-api/utils/**
verificado_em: 2026-12-01
---

Referência complementar para campanhas pelo **WhatsApp oficial** (veja também [Minha campanha não envia ou parou](/docs/campanhas/problemas-comuns) e [Acompanhar os resultados da campanha](/docs/campanhas/acompanhar-resultados)).

## Onde ver o motivo

Em campanhas enviadas pelo **WhatsApp oficial**, abra a campanha, clique no cartão **Falhas** e confira a coluna **Detalhes** dos contatos com status **Falha**.

A Kinbox exibe o texto devolvido pela Meta em dois formatos:

- `<código> - <mensagem>` (e, quando houver, `- <detalhe>`): quando a falha chega depois do envio.
- `(<código> <tipo>) <detalhe>`: quando a Meta recusa a mensagem no momento do envio.

Quando ocorre um erro interno na Kinbox, a coluna mostra `"Falha interna ao enviar a mensagem"`. Sem motivo registrado, mostra `"-"`.

Uma falha em um contato não pausa a campanha no WhatsApp oficial: o contato fica com status **Falha** e os envios para os outros contatos continuam.

## Códigos mais comuns

| Código | O que significa | O que fazer |
| --- | --- | --- |
| `131049` | A Meta não entregou uma mensagem de marketing para manter o engajamento saudável do ecossistema. Pesam o volume de mensagens de marketing que a pessoa recebeu recentemente e a pouca interação; a Meta também pode manter um grupo de controle que não recebe esse tipo de mensagem. | Orientações que costumam ajudar (reduzem a chance de recusa, mas não garantem entrega): aguarde antes de reenviar ao mesmo número; envie em ritmo mais lento (veja [Velocidade de envio e horário comercial](/docs/campanhas/velocidade-e-horario)); inclua na mensagem uma forma de a pessoa sair da lista; confira se o número tem WhatsApp. |
| `131026` / `Message Undeliverable` | A Meta não conseguiu entregar a mensagem. O número pode não ter WhatsApp ou estar com o aplicativo desatualizado. | Confira se o número está correto e ativo no WhatsApp antes de tentar novamente. |
| `131042` | Há uma pendência de pagamento na conta do WhatsApp Business na Meta. | Verifique a forma de pagamento no WhatsApp Manager da Meta (veja "Todas as mensagens falharam" abaixo). |
| `131053` | A Meta não conseguiu processar a mídia enviada no cabeçalho do template. | Confira formato e tamanho do arquivo enviado no campo **Anexo** do template (referência do cabeçalho: imagem JPG ou PNG até 5 MB, vídeo MP4 até 16 MB, documento PDF até 100 MB) e crie uma nova campanha com o arquivo ajustado. |

## Todas as mensagens falharam

Se todas as mensagens de uma campanha pelo **WhatsApp oficial** falharem, abra **Detalhes** de uma das falhas e procure o código retornado pela Meta:

- **Código `131042`:** indica pendência de pagamento na conta do WhatsApp Business na Meta. Atualize ou cadastre outra forma de pagamento no WhatsApp Manager; em alguns casos, pode ser preciso aguardar a Meta liberar o novo método antes de reenviar. Veja também [Requisitos para ter uma API oficial](/docs/canais/requisitos-para-se-ter-uma-api-oficial) e [Problemas ao conectar ou enviar pelo WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/problemas-comuns).

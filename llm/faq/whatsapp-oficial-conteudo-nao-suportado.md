---
title: "Apareceu 'conteúdo não suportado pela API oficial': o que é?"
description: No WhatsApp oficial, a Kinbox exibe um aviso na conversa quando o contato envia um tipo de conteúdo ou edição que a API da Meta não repassa ao canal.
keywords: [conteúdo não suportado pela api oficial, mensagem não suportada, cliente editou uma mensagem, álbum de fotos não chega, erro unsupported whatsapp oficial, solicitar reenvio texto ou imagem]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-22
  - api-v0:server/controllers/WbaCloudController.js
  - web:src/pages/inbox/Message.tsx
  - web:src/pages/inbox/MessageDrop.tsx
codigo:
  - web:src/pages/settings/channels/whatsappCloud/**
  - web:src/pages/settings/channels/whatsapp/embed/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
  - web:src/pages/inbox/Message.tsx
  - web:src/pages/inbox/MessageDrop.tsx
verificado_em: 2026-12-01
---

## Pergunta

Apareceu 'conteúdo não suportado pela API oficial': o que é?

## Resposta

No **WhatsApp oficial**, esse aviso é gerado automaticamente pela Kinbox quando o contato envia um tipo de conteúdo que a API da Meta não repassa para a conversa.

Quando isso acontece, a conversa exibe a mensagem do sistema `"Seu cliente enviou um conteúdo que não é suportado pela API oficial do WhatsApp. Solicite o reenvio das informações como texto ou imagem."`. Na bolha, para conteúdos marcados como não suportados pela Meta, também aparece o selo **Mensagem não suportada** (com ícone de alerta) e a dica `"O cliente enviou um conteúdo que não é suportado por este canal. O texto abaixo foi gerado pelo sistema e não corresponde ao que o cliente escreveu."`, seguida de `"(Tipo: ...)"` quando o tipo é identificado. Em alguns casos em que o tipo chega como desconhecido, o texto de aviso aparece sem esse selo.

Outras situações relacionadas ao recebimento no **WhatsApp oficial**:

- **Mensagem editada pelo contato:** fora do modo de coexistência, a conversa exibe `"Seu cliente editou uma mensagem, mas a API oficial do WhatsApp não envia o novo conteúdo. Confirme com ele a alteração."`. Apenas em canais de coexistência a edição do contato chega à conversa, exibindo o rótulo **Editado** e a opção **Ver histórico de edições** no menu da mensagem.
- **Álbuns de fotos:** álbuns enviados pelo contato são ignorados no canal oficial e não chegam à conversa.
- **Arquivos fora do padrão:** segundo orientação de suporte, o aviso também pode aparecer quando o contato envia arquivos em formato ou tamanho fora do aceito.

**O que fazer:** peça ao contato que confirme a alteração ou reenvie as informações como texto ou imagem. Veja também [Problemas ao conectar ou enviar pelo WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/problemas-comuns).

## Variações

- apareceu que o cliente enviou um conteúdo que não é suportado pela api oficial
- o que significa o selo mensagem não suportada na conversa do whatsapp oficial
- por que não consigo ver a mensagem que o contato editou no whatsapp oficial
- o cliente mandou várias fotos em álbum e não chegou na kinbox
- o que fazer quando o whatsapp oficial mostra conteúdo não suportado
- aviso de conteúdo não suportado no whatsapp oficial é defeito da kinbox

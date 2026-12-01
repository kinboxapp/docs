---
title: "O que significa 'Mensagem não suportada' no lugar da mensagem do cliente?"
description: Explica o selo Mensagem não suportada, os avisos de cada canal e o que fazer quando o contato envia um conteúdo que o canal não repassa para a Kinbox.
keywords: [mensagem não suportada, conteúdo não suportado, mídia não suportada, tipo de mensagem não suportado, cobrança pix não exibida, conteúdo interativo, mensagem editada whatsapp oficial, veja o conteúdo no celular]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-04-09
  - web:src/pages/inbox/Message.tsx
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/controllers/KinboxDirectController.js
  - api-v0:server/modules/**
codigo:
  - web:src/pages/inbox/Message.tsx
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/controllers/KinboxDirectController.js
  - api-v0:server/modules/**
verificado_em: 2026-12-01
---

## Pergunta

O que significa "Mensagem não suportada" no lugar da mensagem do cliente?

## Resposta

O selo **Mensagem não suportada** significa que o contato enviou um conteúdo que o canal não repassa para a Kinbox — passando o mouse sobre o selo, a dica mostra "O cliente enviou um conteúdo que não é suportado por este canal. O texto abaixo foi gerado pelo sistema e não corresponde ao que o cliente escreveu.".

Não há ação na Kinbox para recuperar o conteúdo original. Peça ao contato que reenvie a informação como texto, imagem ou arquivo em outro formato e, quando a mensagem orientar, confira o conteúdo no WhatsApp do celular. Entre as causas possíveis estão mensagem apagada pelo contato, ligação acidental, GIF, formato que a Meta não permite ou versão desatualizada do WhatsApp no celular do contato ou da empresa. Se acontecer uma vez isolada, você pode ignorar; se se repetir, fale com o suporte informando o nome do contato, o canal, a mensagem exibida na tela e o horário.

Veja os avisos exibidos em cada canal:

- **WhatsApp oficial:** "Seu cliente enviou um conteúdo que não é suportado pela API oficial do WhatsApp. Solicite o reenvio das informações como texto ou imagem." ou, quando o contato edita uma mensagem fora da Coexistência, "Seu cliente editou uma mensagem, mas a API oficial do WhatsApp não envia o novo conteúdo. Confirme com ele a alteração.".
- **WhatsApp por QR Code (Express):** conforme o conteúdo, exibe "O cliente enviou uma cobrança PIX que não pode ser exibida neste canal. Solicite o envio da chave PIX como texto ou do QR Code como imagem.", "O cliente enviou um conteúdo interativo que não pode ser exibido neste canal. Solicite o reenvio das informações como texto ou imagem.", "O WhatsApp não mostra esta mensagem em aparelhos conectados. Veja o conteúdo no celular.", "Mensagem agendada no WhatsApp. O conteúdo só aparece no celular até a hora do envio." ou "Esta mensagem não pode ser exibida neste canal. Veja o conteúdo no WhatsApp do celular.".
- **WhatsApp por QR Code (Clássica):** "Seu cliente enviou um tipo de mensagem que não é suportado no momento.".
- **Instagram Direct:** sem o selo, exibe "Seu cliente enviou uma mídia não suportada, o Kinbox dá suporte a áudio, vídeo, imagem e texto,por favor, peça a seu cliente para que envie em um desses formatos".

Veja também [O que funciona e o que não funciona no WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/o-que-funciona).

## Variações

- apareceu mensagem não suportada na conversa do whatsapp
- o que é conteúdo não suportado por este canal na kinbox
- cliente mandou algo e veio escrito tipo de mensagem não suportado
- consigo recuperar uma mensagem não suportada na kinbox
- apareceu cobrança pix ou conteúdo interativo que não pode ser exibido
- mídia não suportada no instagram direct da kinbox

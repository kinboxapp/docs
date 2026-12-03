---
title: "Mensagens no QR Code: avisos exatos, tipos descartados e respostas a mensagens antigas"
description: Lista detalhada do que o WhatsApp por QR Code (Express) envia, recebe, transforma em texto ou ignora, com os avisos exatos que aparecem na conversa.
keywords: [aviso na conversa, mensagem não pode ser exibida, cobrança pix, enquete, produto do catálogo, status, newsletter, arquivo grande, 16 mb, 100 mb, 25 mb, sincronizar histórico, histórico express]
publico: llm
tipo: referencia
fontes:
  - KIN-8020
  - kinboxapp/kinbox-api-v0#194
  - KIN-7568
  - kinboxapp/kinbox-web#944
  - kinboxapp/kinbox-api-v0#150
  - api-v0:server/controllers/WppController.js
  - api-v0:server/modules
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/SyncZapHistoryModal.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - motor-qr:apps/docs/resources/limitations.mdx
codigo:
  - api-v0:server/controllers/WppController.js
  - api-v0:server/modules/**
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/SyncZapHistoryModal.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - motor-qr:apps/docs/resources/limitations.mdx
  - motor-qr:apps/engine/internal/wa/**
verificado_em: 2026-12-02
---

Detalhes completos de referência da página humana [O que funciona e o que não funciona no WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/o-que-funciona). Escopo: conexão **Express**.

## Envio (Express)

| Tipo de mensagem | Suportado | Limite / comportamento |
| --- | --- | --- |
| Texto | Sim | — |
| Imagem | Sim | Aceita legenda. Até 16 MB (limite do motor do WhatsApp por QR Code). |
| Vídeo | Sim | Aceita legenda. Até 16 MB (limite do motor do WhatsApp por QR Code). |
| Áudio | Sim | Enviado como mensagem de voz. Até 16 MB (limite do motor do WhatsApp por QR Code). Não aceita legenda: o texto vai em mensagem separada logo depois do áudio. |
| Documento | Sim | Aceita legenda. Até 100 MB (limite do motor do WhatsApp por QR Code). |
| Figurinha (sticker) | Sim | Até 16 MB (limite do motor do WhatsApp por QR Code). |
| Contato | Sim | — |
| Reação | Sim | — |
| Responder citando mensagem | Sim | Sempre é enviada; se a mensagem original for antiga e não estiver mais em cache, a citação pode ir sem o conteúdo. |
| Menção com `@` em grupos | Sim | — |
| Menus do bot | Como texto | As opções são enviadas como texto, uma por linha (não como botões interativos). |
| Template (aprovado pela Meta) | Não | Recusado pela Kinbox; a mensagem fica com erro. |
| Botões, listas, menus interativos, localização | Não | Recusado pela Kinbox; a mensagem fica com erro. |

- Com o canal desconectado ou bloqueado, o envio é recusado na hora; a mensagem fica com erro e não é reenviada sozinha quando o canal reconecta.

Os limites de 16 MB e 100 MB são do motor do WhatsApp por QR Code no envio. Não há limite próprio da Kinbox conferido no código do envio; o que vale para o anexo na tela da conversa não foi auditado.

## Recebimento (Express): avisos exatos e tipos descartados

| O que o contato envia | O que aparece na Kinbox |
| --- | --- |
| Texto, imagem, vídeo, áudio, documento, figurinha | A mensagem com a mídia (arquivos de até 25 MB). |
| Arquivo maior que 25 MB | O download falha e a mensagem inteira (incluindo legenda) não chega na Kinbox, sem aviso na conversa. |
| Mídia sem link disponível | Um texto avisando que a mídia não está disponível. |
| Localização, contato (um ou vários), pedido do catálogo | A mensagem com o conteúdo. |
| Resposta a botão ou lista | O texto da resposta. |
| Enquete | Texto `"Enquete: ..."` com as opções. |
| Produto do catálogo | Texto `"Produto do catálogo: ..."` com descrição, valor e link. |
| Cobrança PIX com dados | Texto `"Chave PIX"` com favorecido, chave, valor e PIX copia e cola. |
| Cobrança PIX sem dados | `"O cliente enviou uma cobrança PIX que não pode ser exibida neste canal. Solicite o envio da chave PIX como texto ou do QR Code como imagem."` |
| Outro conteúdo interativo sem texto | `"O cliente enviou um conteúdo interativo que não pode ser exibido neste canal. Solicite o reenvio das informações como texto ou imagem."` |
| Mensagem que o WhatsApp só mostra no celular | `"O WhatsApp não mostra esta mensagem em aparelhos conectados. Veja o conteúdo no celular."` |
| Mensagem agendada no WhatsApp | `"Mensagem agendada no WhatsApp. O conteúdo só aparece no celular até a hora do envio."` |
| Outro tipo não suportado | `"Esta mensagem não pode ser exibida neste canal. Veja o conteúdo no WhatsApp do celular."` |
| Mensagem editada | A mensagem é atualizada na Kinbox e marcada como editada, preservando o texto anterior. |
| "Apagar para todos" | A mensagem fica marcada como apagada na Kinbox. |
| Reação | Aparece vinculada à mensagem reagida. |
| Status (stories) dos contatos, canais (newsletters), avisos do WhatsApp (inclusive chamadas), cabeçalho de álbum | Ignorados; não entram na Kinbox. |

## Tiques, grupos, leitura e celular

- **Confirmação de entrega e leitura (tiques)**: funciona em conversas individuais; conversas de grupo ficam sem tiques.
- **Grupos**: ignorados por padrão até serem marcados em **Permitir Grupos de WhatsApp** (a lista vem vazia se o canal estiver desconectado). O contato da conversa é o grupo (sem telefone) e quem escreveu aparece na mensagem.
- **Menções em grupo**: quando o WhatsApp oculta o número de um participante, a mensagem mostra só "Participante". Na lista para mencionar, se houver mais de um participante sem número, cada um aparece como "Participante (últimos 4 dígitos do identificador)".
- **Auto-leitura desligada**: a Kinbox não marca automaticamente as mensagens como lidas no celular.
- **Mensagens enviadas pelo celular**: entram na conversa da Kinbox, exceto em conversas em que o WhatsApp informa apenas o identificador de privacidade do contato (sem número), que são descartadas.
- **Notificações no celular**: na conexão **Express**, a Kinbox mantém o número online no WhatsApp para mostrar se o contato está online; por esse motivo, o celular costuma parar de receber notificações do WhatsApp.

## Sincronizar histórico (Express)

- **Onde fica:** **Sincronizar histórico** aparece na lista de canais (**Configurações** → **Chat** → **Canais**), no bloco **Ações** da tela do canal (ambos exigem **Gerenciar Canais** e status **Conectado**) e no menu de três pontos no cabeçalho da conversa (desativado com a restrição **Não pode sincronizar histórico**; não existe no WhatsApp oficial).
- **O que entra:** apenas as mensagens recentes que o celular enviou ao conectar, até **50 mensagens por conversa** (opções 20, 40 ou 50, padrão 50 no canal inteiro). Entram texto, resposta de botão/lista, legenda de mídia, contato e localização; não entram reações, edições, mensagens apagadas/notificações, newsletters e mensagens aguardando.
- **Mídia:** imagem, vídeo, áudio, documento e figurinha não são baixados e entram como um texto avisando que a mídia está indisponível.
- **Canal inteiro × uma conversa:** no canal inteiro, conversas que já existem na Kinbox (inclusive com e sem o 9º dígito), contatos sem número, newsletters, status e grupos não liberados em **Permitir Grupos de WhatsApp** são pulados. Para completar uma conversa já existente, use **Sincronizar histórico** dentro da conversa (descarta mensagens já presentes e grava apenas as novas).
- **Pré-requisitos de conexão:** aguarde alguns minutos depois de conectar antes de sincronizar; canais conectados antes desse recurso precisam ser reconectados. Conversas sem atividade recente podem vir vazias.
- **Ordem na lista:** só na conexão **Express**, ao sincronizar o canal inteiro, a Kinbox importa as conversas escolhidas da mais antiga para a mais recente; como a lista de **Abertos** ordena pela última mensagem gravada, as conversas importadas aparecem da mais recente para a mais antiga entre si, e a prévia e a data de cada conversa mostram a última mensagem dela. Conversas importadas antes dessa mudança não são reordenadas.

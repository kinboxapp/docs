---
title: O canal aparece conectado, mas as mensagens não chegam
description: Não existe uma causa única; pode ser bloqueio silencioso ou erro no número de destino no envio, ou grupo desmarcado, tipo ignorado ou arquivo acima de 250 MB no recebimento.
keywords: [mensagens não chegam, canal conectado não recebe, canal conectado não envia, um tique só, bloqueio silencioso, arquivo não chega, 250 mb, arquivo maior que 250 mb, grupo não aparece, mensagem com relógio, mensagem enviada não chega, canal desatualizado, chega no celular e não no kinbox, apenas receptivo]
publico: llm
tipo: faq
fontes:
  - KIN-8078
  - kinboxapp/kinbox-api-v0#225
  - api-v0:server/modules
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - motor-qr:apps/docs/guides/best-practices.mdx
  - lacuna suporte-03-01
  - lacuna suporte-03-08
codigo:
  - web:src/pages/settings/channels/whatsapp/**
  - api-v0:server/controllers/**
  - api-v0:server/modules/**
  - api-v0:server/controllers/IntegrationsController.js
  - web:src/pages/settings/channels/index.tsx
  - web:src/pages/inbox/Conversations/index.tsx
  - motor-qr:apps/docs/webhooks/instance-status.mdx
verificado_em: 2026-12-11
---

## Pergunta

O canal aparece conectado, mas as mensagens não chegam

## Resposta

Não há uma única causa: mesmo com o canal **Conectado**, o motivo varia conforme as mensagens estejam falhando no **envio** ou deixando de aparecer no **recebimento**.

- **Mensagens que você envia e não chegam:**
  - **Sinais de bloqueio silencioso**: mensagens ficam só com um tique (enviadas sem entrega), há queda de respostas ou aumentam os bloqueios. Nesse caso, interrompa disparos em massa e deixe o número descansar por alguns dias (veja [Como evitar que o número seja bloqueado](/docs/canais/whatsapp/whatsapp-app/como-nao-ter-numero-bloqueado-whatsapp)).
  - **Número sem WhatsApp ou envio não permitido**: passe o mouse sobre o erro da mensagem para verificar códigos como `phone_not_on_whatsapp` (número sem conta de WhatsApp), `not_allowed` (o WhatsApp recusou o envio por falta de permissão), `media_invalid` (arquivo acima do limite ou inválido) ou `send_timeout` (o WhatsApp não confirmou a tempo; a mensagem pode ter saído).
  - **Mensagem com ícone de relógio**: só na conexão **Clássica**, o ícone de relógio indica que a Kinbox ainda está tentando reenviar a mensagem sozinha (até 4 tentativas enquanto o canal está **Conectado** e em até 4 horas); depois das tentativas, o ícone vira erro. Na **Express**, não há reenvio automático: a mensagem fica com erro na hora e precisa ser reenviada quando o canal voltar. Veja também a FAQ "Aparece erro ao enviar mensagem pelo WhatsApp por QR Code. O que fazer?".
  - **Canal desatualizado ou outra conexão do mesmo número**: quando o canal por QR Code está **Conectado** e a mensagem sai sem erro, mas o contato não recebe, costuma ajudar usar **Reiniciar canal**, **Desconectar** e ler o QR Code de novo, **Atualizar canal** (só na **Clássica**) ou **Recriar**. Confira também se a conversa não está sendo respondida por outra conexão do mesmo número, como outro sistema ou WhatsApp Web (veja a FAQ "Posso usar o WhatsApp no celular e na Kinbox ao mesmo tempo?").
  - **Apenas Receptivo não impede responder**: a opção **Apenas Receptivo** (WhatsApp por QR Code e WhatsApp oficial) impede apenas iniciar conversas novas e usar o canal em campanhas; ela não bloqueia responder uma conversa já aberta pelo contato (veja a FAQ "O que a opção Apenas Receptivo bloqueia no canal de WhatsApp?").
- **Mensagens que o contato envia e não aparecem na Kinbox:**
  - **Canal desatualizado ou sem sincronia**: mesmo com o status **Conectado**, um canal por QR Code pode parar de receber mensagens depois de mudanças do WhatsApp. Verifique se aparece o status **Recomendado recriar canal** ou, na **Clássica**, o botão **Atualizar canal**. Tente **Reiniciar canal**, depois **Desconectar** e ler o QR Code de novo com o mesmo número, ou **Recriar** (veja [Meu WhatsApp desconectou](/docs/canais/whatsapp/whatsapp-app/como-evitar-que-o-celular-desconecte)).
  - **Conversa de grupo**: por padrão, a Kinbox ignora grupos até você marcar o grupo em **Permitir Grupos de WhatsApp**.
  - **Tipo ignorado**: status (stories), canais do WhatsApp (newsletters) e cabeçalho de álbum não entram na Kinbox. Na conexão **Express**, uma ligação perdida de contato individual entra como aviso de chamada perdida na conversa.
  - **Arquivo maior que 250 MB**: na conexão **Express**, a Kinbox recebe arquivos de até **250 MB** por mídia (download com prazo de até 5 minutos). Acima de 250 MB, o arquivo não é baixado e a mensagem entra na conversa com o aviso `"O cliente enviou um arquivo maior que 250 MB (nome, tamanho), que o Kinbox não consegue receber. Veja o arquivo no WhatsApp do celular ou peça que ele envie por outro meio."` (nome e tamanho aparecem quando existem), mantendo a legenda logo depois do aviso.
  - **Mensagem enviada pelo celular em conversa só com identificador de privacidade**: quando o WhatsApp não informa o número do contato, mensagens enviadas pelo celular nessa conversa são descartadas.

Se o canal também alternar para fora do ar ou mostrar avisos de conexão, veja [Meu WhatsApp desconectou](/docs/canais/whatsapp/whatsapp-app/como-evitar-que-o-celular-desconecte) e [O que funciona e o que não funciona no WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/o-que-funciona).

## Variações

- meu whatsapp está conectado mas não recebe mensagem
- mando mensagem pela kinbox e fica só com um tique
- cliente enviou um arquivo grande no whatsapp e não apareceu
- por que algumas mensagens do whatsapp não entram na kinbox
- canal verde conectado mas o cliente não recebe minhas mensagens
- mensagem enviada pelo whatsapp está dando erro mesmo conectado
- mensagem enviada pela kinbox fica com relógio
- chega no meu celular mas não aparece na kinbox
- o canal está conectado mas não recebe mensagens depois da atualização do whatsapp
- mensagens enviadas pela plataforma não chegam ao cliente

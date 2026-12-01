---
title: "Por que a Meta não entrega meu template a alguns contatos (131049, experimento)?"
description: A Meta pode bloquear a entrega de templates de marketing para contatos específicos pelo erro 131049 (engajamento do ecossistema) ou por experimentos da própria Meta, sem que seja falha da Kinbox ou bloqueio do número.
keywords: [erro 131049, "131049", template não entregue, engajamento ecossistema meta, experimento meta, experiment whatsapp, template marketing não chega, variável vazia template, template falha alguns contatos]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-11
  - lacuna suporte-02-33
  - api-v0:server/controllers/WbaCloudController.js
  - web:src/pages/inbox/Message.tsx
  - web:src/components-old/inbox/NewMessageModal/NewMessageTemplate.tsx
  - web:src/pages/settings/whatsappApi/sections/templateBuilder/constants.tsx
codigo:
  - web:src/pages/settings/channels/whatsappCloud/**
  - web:src/pages/settings/channels/whatsapp/embed/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
  - web:src/pages/inbox/Message.tsx
  - web:src/components-old/inbox/NewMessageModal/NewMessageTemplate.tsx
  - web:src/pages/settings/whatsappApi/sections/templateBuilder/constants.tsx
verificado_em: 2026-12-01
---

## Pergunta

Por que a Meta não entrega meu template a alguns contatos (131049, experimento)?

## Resposta

No **WhatsApp oficial**, quando um template aprovado chega para parte da lista e falha para alguns contatos, a causa geralmente é uma restrição de entrega aplicada pela própria Meta para aquele destinatário — como o erro `131049` (engajamento) ou um experimento da Meta —, e não uma falha da Kinbox nem um bloqueio do seu número.

Na conversa da **Caixa de entrada**, a Kinbox não traduz esses erros: a mensagem fica com o ícone de alerta e, ao passar o mouse, mostra o motivo original enviado pela Meta (em inglês).

### Principais causas (apenas no WhatsApp oficial)

- **Erro `131049` (engajamento do ecossistema):** segundo a Meta, a mensagem não foi entregue para manter o engajamento saudável do ecossistema (essa regra é da Meta e pode mudar). Atinge principalmente templates da categoria **Marketing** quando o contato não interage, a frequência de envios é alta ou há risco de spam. Segundo orientação de suporte, o nono dígito do telefone não influencia esse erro.
  - **Boas práticas:** aguarde cerca de 24 horas antes de tentar novamente; evite enviar mensagens repetidas ao mesmo contato sem resposta; personalize o texto com variáveis; adicione botões de resposta rápida e incentive o contato a responder. Quando o conteúdo for de utilidade (sem caráter promocional), use a categoria **Utility** — no editor de templates da Kinbox (**Configurações** → **Automação** → **WhatsApp API**, permissão **Gerenciar Canais**), o seletor oferece **Marketing**, **Utility** e **Authentication** (a Meta pode reclassificar a categoria na aprovação, e a Kinbox avisa com a notificação `"Categoria do template alterada"`).
- **Experimento da Meta:** segundo orientação de suporte, a Meta seleciona mensalmente uma pequena parcela dos contatos (cerca de 1%) para um experimento e não entrega templates de marketing a eles; o texto do erro da Meta informa que o número do usuário faz parte de um experimento. Segundo a Meta, não se trata de bloqueio do número nem da conta (a regra pode mudar).
  - **Contornos:** reenvie depois de cerca de 24 horas; peça que o contato envie uma mensagem primeiro para responder dentro da janela de 24 horas; ou, se o canal estiver em coexistência, fale pelo app WhatsApp Business no celular. Oscilações de internet também podem causar falha pontual — tente reenviar.
- **Variável em branco:** a Kinbox não impede o envio de um template com variável vazia; se algum campo ficar sem preenchimento, a Meta pode recusar a mensagem e o erro aparece na bolha.
- **Template pausado por baixa qualidade:** caso diferente, em que o próprio template foi pausado pela Meta; veja [Meu template foi rejeitado, pausado ou desativado](/docs/canais/whatsapp/whatsapp-templates/template-rejeitado) e [Criar um template e enviar para aprovação](/docs/canais/criar-templates-dentro-do-kinbox).

## Variações

- o que significa o erro 131049 no envio de template do whatsapp oficial
- meta bloqueou envio de mensagem para manter engajamento saudável do ecossistema
- meu template entrega para uns contatos e falha para outros no whatsapp oficial
- erro dizendo que o número do usuário faz parte de um experimento da meta
- por que o template de marketing não chega para alguns clientes na api oficial
- nono dígito causa erro 131049 no whatsapp oficial

---
title: Minha conta foi restringida pela Meta. A Kinbox pede revisão?
description: Não. A Kinbox não pede revisão à Meta nem mostra restrições da conta; o pedido precisa ser feito pela própria empresa na Meta.
keywords: [conta restringida meta, bloqueio meta, pedir revisão meta, apelação whatsapp oficial, desbloquear conta whatsapp business, restrição de envio, "131031", erro 131031, business account locked, novo portfólio empresarial, número bloqueado várias vezes, apenas receptivo]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-02-12
  - api-v0:server/controllers/WbaCloudController.js
  - api:src/modules/whatsapp-api/services/core/whatsapp-api-status-monitor.service.ts
  - api:src/modules/whatsapp-api/utils/meta-graph-error.mapper.ts
  - web:src/pages/inbox/Message.tsx
codigo:
  - api-v0:server/controllers/WbaCloudController.js
  - api:src/modules/whatsapp-api/services/core/whatsapp-api-status-monitor.service.ts
  - web:src/pages/inbox/Message.tsx
  - web:src/pages/settings/channels/whatsappCloud/**
verificado_em: 2026-11-26
---

## Pergunta

Minha conta foi restringida pela Meta. A Kinbox pede revisão?

## Resposta

Não. A Kinbox não tem como pedir revisão à Meta nem mostra avisos de restrição da conta na tela.

No WhatsApp oficial, o status **Conectado** na lista de canais não acompanha bloqueios ou restrições na Meta. Os sinais que aparecem na Kinbox são mensagens com ícone de erro, exibindo o motivo devolvido pela Meta ao passar o mouse sobre o aviso. Quando ocorre o erro `131031` (`Business Account locked`), na API pública e nas telas de template a Kinbox traduz como `"A conta do WhatsApp Business está bloqueada pela Meta. Verifique o WhatsApp Manager."`, enquanto na **Caixa de entrada** o texto da Meta aparece sem tradução.

O pedido de revisão precisa ser feito pela própria empresa diretamente na Meta; o suporte da Kinbox pode ajudar a entender os erros exibidos na Kinbox. Caminhos possíveis em caso de restrição no **WhatsApp oficial** (segundo orientação de suporte; as decisões e políticas são da Meta e podem mudar):

- Pedir análise (recurso) na Central de Suporte da Meta e aguardar o resultado.
- Conectar um número novo pelo fluxo padrão do WhatsApp oficial ou, caso a empresa possua outro CNPJ legítimo, criar um novo portfólio empresarial (antes Business Manager) — sabendo que a Meta pode restringir novamente se houver nova violação de política.

Boas práticas para reduzir o risco de restrições (segundo orientação de suporte): confirmar maioridade e opt-in dos contatos, respeitar quem pediu para parar de receber mensagens, evitar muitos disparos sobre o mesmo assunto e não usar listas frias (o selo verificado não garante proteção contra bloqueio). Se quiser restringir mensagens ativas pela Kinbox em um canal oficial, ative **Apenas Receptivo** nas [Configurações do WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/configuracoes). Veja também [Problemas ao conectar ou enviar pelo WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/problemas-comuns).

## Variações

- a meta bloqueou minha conta comercial do whatsapp, a kinbox consegue desbloquear
- meu número oficial foi suspenso pela meta, como faço recurso pela kinbox
- a kinbox avisa quando a conta do whatsapp business toma restrição
- canal aparece conectado mas minha conta está restrita na meta
- o suporte da kinbox abre chamado na meta por bloqueio de conta
- o que significa o erro 131031 business account locked no whatsapp oficial
- posso criar um novo portfólio empresarial depois de bloqueio na meta
- meu número do whatsapp oficial foi bloqueado várias vezes, o que fazer

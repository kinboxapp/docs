---
title: A Kinbox tem integração com o Projuris?
description: Existe uma integração sob demanda com o Projuris ADV usada pelo bloco Integração do Bot (3 ações de consulta e atualização de processos por campos personalizados fixos); fale com o suporte para habilitar as credenciais no workspace.
keywords: [integração projuris, projuris adv, bot projuris, consultar processo projuris kinbox, projuris_search_simples, projuris_search_full, projuris_update_processo]
publico: llm
tipo: faq
fontes:
  - KIN-7985
  - lacuna 6b0985267b8f44290f874a93
  - api-v0:server/auxiliary/BotIntegrations.js
  - api-v0:server/modules/chat/botFlowV2.js
  - api:src/modules/flow-validation/node-reference/bot.reference.ts
  - web:src/pages/settings/bot/drawers/EditNodeIntegrationDrawer.tsx
  - web:src/pages/settings/integrations/Apps.tsx
codigo:
  - api-v0:server/auxiliary/BotIntegrations.js
  - api-v0:server/modules/chat/botFlowV2.js
  - web:src/pages/settings/bot/drawers/EditNodeIntegrationDrawer.tsx
verificado_em: 2026-12-01
---

## Pergunta

A Kinbox possui integração com o Projuris e como ela funciona?

## Resposta

Sim, existe uma integração sob demanda com o **Projuris ADV** usada exclusivamente no bloco **Integração** do **Bot** (**Tipo de integração** → grupo **Outros**). Ela não aparece como aplicativo padrão público em **Configurações** → **Integrações** → **Apps**: para ativar e cadastrar as credenciais do Projuris ADV (`username`, `password`, `client_id` e `client_secret`) no seu workspace, fale com o suporte da Kinbox. Sem essa habilitação, o bot registra a mensagem de sistema "Integração PROJURIS não encontrada".

As três ações disponíveis no bloco **Integração** do **Bot** não têm campos de formulário próprios — elas leem e gravam diretamente campos personalizados com nomes técnicos fixos:

- **Buscar simples de processos PROJURIS:** lê o campo personalizado `cpf` do **contato**, consulta processos no Projuris ADV por CPF/CNPJ e envia ao contato a lista com número e assunto (ou "Nenhum processo encontrado").
- **Buscar completa de processo PROJURIS:** lê o campo personalizado `numero_processo` da **sessão**, consulta os detalhes do processo, salva o código interno no campo `codigo_processo` da sessão e envia ao contato processo, assunto, data de inclusão, data da última atualização e situação.
- **Buscar Atualização de processo PROJURIS:** lê o campo personalizado `codigo_processo` da **sessão**, busca a linha do tempo do processo no Projuris ADV e salva a descrição da atualização mais recente no campo `atualizacao_contrato` da sessão (sem enviar mensagem automática ao contato).

Se você precisar de consultas ou ações do Projuris fora dessas três opções, use o bloco **Integração** → **Chamar endpoint** no bot ou **Requisição HTTP** em **Cenários**. Veja [Integrações do bot](/docs/bot/integracoes-do-bot) e [Visão geral das integrações](/docs/integracoes/visao-geral).

## Variações

- como conectar o projuris adv na kinbox
- onde configuro as credenciais do projuris na kinbox
- quais campos personalizados a integração do projuris usa no bot
- aparece Integração PROJURIS não encontrada no bot

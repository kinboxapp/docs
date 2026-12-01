---
title: Por que aparecem iniciais em vez da foto de perfil do contato na lista de conversas?
description: A Kinbox sempre mostra a foto do contato na lista de conversas quando há imagem salva; não há botão para alternar entre foto e iniciais nem modo compacto na lista.
keywords: [foto de perfil do contato, avatar do contato, iniciais na lista de conversas, foto do whatsapp não aparece, mostrar foto em vez das iniciais, modo compacto lista de conversas, atualizar foto do contato, design novo avatar]
publico: llm
tipo: faq
fontes:
  - lacuna 6b0ac9e57b8f44290f87e590
  - web:src/components-old/inbox/ConversationItem/index.tsx
  - web:src/components-old/ui/Avatar/index.tsx
  - web:src/pages/inbox/Conversations/index.tsx
  - web:src/pages/settings/profile/Profile.tsx
  - web:src/pages/crm/contacts/EditContact.tsx
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/controllers/WppController.js
codigo:
  - web:src/components-old/inbox/ConversationItem/index.tsx
  - web:src/components-old/ui/Avatar/index.tsx
  - web:src/pages/inbox/Conversations/index.tsx
  - web:src/pages/settings/profile/Profile.tsx
  - web:src/pages/crm/contacts/EditContact.tsx
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/controllers/WppController.js
verificado_em: 2026-12-01
---

## Pergunta

Existe uma opção para mostrar a foto de perfil do contato na lista de conversas em vez das iniciais no design novo?

## Resposta

Não existe uma opção para ligar ou desligar a foto de perfil na lista de conversas, nem um modo compacto para a lista. Tanto no design novo quanto no antigo, a Kinbox sempre mostra a foto quando o contato tem uma imagem salva e carregável; as iniciais aparecem apenas quando não há foto disponível para exibir.

Os motivos mais comuns para aparecerem iniciais (ou um ícone genérico) em vez da foto são:

- **Contato vindo do WhatsApp oficial:** a API oficial da Meta não envia a foto de perfil do contato nas mensagens recebidas, então o contato fica com iniciais até receber uma foto manualmente (ou por outro canal).
- **WhatsApp por QR Code:** a foto do contato é buscada automaticamente apenas quando uma sessão nova é aberta (ou ao importar histórico; na conexão **Express**, também ao reabrir uma conversa quando o contato ainda não tem foto). Se o contato ocultar a foto no WhatsApp ou se o link da imagem falhar ao carregar, a Kinbox mostra as iniciais.
- **Restrição de visualização no papel:** se o seu papel tiver **Esconder mensagens se não atribuído.** ou **Esconder mensagens se não atribuído, com botão de aceitar.**, conversas não atribuídas nem compartilhadas com você ocultam a foto e exibem um ícone genérico.

No design antigo, o cartão **Avatares** em **Configurações** → **Perfil** muda apenas o estilo exibido quando o contato **não** tem foto (por exemplo, **Iniciais** ou avatares ilustrados) — ele nunca esconde fotos reais. No design novo, esse cartão não existe e o padrão sem foto é sempre iniciais.

Não há botão para sincronizar a foto do WhatsApp sob demanda. Para colocar ou trocar a imagem manualmente, abra o contato, clique no avatar e selecione **Adicionar foto** ou **Alterar foto** (ou **Remover foto**). Veja mais em [Caixa de entrada: visão geral](/docs/conversas/caixa-de-entrada-do-kinbox) e [Contatos: encontrar, cadastrar, editar e excluir](/docs/conversas/clientes-contatos-e-organizacoes).

## Variações

- onde fica a opção para exibir a foto do contato na lista de conversas
- no design novo só aparecem as iniciais do contato e não a foto
- por que a foto de perfil do whatsapp não aparece no contato
- como atualizar a foto de avatar de um contato na kinbox
- existe modo compacto ou preferência de exibição de ícones na lista de conversas

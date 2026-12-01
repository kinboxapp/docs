---
title: Como iniciar uma conversa com o contato a partir de uma negociação no funil?
description: No cartão do funil só há atalho quando já existe conversa associada; para iniciar uma conversa nova a partir da negociação, abra o cartão Contato dentro da negociação e clique no ícone do WhatsApp em Celular.
keywords: [iniciar conversa a partir do negócio, enviar mensagem pelo funil crm, botão whatsapp no card do funil, abrir conversa pela negociação, associar conversa ao negócio, iniciar atendimento pelo crm]
publico: llm
tipo: faq
fontes:
  - lacuna 6b0dc3917b8f44290f88fdac
  - web:src/pages/crm/deals/DealCard.tsx
  - web:src/pages/crm/deals/ViewDeal/ViewDealHeader.tsx
  - web:src/pages/crm/deals/ViewDeal/index.tsx
  - web:src/pages/crm/deals/ViewDeal/AssociateConversationModal.tsx
  - web:src/pages/crm/contacts/EditContact.tsx
  - web:src/pages/crm/contacts/ContactProfile/ContactProfileHeader.tsx
  - web:src/components-old/inbox/NewMessageModal/index.tsx
  - api-v0:server/controllers/CallController.js
codigo:
  - web:src/pages/crm/deals/DealCard.tsx
  - web:src/pages/crm/deals/ViewDeal/**
  - web:src/pages/crm/contacts/EditContact.tsx
  - web:src/pages/crm/contacts/ContactProfile/ContactProfileHeader.tsx
  - web:src/components-old/inbox/NewMessageModal/index.tsx
  - api-v0:server/controllers/CallController.js
verificado_em: 2026-12-01
---

## Pergunta

Como iniciar uma conversa (enviar mensagem) com o contato a partir de uma negociação no funil do CRM?

## Resposta

O cartão do funil não tem botão para iniciar uma conversa nova — o ícone de conversa no cartão só aparece quando a negociação já tem uma conversa associada. Para mandar mensagem a partir de uma negociação sem conversa vinculada, abra o contato dentro da negociação:

1. Clique no cartão da negociação no funil para abri-la.
2. Clique no cartão **Contato** (na lateral da negociação) para abrir o painel **Contato**.
3. Em **Canais**, no campo **Celular**, clique no ícone do WhatsApp (**Enviar mensagem**) para abrir a janela **Enviar mensagem**.
4. Alternativa (inclusive para enviar por e-mail): no topo do painel **Contato**, clique em **Ver perfil completo** (exige a permissão **Gerenciar Contatos**) e use o botão **Enviar mensagem** no cabeçalho ou na aba **Conversas**.

O que acontece ao enviar:

- Se já existir uma sessão aberta com esse contato no canal escolhido, a mensagem segue na mesma sessão; se não existir (ou estiver resolvida), a Kinbox cria uma nova sessão atribuída a você.
- **Vínculo com a negociação:** a conversa iniciada pela janela **Enviar mensagem** não é associada automaticamente à negociação. Para vinculá-la, volte à negociação e use **⋯** → **Associar uma conversa** (que lista as conversas já existentes do contato). Quando já há vínculo, use **⋯** → **Ir para conversa** ou o ícone de conversa no cartão do funil.

Se o botão não aparecer ou o envio for bloqueado, confira as permissões do seu papel (**Esconder informações do contato**, **Esconder telefone**, **Ver telefone de contatos privados** e restrições de chat ativo) e se o canal permite chat ativo. Veja mais em [Trabalhar com negociações no funil](/docs/crm/gerenciando-funil-de-vendas) e [Iniciar uma conversa com um contato](/docs/conversas/iniciar-conversa).

## Variações

- onde fica o botão de enviar mensagem dentro de um negócio no crm
- não aparece ícone de conversa no card do funil
- como mandar whatsapp para o cliente direto da negociação
- por que a conversa que iniciei pelo negócio não ficou vinculada ao card
- associar uma conversa no negócio só mostra conversas antigas

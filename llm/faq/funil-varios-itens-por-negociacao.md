---
title: Dá para ter várias negociações ou vários itens em um mesmo cartão do funil?
description: Cada negociação é um cartão; para vários itens use os produtos da negociação, e para ver todas as negociações de um contato use o perfil do contato.
keywords: [várias negociações no mesmo card, um card por paciente, vários produtos na negociação, variações de produto, agrupar negociações, negociações do contato, cartão com várias negociações, produto com variação]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-08-38
  - web:src/pages/crm/deals/ViewDeal/DealInfo.tsx
  - web:src/pages/crm/deals/ViewDeal/ChooseProductsModal.tsx
  - web:src/pages/crm/contacts/people/ContactProfile/ContactDeals.tsx
codigo:
  - web:src/pages/crm/deals/ViewDeal/**
  - web:src/pages/crm/contacts/people/ContactProfile/**
verificado_em: 2026-12-01
---

## Pergunta

Dá para ter várias negociações ou vários itens em um mesmo cartão do funil?

## Resposta

Não existe cartão que agrupe várias negociações no funil: na Kinbox, cada negociação é individual e aparece como um cartão separado no quadro.

Como organizar vários itens, atendimentos ou negociações de um mesmo contato:

- **Vários itens na mesma negociação (produtos):** dentro da negociação, clique em **Add produto** para adicionar vários produtos, definindo **Produtos**, **Preço**, **Quantidade**, **Desconto** e **Total** por item; com produtos vinculados, o **Total** vira o valor da negociação. Só entram produtos ativos cadastrados em **Configurações** → **CRM** → **Produtos** (veja [Criar e gerenciar produtos](/docs/crm/criar-e-gerenciar-produtos)).
- **Variações de produto:** não existe campo de variação na seleção de produtos. Cada variação precisa estar cadastrada como um produto separado ou descrita na negociação por campo personalizado ou pela descrição.
- **Ver todas as negociações do mesmo contato:** abra o perfil do contato na aba **Negociações** (que resume quantas negociações estão abertas, ganhas e perdidas e traz o botão **Nova negociação**) ou consulte a seção **Negociações** no painel **Detalhes** da conversa.
- **Registrar vários passos ou consultas na mesma negociação:** use **Tarefas**, comentários, arquivos e o histórico dentro da negociação para acompanhar vários passos ou atendimentos do mesmo contato (veja [Criar e acompanhar tarefas](/docs/tarefas/criando-e-gerenciando-tarefas) e [Trabalhar com negociações no funil](/docs/crm/gerenciando-funil-de-vendas)).

## Variações

- consigo agrupar várias negociações do mesmo contato em um só cartão do funil
- dá para colocar vários pacientes ou pedidos no mesmo card
- como adicionar mais de um produto na mesma negociação
- existe campo de variação de produto na negociação
- onde vejo todas as negociações abertas e ganhas de um contato
- como registrar várias consultas de um mesmo cliente no funil

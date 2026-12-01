---
title: Quando o contato volta a comprar ou responde, a Kinbox cria outra negociação?
description: A Kinbox não cria negociação sozinha quando o contato volta; quem cria é uma pessoa ou uma automação, bot ou agente de IA, e a regra Máximo de negócios abertos por contato evita duplicidade.
keywords: [cliente voltou nova negociação, negociação duplicada, duas negociações para o mesmo contato, recompra negociação, lead novo depois de resolver, automação criando negociação duplicada, máximo de negócios abertos por contato, reabrir conversa nova sessão]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-08-25
  - api:src/modules/deals/deals.service.ts
  - api-v0:server/controllers/AutomationEventsController.js
  - web:src/pages/crm/contacts/people/ContactProfile/ContactDeals.tsx
codigo:
  - api:src/modules/deals/deals.service.ts
  - api-v0:server/controllers/AutomationEventsController.js
  - web:src/pages/crm/contacts/people/ContactProfile/**
verificado_em: 2026-12-01
---

## Pergunta

Quando o contato volta a comprar ou responde, a Kinbox cria outra negociação?

## Resposta

Não — a Kinbox não cria uma negociação sozinha só porque o contato voltou a responder ou a comprar. Toda negociação é criada por um membro, por uma automação (ação **Criar negociação**), por um bot, por um agente de IA ou por uma importação.

- **Por que aparecem negociações duplicadas:** a ação **Criar negociação** das automações sempre cria uma negociação nova, sem verificar se o contato já tem uma negociação aberta. A duplicidade costuma ocorrer quando uma automação cria a negociação e um membro cria outra manualmente, ou quando duas automações criam negociações para o mesmo contato.
- **Como evitar duplicidade:** deixe apenas uma origem criando negociações ou ligue, no funil, a regra **Máximo de negócios abertos por contato** (em **Funil Operacional**, **Máximo de tickets abertos por contato**) com valor `1`. Essa regra conta as negociações abertas do contato no mesmo funil e vale para contatos que já existiam no workspace. Para a criação manual por membros, também existem as restrições de papel **Não pode criar negócio se já contato tiver um negócio aberto** e a variante para negócio aberto atribuído a outro membro. Veja [Motivos de perda, campos obrigatórios e regras do funil](/docs/crm/motivos-de-perda-e-regras).
- **Contato que responde depois de a conversa ser resolvida:** se você usa uma automação com o gatilho **Nova conversa ou sessão**, ela dispara quando o contato manda mensagem que abre uma sessão nova (ou a primeira conversa), e não em uma sessão que já está aberta. Dentro do **Tempo de tolerância ao resolver conversa**, a sessão reaberta continua sendo a mesma e o gatilho não dispara novamente; fora desse prazo, abre uma sessão nova e o gatilho pode disparar. Veja [Conversas, sessões e status](/docs/conceitos/conversas-e-sessoes) e [Automações: gatilhos, condições e ações](/docs/automacao/gatilhos-e-acoes).
- **Nova compra do mesmo contato:** sem uma regra que impeça, um contato pode ter várias negociações (inclusive abertas), que aparecem como cartões separados no quadro do funil e ficam resumidas na aba **Negociações** do perfil do contato (abertas, ganhas e perdidas). Para uma nova compra, você pode criar uma **Nova negociação** ou adicionar itens à negociação existente clicando em **Add produto**.

## Variações

- quando o cliente volta a chamar depois de resolver cria novo negócio no funil?
- por que estão aparecendo negociações duplicadas para o mesmo contato
- como impedir a automação de criar duas negociações para o mesmo cliente
- cliente que já comprou quer comprar de novo, crio outra negociação?
- reabrir uma conversa resolvida dispara a automação de criar negociação?
- como limitar o número de negócios abertos por contato no funil

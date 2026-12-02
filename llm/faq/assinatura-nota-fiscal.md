---
title: Como funciona a nota fiscal da mensalidade, correção de nota errada e nota de recarga?
description: A nota fiscal da mensalidade sai em 2 a 5 dias após o pagamento em Configurações → Assinatura → Faturas; correção de nota errada sai em até 48 horas e notas de recarga de saldo ou SMS podem ser pedidas ao suporte.
keywords: [nota fiscal, nf, baixar nota fiscal, pedir nota fiscal, nota fiscal mensalidade, nfse, nota fiscal não aparece, prazo nota fiscal, nota fiscal antes do pagamento, nota fiscal errada, corrigir nota fiscal, retenção de impostos, nota fiscal recarga saldo ia, nota fiscal créditos sms]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-01-04
  - lacuna politica-comercial-08
  - lacuna politica-comercial-09
  - lacuna politica-comercial-10
  - web:src/pages/settings/billing/v2/Invoices.tsx
  - api-v0:server/controllers/NewPaymentController.js
  - api-v0:server/modules/scheduler/NewPaymentScheduler.js
codigo:
  - web:src/pages/settings/billing/v2/Invoices.tsx
  - api-v0:server/controllers/NewPaymentController.js
  - api-v0:server/modules/scheduler/NewPaymentScheduler.js
verificado_em: 2026-12-02
---

## Pergunta

Como baixo a nota fiscal da mensalidade, qual o prazo de emissão, como corrigir uma nota errada e como pedir nota de recarga?

## Resposta

A nota fiscal da mensalidade é emitida **depois do pagamento, em 2 a 5 dias** — ela não é emitida antes do pagamento. Quando o PDF estiver disponível, vá em **Configurações** → **Assinatura** → **Faturas**, abra o menu **...** da fatura e clique em **Baixar nota fiscal** (acessível para o proprietário e membros com a permissão **Assinatura**).

- **Se a opção não aparecer:** o botão **Baixar nota fiscal** só aparece quando o PDF da nota estiver disponível para aquela fatura (faturas pagas no cartão que ainda não têm nota disponível não mostram o menu **...**). Se passar do prazo ou não aparecer, fale com o suporte informando o nome do workspace e o mês da mensalidade.
- **Nota fiscal com erro:** informe ao suporte os dados que precisam de correção (dados da empresa, valor ou retenção de impostos). A nota errada é cancelada e a nova é emitida em até **48 horas**.
- **Nota fiscal de recarga (saldo de IA e créditos de SMS):** sim, a Kinbox emite a pedido. Informe ao suporte o **valor** e o **mês** da recarga. A nota de recarga pode sair junto com a nota da mensalidade.

Veja mais em [Faturas, boletos e nota fiscal](/docs/assinatura/faturas).

## Variações

- onde encontro e como baixo a nota fiscal da mensalidade
- quantos dias depois do pagamento sai a nota fiscal da kinbox
- vocês emitem a nota fiscal antes do pagamento do boleto
- minha nota fiscal saiu com cnpj, valor ou retenção de imposto errado, como corrigir
- a kinbox emite nota fiscal para recarga de saldo de ia e créditos de sms
- a opção baixar nota fiscal não aparece na minha fatura
- em quanto tempo sai a nova nota fiscal depois de pedir correção

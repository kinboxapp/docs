---
title: Como troco o cartão ou a forma de pagamento?
description: Troque a forma de pagamento, o cartão ou os dados de cobrança em Configurações → Assinatura → Mudar plano sem alterar as quantidades do plano, ou use Tentar pagar novamente quando o cartão falhar.
keywords: [trocar cartão, mudar cartão, alterar cartão, trocar forma de pagamento, mudar forma de pagamento, mudar de boleto para cartão, cartão recusado, dados de cobrança, alterar e-mail de cobrança, trocar cpf por cnpj]
publico: llm
tipo: faq
fontes:
  - web:src/pages/settings/billing/v2/RetryPaymentModal.tsx
  - web:src/pages/settings/billing/v2/CheckoutModal.tsx
  - api-v0:server/controllers/NewPaymentController.js
  - lacuna suporte-01-06
  - lacuna suporte-01-20
  - lacuna suporte-01-29
  - KIN-8000
  - kinboxapp/kinbox-web#1011
codigo:
  - web:src/pages/settings/billing/v2/Checkout.tsx
  - web:src/pages/settings/billing/v2/CheckoutModal.tsx
  - web:src/pages/settings/billing/v2/CheckoutCard.tsx
  - web:src/pages/settings/billing/v2/BillingDataFormFields.tsx
  - web:src/pages/settings/billing/v2/CreditCardPicker.tsx
  - web:src/pages/settings/billing/AddBalanceModal/index.tsx
  - api-v0:server/controllers/NewPaymentController.js
verificado_em: 2026-11-26
---

## Pergunta

Como troco o cartão ou a forma de pagamento?

## Resposta

Para trocar a forma de pagamento, atualizar o cartão ou alterar os dados de cobrança sem mudar o plano, vá em **Configurações** → **Assinatura** → **Mudar plano** → **Alterar Plano** (sem mexer nas quantidades) → **Continuar** → escolha **Pix**, **Boleto** ou **Cartão de crédito** em **Método de pagamento** → **Contratar**. Essa opção aparece para quem tem a permissão **Assinatura** ou é o proprietário, exceto em planos gerenciados por parceiro (se a assinatura estiver cancelada ou no teste grátis, use **Assinar um plano**).

- **Trocar a forma de pagamento ou o cartão:** o painel **Método de pagamento** abre com o método atual da assinatura (se for **Cartão de crédito**, o cartão usado na assinatura já vem marcado; sem método salvo, abre com **Boleto**). Selecione **Pix**, **Boleto** ou **Cartão de crédito**. No **Cartão de crédito**, escolha um cartão salvo ou clique em **Adicionar novo cartão** para habilitar **Contratar**. A forma escolhida vale para as próximas faturas; ao confirmar em **Contratar**, faturas em aberto são canceladas (boletos e códigos Pix gerados antes deixam de valer) e uma nova fatura só sai na hora se faltam 5 dias ou menos para **Expira em** ou se já passou — fora disso, o novo cartão só é cobrado quando a próxima fatura for gerada (5 dias antes de **Expira em**). Pagar um link avulso ou recarregar o saldo não muda a forma de pagamento da assinatura.
- **Alterar só os dados de cobrança ou os e-mails:** no painel **Dados de cobrança**, edite **Nome**, **E-mails de cobrança** (separados por vírgula), **Número de telefone**, **Tipo de pessoa**, **CPF** ou **CNPJ** e **Endereço** e clique em **Continuar**. Os dados ficam salvos ao clicar em **Continuar**, sem precisar concluir a contratação, e valem para as próximas faturas. Para uma fatura já emitida com dado errado, fale com o suporte.
- **Cartão recusado em uma fatura:** vá em **Configurações** → **Assinatura** → **Faturas**, abra o menu **...** da fatura com status **Falha ao pagar** e, se a opção aparecer, clique em **Tentar pagar novamente**. Ela só aparece quando a mensalidade mais recente está recusada, é do período atual e a assinatura **PRO** não cancelada está no cartão. Escolha outro cartão salvo ou clique em **Adicionar novo cartão** e confirme o pagamento. Se for aprovado, esse cartão passa a ser usado nas próximas cobranças. Se a opção não aparecer, fale com o suporte.

Veja mais em [Assinar ou mudar o plano](/docs/assinatura/assinar-ou-mudar-plano) e [Faturas, boletos e nota fiscal](/docs/assinatura/faturas).

## Variações

- quero mudar o pagamento de boleto para cartão de crédito
- como cadastrar um novo cartão de crédito na assinatura
- meu cartão venceu como atualizo na kinbox
- posso mudar minha assinatura de cartão para pix ou boleto
- onde altero os dados de cobrança e e-mail das faturas
- pagamento recusado como pagar com outro cartão
- como mudo o e-mail que recebe a fatura
- como troco o cnpj da cobrança

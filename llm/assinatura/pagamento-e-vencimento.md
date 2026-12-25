---
title: "Assinatura: pagamento, vencimento e faturas, regras e diagnóstico"
description: Regras detalhadas de quando a fatura sai, quando cartão, boleto e Pix são cobrados, o que cancela uma fatura, como o vencimento avança e como diagnosticar "paguei e continua bloqueado".
keywords: [paguei e continua bloqueado, fatura cancelada, boleto cancelado, pix expirado, vencimento da assinatura, cobrança no cartão, quando o cartão é cobrado, carência, compensação do boleto, dda, expira em, pagar com saldo, saldo mínimo]
publico: llm
tipo: referencia
fontes:
  - KIN-7936
  - kinboxapp/kinbox-api-v0#165
  - kinboxapp/kinbox-web#950
  - lacuna suporte-01-02
  - lacuna suporte-01-10
  - lacuna suporte-01-13
  - lacuna suporte-01-14
  - lacuna suporte-01-15
  - lacuna suporte-01-22
  - api-v0:server/controllers/NewPaymentController.js
  - api-v0:server/modules/scheduler/NewPaymentScheduler.js
  - web:src/pages/settings/billing/v2/UpcomingInvoiceAlert.tsx
  - web:src/pages/settings/billing/v2/CheckoutModal.tsx
  - web:src/stores/sessionStore.jsx
  - KIN-8045
  - kinboxapp/kinbox-api-v0#203
  - kinboxapp/kinbox-web#1030
  - web:src/pages/settings/billing/v2/InvoiceDaysBeforeSetting.tsx
  - api-v0:server/routes/NewPaymentRoutes.js
codigo:
  - api-v0:server/controllers/NewPaymentController.js
  - api-v0:server/routes/NewPaymentRoutes.js
  - api-v0:server/modules/scheduler/NewPaymentScheduler.js
  - api-v0:server/modules/payment/**
  - web:src/pages/settings/billing/v2/**
  - web:src/stores/sessionStore.jsx
verificado_em: 2026-12-24
---

Regras de datas, cobrança, cancelamento de faturas e diagnóstico de pagamento da assinatura. Páginas para pessoas: [Faturas, boletos e nota fiscal](/docs/assinatura/faturas), [Pagar a mensalidade com o saldo da carteira](/docs/assinatura/pagar-com-saldo), [Minha assinatura venceu ou o pagamento falhou](/docs/assinatura/assinatura-vencida) e [Assinar ou mudar o plano](/docs/assinatura/assinar-ou-mudar-plano).

## Quando cada coisa acontece

| Evento | Regra |
| --- | --- |
| Geração da fatura mensal (assinatura **PRO** não cancelada) | Gerada automaticamente 5 dias antes de **Expira em** por padrão; no **Boleto**, em assinaturas **PRO** ativas no novo sistema de pagamento, pode ser configurada de **1 dia antes** até **10 dias antes** em **Emissão do boleto** (**Cartão de crédito** e **Pix** continuam em 5 dias). A janela de geração automática vai de N dias antes (N = escolha no boleto; 5 nas demais formas) até 4 dias depois de **Expira em**. |
| Cobrança no **Cartão de crédito** | Feita na hora em que a fatura é gerada (5 dias antes de **Expira em** no ciclo normal). |
| Vencimento do **Boleto** | Na data de **Expira em**; se a assinatura já estava expirada ao gerar a fatura, vence no fim do dia da geração. |
| Vencimento do **Pix** da mensalidade | 6 dias depois de **Expira em**. |
| Carência após **Expira em** | 3 dias (as restrições de assinatura vencida começam no 4º dia depois de **Expira em**). |
| Avanço de **Expira em** no pagamento (ciclo normal) | Avança 1 mês mantendo o mesmo dia. |
| Avanço de **Expira em** após bloqueio longo (mais de 30 dias bloqueado) | O novo período conta a partir da data do pagamento. |

## O que cancela uma fatura

- Confirmar **Mudar plano** → **Contratar** (mesmo mantendo as mesmas quantidades) ou clicar em **Cancelar assinatura** cancela todas as faturas de mensalidade que aguardam pagamento.
- Pagar uma fatura já cancelada (por exemplo, um boleto ou código Pix salvo antes de uma mudança de plano) não é aplicado à assinatura e não libera o acesso. O pagamento válido é sempre o da fatura listada como **Não pago** em **Faturas**.
- Ao confirmar **Contratar**, uma fatura nova só é gerada na hora em três situações: primeira assinatura (saindo do teste grátis), quando faltam 5 dias ou menos para **Expira em** (essa regra de 5 dias vale para todas as formas de pagamento, mesmo que **Emissão do boleto** esteja em outro prazo), ou quando **Expira em** já passou. Fora disso, a próxima fatura sai 5 dias antes de **Expira em** (ou na antecedência escolhida de 1 a 10 dias em **Emissão do boleto**, no **Boleto** de assinatura **PRO** ativa no novo sistema de pagamento).
- Para gerar uma fatura nova ou trocar a forma de pagamento, consulte [Assinar ou mudar o plano](/docs/assinatura/assinar-ou-mudar-plano).

## Diagnóstico: paguei e continua bloqueado ou com aviso

| Situação | Causa provável | O que fazer |
| --- | --- | --- |
| Pagamento recente por **Boleto** | A compensação bancária do boleto pode levar até 2 dias úteis. | Aguarde até 2 dias úteis; se passar do prazo, fale com o suporte com o comprovante, o nome do workspace e a data em **Expira em**. |
| Pagamento por **Pix** ou boleto já compensado, mas o aviso não sumiu | A tela ainda mostra o status anterior carregado na sessão. | Atualize a página ou saia e entre de novo na Kinbox. |
| Boleto ou código Pix pago havia sido salvo antes de mudar o plano | A fatura foi cancelada por **Mudar plano** → **Contratar** e pagamentos em faturas canceladas não são aplicados à assinatura. | Confira qual fatura aparece como **Não pago** em **Faturas** e fale com o suporte com o comprovante. |
| Pix feito pela tela de **Carteira** | Recarga de saldo (**Histórico de recargas**) é separada da mensalidade (**Faturas**) e não renova a assinatura sozinha. | Pague a fatura em aberto em **Faturas** (veja [Faturas, boletos e nota fiscal](/docs/assinatura/faturas)) ou, se já houver saldo suficiente na carteira e a assinatura **PRO ativa** estiver no novo sistema de pagamento, use **Pagar com saldo** na fatura mais recente (veja [Pagar a mensalidade com o saldo da carteira](/docs/assinatura/pagar-com-saldo)). |
| Mesmo e-mail em mais de um workspace | A faixa de aviso mostra o status do workspace aberto no momento (que pode ser outro workspace cancelado, expirado ou em teste). | Troque para o workspace certo em [Trocar de workspace](/docs/conta/trocar-de-workspace). |
| Tentativa de pagar um Pix antigo | O Pix da mensalidade vence 6 dias depois de **Expira em** e deixa de valer após esse prazo. | Gere uma fatura nova por **Pagar agora** (se aparecer) ou por **Mudar plano** → **Contratar** (veja [Assinar ou mudar o plano](/docs/assinatura/assinar-ou-mudar-plano)). |

## Diagnóstico: cartão cadastrado, mas vencido

| Situação | Causa provável | O que fazer |
| --- | --- | --- |
| Faixa mostra "Sua assinatura vence em..." em vez de "Sua assinatura será renovada automaticamente em..." | Há um cartão salvo, mas a forma de pagamento da assinatura está definida como **Boleto** ou **Pix** (o cartão só é cobrado quando a assinatura está em **Cartão de crédito**). | Troque a forma de pagamento para **Cartão de crédito** em [Assinar ou mudar o plano](/docs/assinatura/assinar-ou-mudar-plano) (para quem tem a permissão **Assinatura** e fora de plano gerenciado pelo parceiro). |
| Fatura mais recente aparece com status **Falha ao pagar** | A cobrança feita 5 dias antes de **Expira em** foi recusada e a Kinbox não cobra de novo sozinha. | Clique em **Falha ao pagar** para ver o erro e use **Tentar pagar novamente** se a opção aparecer (veja [Faturas, boletos e nota fiscal](/docs/assinatura/faturas)). |
| Cartão válido, mas cobrança recusada | O banco ou a operadora bloqueou a cobrança recorrente, internacional ou por limite/segurança. | Confirme com o banco ou a operadora antes de tentar de novo, ou regularize por **Pix** ou **Boleto**. |
| Erro indicando cartão de outro sistema de pagamento ou inválido | O cartão salvo não é aceito pelo sistema atual de cobrança. | Cadastre o cartão novamente com **Adicionar novo cartão** em **Tentar pagar novamente** ou em **Mudar plano** → **Contratar**. |

## Diagnóstico: boleto ou Pix com problema

- **Boleto cancelado ou com vencimento antigo:** o boleto vence em **Expira em** (ou no fim do dia da geração, se a assinatura já venceu). **Mudar plano** → **Contratar** e **Cancelar assinatura** cancelam faturas em aberto. Use a fatura **Não pago** em **Faturas**; se não houver, use **Gerar boleto agora** (se aparecer) ou **Mudar plano** → **Contratar** quando faltarem 5 dias ou menos ou o vencimento já tiver passado (veja [Faturas, boletos e nota fiscal](/docs/assinatura/faturas)).
- **Boleto não aparece no DDA do banco:** quando a assinatura está configurada em **Pix** ou **Cartão de crédito**, não há boleto gerado e, portanto, nenhuma cobrança aparece no DDA. Para ter boleto, troque a forma de pagamento em [Assinar ou mudar o plano](/docs/assinatura/assinar-ou-mudar-plano).
- **QR Code ou código Pix expirado ou recusado:** o Pix da mensalidade vence 6 dias depois de **Expira em**, e códigos Pix anteriores a uma mudança de plano estão cancelados. Atualize a página se houver erro de exibição; gere outro Pix por **Pagar agora** (se aparecer) ou por **Mudar plano** → **Contratar** (que abre "Pagar com Pix" com QR Code, **Copiar código PIX** e "Aguardando confirmação do pagamento..."). Se o código continuar falhando nos bancos, escolha **Boleto** ou **Cartão de crédito**.

## Pagamento com saldo: regras, saldo mínimo e bloqueios

- **Elegibilidade:** proprietário ou membro com a permissão **Assinatura**; assinatura **PRO ativa** (não teste grátis nem cancelada) no novo sistema de pagamento; fatura mais recente do período atual com valor igual ao do plano atual; boleto ou Pix em aberto emitido pelo Asaas (boleto/Pix do Pagar.me não é elegível) ou fatura de cartão com **Falha ao pagar**. Só aceita pagamento do valor total (sem pagamento parcial).
- **Faturas e vencimento:** em boleto/Pix em aberto, a fatura antiga fica **Cancelado** (a cobrança antiga é cancelada) e uma fatura nova entra como **Pago** com forma **Saldo**; em cartão com falha, a fatura antiga permanece como **Falha ao pagar** e o cartão não é cobrado. **Expira em** avança para o próximo vencimento mantendo o dia; se o acesso estava bloqueado há mais de 30 dias (bloqueio começa no 4º dia após o vencimento), o novo período conta a partir da data do pagamento. Não gera nova nota fiscal.
- **Saldo mínimo de R$ 5:** se o saldo após o pagamento ficar abaixo de R$ 5 e a assinatura **não estava vencida** (vencimento hoje ou no futuro), o saldo é ajustado para R$ 5. Se o pagamento for feito com a assinatura já vencida, esse ajuste não acontece.
- **Bloqueios e falhas:** há trava de 60 segundos por workspace contra clique duplo ou duas abas (compartilhada com geração antecipada e reprocessamento) e limite de 5 tentativas a cada 5 minutos por workspace (compartilhado com **Tentar pagar novamente** e geração antecipada). Se falhar antes de a fatura nova ficar paga, o saldo é devolvido; se a fatura nova ficar paga mas a assinatura não for liberada, o saldo não é devolvido e aparece `"O pagamento com saldo foi registrado, mas não foi possível liberar a assinatura. Entre em contato com o suporte"`.

## Vencimento: não pode ser alterado

- Não existe opção na tela para alterar a data de vencimento da assinatura; a página **Assinatura** apenas exibe **Expira em**.
- O dia do primeiro ciclo é o dia da contratação. Cada pagamento avança **Expira em** um mês mantendo o dia.
- Se o acesso ficar bloqueado há mais de 30 dias antes do pagamento, o novo período passa a contar da data do pagamento.
- No **Boleto** de assinatura **PRO** ativa no novo sistema de pagamento, o seletor **Emissão do boleto** (de **1 dia antes** até **10 dias antes**, padrão de 5 dias) muda apenas a data de emissão e envio por e-mail; o boleto continua vencendo em **Expira em**.

## Textos na tela

| Texto exibido | Quando aparece |
| --- | --- |
| "A próxima cobrança será feita automaticamente no seu cartão em `{{data}}`." | Assinatura no **Cartão de crédito**; mostra a data de 5 dias antes de **Expira em**. |
| "Sua assinatura será renovada automaticamente em `{{data}}`, daqui a `{{tempo}}`." | Assinatura **PRO** não cancelada no **Cartão de crédito**, com vencimento futuro. |
| "Sua assinatura vence em `{{data}}`, daqui a `{{tempo}}`." | Assinatura **PRO** não cancelada em **Boleto** ou **Pix**, com vencimento futuro. |
| "Sua fatura será disponibilizada e enviada por e-mail em `{{data}}`." | Assinatura em **Boleto** ou **Pix** antes da geração da fatura (5 dias antes de **Expira em** no **Pix** e por padrão; no **Boleto** de assinatura **PRO** ativa no novo sistema de pagamento, usa os dias escolhidos em **Emissão do boleto**). |
| "Pagamento confirmado! Seu plano foi ativado." | Painel de checkout após a confirmação do pagamento por **Pix** (verificada a cada 10 segundos enquanto o painel está aberto). |

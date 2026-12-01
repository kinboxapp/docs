---
title: O VoIP da Kinbox tem número exclusivo, integra com PABX virtual ou liga para outros países? Posso testar antes?
description: O que existe e o que não existe no VoIP da Kinbox sobre número de saída, PABX virtual, ligações internacionais e como fazer uma ligação de teste.
keywords: [voip número exclusivo, integrar pabx virtual kinbox, voip recebe ligações, escolher número de saída voip, ligar para outros países voip, testar voip kinbox, conta pré-paga voip]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-06-28
  - web:src/pages/settings/voip/index.tsx
  - web:src/pages/settings/channels/voip/voip.helper.ts
codigo:
  - web:src/pages/settings/voip/**
  - web:src/pages/settings/channels/voip/**
verificado_em: 2026-12-01
---

## Pergunta

O VoIP da Kinbox tem número exclusivo, integra com PABX virtual ou liga para outros países? Posso testar antes?

## Resposta

A Kinbox não tem tela para escolher número de saída ou ramal nem integração com PABX virtual, e o VoIP apenas faz ligações — ele não recebe ligações telefônicas.

- **Opções disponíveis na tela:** em **Configurações** → **Chat** → **Voip** existem apenas **Gravar chamadas**, **Personalizar resumo** e **Usar SIP reserva**.
- **Sem conta pré-paga separada:** as ligações VoIP usam o saldo da carteira do próprio workspace, sem uma conta VoIP pré-paga à parte.
- **Como testar antes:** cadastre um contato com o seu próprio telefone (por exemplo, `+55 11 90000-0001`), abra a conversa dele na **Caixa de entrada** e clique no botão de telefone (se aparecer o menu, escolha **Ligar por telefone (VoIP)**); a ligação exige ser proprietário do workspace ou ter a permissão **Pode ligar para o contato**, além de saldo na carteira.
- **Números de outros países:** antes de discar, a Kinbox ajusta o telefone do contato para o formato internacional — números brasileiros recebem `+55` (e o nono dígito `9` em celulares de 8 dígitos) e números de outros países recebem `+`. A cobrança por minuto aplicada pela Kinbox é igual para qualquer destino; se você precisa ligar para um país específico, faça uma ligação de teste para confirmar a rota.

Veja mais em [Ligações na Kinbox: WhatsApp oficial e telefone](/docs/canais/ligacoes/visao-geral), [Ligar para um contato por telefone (VoIP)](/docs/canais/ligacoes/ligar-por-telefone) e [Configurações de VoIP: gravação, resumo por IA e SIP reserva](/docs/canais/ligacoes/configuracoes-voip).

## Variações

- posso conectar meu pabx virtual ou central telefônica na kinbox
- consigo escolher qual número aparece para o cliente na ligação voip
- o voip da kinbox recebe chamadas ou só faz ligações
- dá para ligar pelo voip para números fora do brasil
- como testar o voip da kinbox antes de usar com clientes
- preciso criar uma conta voip pré-paga separada da carteira

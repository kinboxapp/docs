---
title: O VoIP da Kinbox tem número exclusivo, integra com PABX virtual ou liga para outros países? Posso testar antes?
description: Por padrão o VoIP sai por um número geral, mas existe a opção de número exclusivo contratada à parte com o time da Kinbox; não integra com PABX virtual e ligações para os EUA são cobradas por minuto.
keywords: [voip número exclusivo, slot extra voip, integrar pabx virtual kinbox, voip recebe ligações, escolher número de saída voip, ligar para outros países voip, ligar para eua voip, testar voip kinbox, conta pré-paga voip]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-06-28
  - lacuna politica-comercial-18
  - web:src/pages/settings/voip/index.tsx
  - web:src/pages/settings/channels/voip/voip.helper.ts
codigo:
  - web:src/pages/settings/voip/**
  - web:src/pages/settings/channels/voip/**
verificado_em: 2026-12-02
---

## Pergunta

O VoIP da Kinbox tem número exclusivo, integra com PABX virtual ou liga para outros países? Posso testar antes?

## Resposta

Por padrão, as ligações por telefone (VoIP) saem por um número geral, e a Kinbox não tem tela para escolher número de saída ou ramal nem integração com PABX virtual; o VoIP também apenas faz ligações (não recebe chamadas telefônicas).

- **Número exclusivo:** existe a opção de número exclusivo, contratada à parte como um "slot extra" com valor de referência de **R$ 70** (valor de referência, pode mudar — a contratação é feita com uma pessoa do time da Kinbox, que confirma os valores atualizados).
- **Opções disponíveis na tela:** em **Configurações** → **Chat** → **Voip** existem apenas **Gravar chamadas**, **Personalizar resumo** e **Usar SIP reserva**.
- **Sem conta pré-paga separada:** as ligações VoIP usam o saldo da carteira do próprio workspace, sem uma conta VoIP pré-paga à parte.
- **Como testar antes:** cadastre um contato com o seu próprio telefone (por exemplo, `+55 11 90000-0001`), abra a conversa dele na **Caixa de entrada** e clique no botão de telefone (se aparecer o menu, escolha **Ligar por telefone (VoIP)**); a ligação exige ser proprietário do workspace ou ter a permissão **Pode ligar para o contato**, além de saldo na carteira.
- **Ligações para os EUA e outros países:** ligações para os Estados Unidos (EUA) são cobradas por minuto. Antes de discar, a Kinbox ajusta o telefone do contato para o formato internacional — números brasileiros recebem `+55` (e o nono dígito `9` em celulares de 8 dígitos) e números de outros países recebem `+`. Se você precisa ligar para um país específico, faça uma ligação de teste para confirmar a rota.

Veja mais em [Ligações na Kinbox: WhatsApp oficial e telefone](/docs/canais/ligacoes/visao-geral), [Ligar para um contato por telefone (VoIP)](/docs/canais/ligacoes/ligar-por-telefone) e [Configurações de VoIP: gravação, resumo por IA e SIP reserva](/docs/canais/ligacoes/configuracoes-voip).

## Variações

- posso contratar um número exclusivo ou próprio para o voip da kinbox
- posso conectar meu pabx virtual ou central telefônica na kinbox
- consigo escolher qual número aparece para o cliente na ligação voip
- o voip da kinbox recebe chamadas ou só faz ligações
- dá para ligar pelo voip para os estados unidos ou outros países
- como testar o voip da kinbox antes de usar com clientes
- quanto custa ter um número exclusivo no voip

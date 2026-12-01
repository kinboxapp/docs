---
title: Como redistribuir a conversa quando o atendente não responde em alguns minutos?
description: Use uma automação com o gatilho Tempo sem nenhuma resposta do membro na sessão nova e a ação Atribuir, e o gatilho Ao membro ficar online para distribuir de manhã o que ficou sem atendimento.
keywords: [redistribuir conversa, transferir se o vendedor não responder, tempo sem resposta do atendente, passar conversa para outro membro, conversa parada, automação de transferência, sem operador à noite, distribuir de manhã]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-07-29
  - web:src/pages/settings/automations/EditAutomations.tsx
  - web:src/components-old/forms/ActionsInput/index.tsx
codigo:
  - web:src/pages/settings/automations/**
  - web:src/components-old/forms/ActionsInput/index.tsx
verificado_em: 2026-12-01
---

## Pergunta

Como redistribuir uma conversa automaticamente quando o atendente não responde em alguns minutos?

## Resposta

Crie em **Configurações** → **Automação** → **Automações** uma automação com o gatilho **Tempo sem nenhuma resposta do membro na sessão nova** e a ação **Atribuir** (ou **Mover para grupo**).

- **Gatilho:** selecione **Tempo sem nenhuma resposta do membro na sessão nova** e defina os minutos (mínimo 1; pode haver atraso de até 3 minutos). Ele dispara depois desse tempo, contado desde que o contato abriu a sessão, se nenhum membro respondeu; se um membro responder antes, o gatilho não dispara.
- **Condições (opcional):** use **Horário** (em "dentro de") para a regra rodar só no horário comercial; também existe a condição **Atribuído**.
- **Ação:** escolha **Atribuir** → **Atribuir usando uma atribuição automática** e selecione a regra desejada (a regra escolhida roda mesmo desligada na lista), ou escolha **Mover para grupo** (que também permite **Atribuir ciclicamente a um grupo**).
- **Disponibilidade:** as regras de rodízio e de "menos atendimentos" só escolhem membros **disponíveis** (e as opções "online" exigem membro online). Se ninguém estiver elegível no momento, a conversa não é atribuída.

Fora do horário comercial, quando não há membro nem grupo disponível, não há transferência automática à noite. Para distribuir de manhã o que ficou sem responsável, crie outra automação com o gatilho **Ao membro ficar online** e a ação **Atribuir conversas sem atendimento** (**Atribuir ao membro do gatilho** ou **Atribuir para o membro que tem menos atendimentos**, configurando **Quantidade** e **Limite do membro**; esse gatilho também aceita as condições **Horário**, **Grupo do membro** e **Disponibilidade do membro**).

Veja todos os detalhes em [Gatilhos e ações](/docs/automacao/gatilhos-e-acoes), [Criar uma automação](/docs/automacao/configurando-automacoes) e [Estratégias de atribuição automática](/docs/atendimento/estrategias-de-atribuicao).

## Variações

- como passar a conversa para outro vendedor se o primeiro não responder em meia hora
- redistribuir atendimento parado quando o atendente está no almoço
- automação para transferir conversa sem resposta do atendente
- o que acontece se não houver operador disponível à noite para receber a conversa
- como distribuir de manhã as conversas que chegaram fora do horário e ficaram sem responsável
- transferir conversa automaticamente por tempo sem resposta na sessão

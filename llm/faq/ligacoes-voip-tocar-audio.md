---
title: Dá para tocar um áudio gravado durante a ligação por telefone (VoIP)? E como a ligação é cobrada?
description: A Kinbox não toca áudio gravado na ligação VoIP; veja como funciona a cobrança por minuto, a gravação opcional e a transcrição sob pedido.
keywords: [tocar áudio gravado ligação voip, áudio pré-gravado voip, cobrança ligação por telefone, voip cobra por minuto, ligação não atendida cobra, gravação e transcrição voip]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-06-16
  - web:src/pages/settings/channels/voip/VoipCall.tsx
  - api:src/modules/voip/voip.service.ts
codigo:
  - web:src/pages/settings/channels/voip/**
  - api:src/modules/voip/**
verificado_em: 2026-12-01
---

## Pergunta

Dá para tocar um áudio gravado durante a ligação por telefone (VoIP)? E como a ligação é cobrada?

## Resposta

Não, a Kinbox não toca áudio gravado durante a ligação por telefone (VoIP): a chamada é sempre ao vivo, pelo microfone do navegador, para o telefone fixo ou celular cadastrado no contato (em conversas de qualquer canal, para o proprietário ou membro com a permissão **Pode ligar para o contato**).

- **Cobrança por minuto:** a ligação usa o saldo da carteira do workspace e não exige plano de ligações. Quando o contato atende, é cobrado o primeiro minuto (mínimo de 60 segundos) e, depois, mais um débito a cada minuto. Ligações não atendidas não são cobradas.
- **Mesma regra para qualquer destino e equipe:** a cobrança por minuto é igual para qualquer número de destino (fixo ou celular) e não há custo extra por quantidade de membros que usam o recurso. Você acompanha os débitos em [Relatório de saldo](/docs/relatorios/saldo).
- **Gravação e transcrição:** você pode ativar **Gravar chamadas** em **Configurações** → **Chat** → **Voip**. Quando a ligação foi gravada, a transcrição e o resumo são gerados sob pedido clicando em **Transcrever** na mensagem **Ligação de voz** da conversa (a transcrição e o resumo consomem saldo da carteira).

Veja mais em [Ligar para um contato por telefone (VoIP)](/docs/canais/ligacoes/ligar-por-telefone), [Configurações de VoIP: gravação, resumo por IA e SIP reserva](/docs/canais/ligacoes/configuracoes-voip) e [Relatório de saldo](/docs/relatorios/saldo).

## Variações

- consigo reproduzir um áudio pronto durante a ligação telefônica na kinbox
- o voip da kinbox tem opção de soltar áudio gravado na chamada
- como funciona a cobrança por minuto das ligações voip
- ligação voip não atendida desconta saldo da carteira
- ligar para celular tem cobrança diferente de telefone fixo no voip
- o voip exige plano de ligações ou cobra por atendente

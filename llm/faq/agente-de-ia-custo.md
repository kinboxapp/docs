---
title: Quanto o agente de IA gasta?
description: O agente de IA de texto consome saldo da carteira a cada resposta, no processamento do conhecimento e na escolha de etapa, enquanto o agente de voz consome por minuto de ligação (ou da franquia do plano).
keywords: [quanto custa agente de ia, custo agente de ia, saldo agente de ia, preço ia kinbox, gasto carteira, saldo insuficiente, teste gasta saldo, custo agente de voz, como reduzir o custo do agente de ia, quanto colocar de saldo para testar, preciso pagar ia por fora, cifrões do modelo, transcrição de áudio cobra]
publico: llm
tipo: faq
fontes:
  - api:src/modules/agents/agent.runner.ts
  - api:src/modules/knowledges/knowledges.service.ts
  - api:src/modules/whatsapp-calling/whatsapp-call-ai.service.ts
  - lacuna suporte-06-05
  - lacuna suporte-06-31
  - lacuna politica-comercial-15
  - lacuna politica-comercial-16
codigo:
  - web:src/pages/settings/agents/**
  - web:src/pages/agents/EditAgentCore.tsx
  - web:src/pages/agents/onboarding/index.tsx
  - web:src/pages/agents/components/AgentModelSelect.tsx
  - web:src/pages/settings/billing/AddBalanceModal/**
  - api:src/modules/agents/agent-bot.service.ts
  - api:src/modules/agents/agent.runner.ts
  - api-v0:server/auxiliary/walletDefaults.js
verificado_em: 2026-12-02
---

## Pergunta

Quanto o agente de IA gasta?

## Resposta

O agente de IA de texto gasta saldo da carteira a cada resposta (inclusive no processamento do conhecimento e na escolha de etapa em agentes com etapas), e o agente de voz gasta por minuto em que fica na ligação (arredondado para cima, mínimo de 1 minuto, ou descontando da franquia de minutos de IA do plano de **Ligações WhatsApp** quando incluída; a franquia cobre só a voz padrão, e fora dela a ligação usa o saldo da carteira).

- **Saldo mínimo:** no agente de texto, quando o saldo da carteira chega a **R$ 1,00 ou menos**, o agente para de responder (no agente de voz sem franquia disponível, o mínimo é acima de **R$ 0,50**, com aviso 30 segundos antes de encerrar a ligação se o saldo acabar).
- **Agente gerenciado pelo parceiro:** os gastos podem sair da carteira do parceiro em vez da carteira do workspace; com a carteira do parceiro em R$ 1,00 ou menos, o agente para mesmo com saldo no workspace.
- **Testes:** o chat de teste por texto no editor também consome saldo como uma resposta real; já o **Testar por voz** do agente de voz não cobra.
- **Cortesia e acompanhamento:** workspaces novos começam com um saldo de cortesia para testar. Você acompanha os débitos em [Relatório de saldo](/docs/relatorios/saldo) (categoria **Agente de IA** para respostas e processamento de conhecimento, e categoria **Voz e áudio** para ligações atendidas por IA).
- **Como o valor é calculado:** você não precisa contratar nem pagar IA por fora, pois o consumo sai direto do saldo da carteira do workspace. O valor de cada resposta depende do contexto da conversa, do modelo escolhido e da quantidade de tokens de entrada e saída usados. Na lista de **Modelo**, os cifrões (**$**, **$$** e **$$$**) são relativos: comparam o custo do modelo com os outros da própria lista (em três faixas, sem exibir preço em reais) e podem mudar se a lista de modelos mudar. Como valores de referência (que podem mudar): cerca de **R$ 0,01** por mensagem gerada; um uso baixo do agente fica em torno de **R$ 50** por mês; um agente de pré-vendas (SDR) atendendo cerca de 200 leads fica em torno de **R$ 100** por mês. Esses números são médias e podem mudar — uma pessoa do time da Kinbox confirma os valores atualizados.
- **Como reduzir o gasto:** escolha um **Modelo** com menos cifrões, mantenha as **Instruções** enxutas e reduza a **Quantidade de mensagens na memória** (opção disponível no bloco **Agente de IA** do bot). Coloque um menu no **Bot** antes do bloco **Agente de IA** para triar o contato, pois blocos do bot sem IA não gastam saldo e o agente só cobra quando é acionado. Considere também que imagens enviadas pelo contato são enviadas ao modelo e aumentam o consumo (a Kinbox não tem opção no agente para desligar isso), e áudios entre as 5 últimas mensagens são transcritos antes da resposta (a transcrição só roda com saldo acima de R$ 0,90 e cobra por minuto na categoria **Voz e áudio**).
- **Preciso colocar saldo para começar?** Workspaces novos recebem um saldo de cortesia para testar antes da primeira recarga. O agente de texto só responde com saldo acima de **R$ 1,00**. Para recarregar, vá em **Configurações** → **Assinatura**, na seção **Carteira**, e clique em **Adicionar saldo** (pagamento por **Pix**, recarga mínima de **R$ 5,00**; disponível para quem tem acesso ao financeiro — veja [Adicionar saldo e créditos de SMS](/docs/assinatura/adicionar-saldo)). Quanto você vai precisar depende do contexto da conversa, do modelo, do tamanho das instruções e do conhecimento, da quantidade de mensagens na memória e do volume de conversas. Como valores de referência (que podem mudar), recomenda-se colocar de **R$ 50** a **R$ 75** para testar e a partir de **R$ 100** para uso diário do agente. Esses números são médias e podem mudar — uma pessoa do time da Kinbox confirma os valores atualizados.

Para acompanhar quanto o agente está gastando no dia a dia e abrir o detalhe de cada débito, consulte [Relatório de saldo](/docs/relatorios/saldo).

Para colocar saldo, veja [Adicionar saldo e créditos de SMS](/docs/assinatura/adicionar-saldo). Veja mais em [Agentes de IA: visão geral](/docs/agente-de-ia/visao-geral) e [Saldo da carteira e créditos: o que consome](/docs/conceitos/saldo-e-creditos).

## Variações

- qual o preço do agente de ia na kinbox
- o agente de ia consome saldo da carteira
- testar o agente no editor gasta saldo
- com quanto de saldo o agente para de responder
- subir conhecimento para o agente de ia tem custo
- como funciona a cobrança do agente de voz
- onde vejo quanto meu agente de ia gastou
- como diminuir o gasto de saldo do agente de ia
- preciso pagar uma conta de ia por fora ou já vem incluso
- quanto de saldo preciso colocar para testar o agente de ia

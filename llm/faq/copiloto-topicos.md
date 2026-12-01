---
title: Como ver sobre o que os clientes falam nas conversas?
description: Como ativar o avaliador Tópico da conversa para classificar os assuntos das sessões resolvidas e acompanhar o ranking na aba Tópicos do relatório do Copiloto.
keywords: [tópicos da conversa, sobre o que os clientes falam, assuntos mais falados, relatório de tópicos, avaliador tópico da conversa, sessão sem tópico, em outros, copiloto]
publico: llm
tipo: faq
fontes:
  - KIN-7794
  - kinboxapp/kinbox-api-v2#478
  - kinboxapp/kinbox-web#848
  - web:src/pages/settings/copilot/evaluators/evaluatorTemplates.ts
  - web:src/pages/settings/copilot/evaluators/EvaluatorEditorModal.tsx
  - web:src/pages/reports/ReportCopilot/TopicsReport.tsx
  - api:src/modules/signals/evaluator-options.service.ts
  - api:src/modules/signals/signals.service.ts
codigo:
  - web:src/pages/settings/copilot/evaluators/**
  - web:src/pages/reports/ReportCopilot/**
  - api:src/modules/signals/**
verificado_em: 2026-11-30
---

## Pergunta

Como ver sobre o que os clientes falam nas conversas?

## Resposta

Ative o modelo pronto **Tópico da conversa** nos **Avaliadores** do Copiloto e acompanhe os assuntos na aba **Tópicos** em **Relatórios** → **Copiloto**.

Para configurar, vá em **Configurações** → **Automação** → **Copiloto** → **Avaliadores**, clique em **Novo avaliador** (ou **Criar avaliador**), escolha o modelo **Tópico da conversa** (categoria **Suporte**), clique em **Salvar avaliador**, depois em **Adicionar** (ou **Concluir**) e em **Salvar mudanças**. A lista de opções começa vazia e a IA cria os tópicos automaticamente conforme as conversas são resolvidas (até o limite configurado, padrão 15 e máximo 20). Configurar exige a permissão **Copiloto** (ou ser proprietário); ver a aba **Tópicos** em **Relatórios** → **Copiloto** exige a permissão **Gerenciar relatórios** (ou ser proprietário) e funciona apenas com o modelo **Tópico da conversa** ligado a um campo (mesmo que o avaliador seja desligado depois, a aba continua visível com os dados anteriores; um avaliador criado em branco com a IA criando opções não gera a aba). O recurso consome saldo da carteira a cada leitura e a cada chamada da IA para criar ou reaproveitar opções.

Por que uma sessão pode ficar **sem tópico**:

- O avaliador **Tópico da conversa** estava desligado quando a conversa foi resolvida, ou a conversa foi resolvida antes de o avaliador ser ativado.
- A conversa ainda está aberta (o modelo avalia apenas **Ao resolver**) ou está fora do escopo definido em **Onde o copiloto atua**.
- O workspace estava sem saldo suficiente na carteira no momento da resolução.
- A IA falhou, passou do tempo limite de 20 segundos ou não conseguiu a trava para criar opção e não havia escolha inicial do copiloto.

Por que uma sessão vai para **Outros**:

- A lista atingiu o limite de opções (ou foi congelada ao desligar **Deixar a IA criar opções novas**, ou atingiu o limite diário de 200 chamadas de criação/escolha pela IA no workspace, ou passou de 4.096 caracteres no total) e nenhuma opção existente atingiu confiança suficiente.
- O tópico original da sessão foi excluído no gerenciador de opções (excluir move as sessões daquela opção para **Outros**).

Veja mais em [Analisar conversas com IA](/docs/copiloto/analises-de-ia) e [Relatório do copiloto](/docs/relatorios/copiloto).

## Variações

- como saber sobre o que os clientes mais falam no atendimento
- relatório de assuntos das conversas no copiloto
- onde ver os tópicos das conversas na kinbox
- como ativar tópicos da conversa no copiloto
- por que algumas conversas ficaram sem tópico no relatório
- por que as sessões estão indo para outros nos tópicos do copiloto
- a aba tópicos não aparece no relatório do copiloto

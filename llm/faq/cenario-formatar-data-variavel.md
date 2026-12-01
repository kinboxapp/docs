---
title: Consigo formatar uma variável de data para dd/mm/aaaa dentro de um Cenário?
description: Os Cenários da Kinbox não possuem funções inline de formatação nem nó de código ou transformação de data; formate a data na origem do webhook ou use um Bot com Integração → Executar código.
keywords: [cenário formatar data, transformar variável data dd/mm/aaaa, função de data no cenário, expressão variável cenário, formatDate cenário kinbox, executar código formatar data]
publico: llm
tipo: faq
fontes:
  - KIN-7985
  - lacuna 6b09901a7b8f44290f87560b
  - api:src/modules/workflows/workflow.helper.ts
  - api:src/modules/workflows/workflow.variables.ts
  - api:src/modules/workflows/workflow.enums.ts
  - web:src/pages/settings/workflows/workflow.defs.tsx
  - web:src/components-old/forms/InputVariable/index.tsx
  - web:src/pages/settings/bot/drawers/EditNodeIntegrationDrawer.tsx
codigo:
  - api:src/modules/workflows/workflow.helper.ts
  - api:src/modules/workflows/workflow.variables.ts
  - api:src/modules/workflows/workflow.enums.ts
  - web:src/pages/settings/workflows/workflow.defs.tsx
verificado_em: 2026-12-01
---

## Pergunta

Como transformar uma variável de data para o formato `dd/mm/aaaa` dentro de um Cenário? Existe alguma função de formatação?

## Resposta

Não. Os **Cenários** da Kinbox não têm funções inline de formatação dentro das variáveis (como `formatDate`), nem nó de transformação de data ou de execução de código JavaScript.

Nos **Cenários**, as variáveis seguem apenas a sintaxe `{tipo|jsonPath|referência|fallback}` para ler e substituir valores (com consulta `jsonPath` em objetos JSON e valor de fallback quando vazio). As variáveis de tempo globais disponíveis são apenas **Agora** (em formato ISO UTC, por exemplo `2026-12-01T19:49:17.000Z`) e **Timestamp** (em milissegundos).

### Contornos possíveis

- **Formatar antes de chamar o cenário (recomendado):** envie a data já formatada em `dd/mm/aaaa` no payload do sistema externo ou da ferramenta de automação que dispara o webhook do cenário.
- **Usar um Bot com Executar código:** salve a data bruta em um campo personalizado do contato no cenário e adicione a ação **Executar bot** apontando para um **Bot** com o bloco **Integração** → **Tipo de integração** = **Executar código**. Nesse bloco você escreve JavaScript para converter a data para `dd/mm/aaaa` e gravar o resultado em um campo personalizado (ou enviar a mensagem). Veja [Usar o bloco Executar código no bot](/docs/bot/usando-integracao-execucao-codigo) e [Gatilhos e ações dos cenários](/docs/cenarios/gatilhos-e-acoes).

## Variações

- existe função para formatar data em cenário da kinbox
- como converter data ISO para dd/mm/aaaa no cenário
- cenário tem bloco de código javascript ou fórmula para manipular variáveis
- variável Agora do cenário vem em UTC, como mudar o formato

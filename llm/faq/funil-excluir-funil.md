---
title: Por que não consigo excluir um funil?
description: A Kinbox bloqueia a exclusão de qualquer funil que ainda tenha negociações (abertas, ganhas ou perdidas) e exige a permissão Funis; mova ou exclua as negociações antes de excluir o funil.
keywords: [não consigo excluir funil, erro ao deletar funil, não pode deletar funil enquanto tiver negociações associadas a ele, apagar funil com negócios, excluir etapa do funil]
publico: llm
tipo: faq
fontes:
  - web:src/pages/settings/pipelines/index.tsx
  - web:src/pages/settings/pipelines/EditPipelineStagesDnd.tsx
  - api:src/modules/pipelines/**
  - KIN-8379
  - kinboxapp/kinbox-api-v2#957
  - kinboxapp/kinbox-web#1316
codigo:
  - web:src/pages/settings/pipelines/index.tsx
  - web:src/pages/settings/pipelines/PipelineWizard.tsx
  - web:src/pages/settings/pipelines/EditPipeline.tsx
  - web:src/pages/settings/pipelines/EditPipelineStagesDnd.tsx
  - web:src/pages/settings/pipelines/wizard/**
  - web:src/components-old/ui/PrivacyField/**
  - api:src/modules/pipelines/**
  - api:src/modules/pipelines/pipeline.schema.ts
verificado_em: 2026-12-31
---

## Pergunta

Por que não consigo excluir um funil?

## Resposta

A Kinbox bloqueia a exclusão de qualquer funil que ainda tenha negociações associadas (abertas, ganhas ou perdidas), exibindo `"Não pode deletar funil enquanto tiver negociações associadas a ele."`, e exige a permissão **Funis** (ou ser o proprietário do workspace) para excluir — veja [Criar um funil e as etapas](/docs/crm/criar-funil-de-vendas).

Como resolver:

1. **Verifique sua permissão:** você precisa da permissão **Funis** (na seção **Gerenciamento do Ambiente**) para acessar **Configurações** → **CRM** → **Funis** e excluir um funil.
2. **Esvazie o funil antes de excluir:** abra o funil no menu **Funis** com o período em **Fluxo geral** e sem pesquisa ou filtros que escondam negociações. Mova todas as negociações para outro funil usando **Mover todos os negócios** em [Ações em lote no funil](/docs/crm/acoes-em-lote), escolhendo **Todas as etapas do funil** em **De qual etapa?** (ou **Editar etapa e funil** em cada negociação), ou exclua as negociações antes. A opção **Todas as etapas do funil** alcança também negociações de etapas excluídas antes do bloqueio de exclusão de etapas com negociações.
3. **Exclua o funil:** volte em **Configurações** → **CRM** → **Funis**, clique em **⋯** → **Excluir** e confirme. A exclusão do funil é definitiva e não tem volta.

Se uma etapa foi excluída antes dessa regra de bloqueio, as negociações dela não aparecem nas colunas do quadro, mas continuam no funil e impedem a exclusão dele. É por isso que o funil pode parecer vazio e ainda assim não ser excluído: use **Mover todos os negócios** com **Todas as etapas do funil** em **De qual etapa?** para levá-las a outro funil.

Se você quiser excluir apenas uma **etapa** (e não o funil inteiro), a Kinbox bloqueia salvar o funil enquanto a etapa tiver negociações (abertas, ganhas ou perdidas) — na tela, na API pública e no MCP — e abre a janela **Esta etapa ainda tem negociações** (com **Abrir funil em nova aba** e **Voltar à edição**, preservando as alterações). Para esvaziar a etapa antes, limpe pesquisa e filtros, selecione **Fluxo geral** e use **Mover todos os negócios** escolhendo a etapa em **De qual etapa?** (não é mais preciso filtrar por **Etapa** antes). Com a etapa vazia, o funil salva e as regras de mover ao ganhar ou perder que apontavam para ela são removidas.

## Variações

- aparece não pode deletar funil enquanto tiver negociações associadas a ele
- excluir um funil apaga as negociações que estão dentro dele
- como limpar um funil para conseguir excluir
- já fechei todas as negociações do funil e ainda não consigo deletar
- o que acontece com as negociações se eu excluir uma etapa do funil
- qual permissão preciso para excluir um funil

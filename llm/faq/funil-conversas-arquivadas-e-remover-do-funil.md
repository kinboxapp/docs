---
title: Como levar conversas arquivadas para o funil e tirar um contato do funil?
description: Receita com tag em lote e automação para criar negociações a partir de conversas arquivadas, e como tirar um contato do funil excluindo ou perdendo a negociação.
keywords: [conversas arquivadas no funil, popular funil, adicionar conversas ao funil em massa, tag em lote criar negociação, remover contato do funil, tirar do funil, responde parar, excluir negociação em massa, mover conversas para etapa]
publico: llm
tipo: faq
fontes:
  - KIN-4450
  - kinboxapp/kinbox-web#1079
  - lacuna suporte-08-27
  - web:src/pages/inbox/Conversations/ConversationSegmentActionsModal.tsx
  - api-v0:server/controllers/LabelController.js
codigo:
  - web:src/pages/inbox/Conversations/ConversationSegmentActionsModal.tsx
  - web:src/pages/crm/deals/DealsActions/**
  - web:src/components/data/AnalyticDrawer/**
verificado_em: 2026-12-12
---

## Pergunta

Como levo conversas arquivadas para o funil?

## Resposta

Você pode levar conversas arquivadas para o funil combinando uma tag criada para esse fim, uma automação acionada por essa tag e a ação em lote **Adicionar Tag** na visão **Arquivados** da **Caixa de entrada**:

1. Crie uma tag exclusiva para essa ação.
2. Crie uma automação com o gatilho **Ao adicionar tag** (grupo **Conversa**, condição **Tag** igual à tag criada) e a ação **Criar negociação** (definindo funil, etapa, responsável e tags) — ou use **Mudar etapa da negociação** (escolhendo **Que negócios serão afetados**: **Negócio mais recente aberto da conversa** ou **Todos os negócios abertos da conversa**, **Funil de vendas** e **Etapa do funil**), caso as negociações já existam. Mudar a etapa por automação dispara as cadências configuradas naquela etapa.
3. Na **Caixa de entrada**, abra a visão **Arquivados** (ou um filtro com as conversas desejadas) e use **Executar ação em lote** → **Adicionar Tag** com a tag criada.

Antes de rodar em toda a lista, observe estas condições:

- A ação em lote aplica a tag em todas as conversas da lista aberta (visão, filtro ou **Filtrar por**), pulando as conversas que já têm a tag.
- O gatilho **Ao adicionar tag** dispara apenas quando a tag ainda não estava na conversa — se a tag já estava aplicada, a automação não dispara de novo.
- Esta receita é uma orientação de uso: teste primeiro com poucas conversas, principalmente na visão **Arquivados**, para conferir o resultado antes de aplicar na lista inteira.

### Como tirar um contato do funil

Não existe uma ação separada chamada "Remover do funil": para tirar um contato do funil, você exclui a negociação ou a marca como **Perdido**.

- **Excluir uma negociação:** abra a negociação e clique em **⋯** → **Excluir**. Seu papel precisa da permissão **Gerenciar negociações** e não pode ter a restrição **Não pode excluir negociação** (o proprietário sempre pode).
- **Excluir em massa:** no quadro do funil, use **Executar ação...** → **Excluir negociações** — a exclusão em lote é definitiva e não pede confirmação. No painel lateral de um cartão de **Negócios** com funil no dashboard (**Relatórios** → **Dashboards**), a exclusão em lote continua definitiva, mas pede confirmação com a quantidade de negociações antes de começar.
- **Sem apagar o registro:** se quiser tirar a negociação do fluxo aberto mantendo o histórico, marque-a como **Perdido** com um motivo.
- **Quando o contato responde PARAR:** responder uma palavra na conversa não tira o contato do funil sozinho; a Kinbox não tem uma regra pronta para isso, mas dá para montar uma automação com o gatilho **Mensagem recebida do cliente**, condição de texto e uma ação para mudar o status ou a etapa da negociação (veja [Automações: gatilhos, condições e ações](/docs/automacao/gatilhos-e-acoes)).

Veja mais em [Ações em lote e exportar conversas](/docs/conversas/acoes-em-lote-e-exportar), [Ações em lote no funil](/docs/crm/acoes-em-lote) e [Trabalhar com negociações no funil](/docs/crm/gerenciando-funil-de-vendas).

## Variações

- como colocar conversas arquivadas dentro do funil de vendas
- adicionar várias conversas antigas no funil em massa
- usar tag em lote para criar negociação no crm
- como tirar ou remover um contato do funil de vendas
- excluir várias negociações do funil de uma vez
- quando o cliente responde parar dá para tirar do funil automaticamente?

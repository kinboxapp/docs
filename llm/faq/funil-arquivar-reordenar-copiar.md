---
title: Dá para arquivar, reordenar ou copiar um funil?
description: A Kinbox não arquiva funis, não reordena a lista de funis e não duplica nem copia um funil para outro ambiente; o que existe é excluir o funil, reordenar etapas e exportar ou importar negociações.
keywords: [arquivar funil, reordenar funis, ordem dos funis, duplicar funil, copiar funil, clonar funil, copiar funil para outro ambiente, exportar funil, importar funil, mover funil]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-08-22
  - web:src/pages/settings/pipelines/index.tsx
  - web:src/pages/crm/deals/DealsActions/PipelineOptionsDropdown.tsx
  - api:src/modules/pipelines/pipelines.service.ts
codigo:
  - web:src/pages/settings/pipelines/**
  - web:src/pages/crm/deals/DealsActions/PipelineOptionsDropdown.tsx
  - api:src/modules/pipelines/pipelines.service.ts
verificado_em: 2026-12-01
---

## Pergunta

Dá para arquivar, reordenar ou copiar um funil?

## Resposta

Não existe na Kinbox ação para arquivar um funil, reordenar a lista de funis, duplicar um funil nem copiar a estrutura de um funil para outro workspace (na tela, **ambiente**).

Para editar, ocultar ou excluir funis em **Configurações** → **CRM** → **Funis**, seu papel precisa da permissão **Funis** (o proprietário do workspace sempre tem acesso).

O que você pode fazer em cada caso:

- **Esconder ou excluir em vez de arquivar:** para tirar um funil da vista da equipe sem apagar os dados, edite o funil e mude **Visível para** para **Apenas para mim** (o proprietário continua vendo todos os funis). Se quiser removê-lo em definitivo, exclua em **Configurações** → **CRM** → **Funis** — a Kinbox bloqueia a exclusão enquanto houver negociações associadas (abertas, ganhas ou perdidas), exibindo `"Não pode deletar funil enquanto tiver negociações associadas a ele."`; mova antes as negociações com **Mover todos os negócios** ou exclua-as (veja [Criar um funil e as etapas](/docs/crm/criar-funil-de-vendas)).
- **Reordenar funis × reordenar etapas:** não há arraste nem campo de posição para mudar a ordem dos funis no menu **Funis** ou em **Configurações** → **CRM** → **Funis**. Apenas as **etapas** dentro de um funil podem ser reordenadas na edição do funil.
- **Copiar um funil para o mesmo ou outro ambiente:** não existe botão de duplicar ou clonar funil, nem exportação da estrutura do funil. No menu **⋯** do funil aberto, **Exportar** e **Importar** funcionam apenas para as **negociações** em planilha e não levam etapas, cadência, motivos nem regras (veja [Trabalhar com negociações no funil](/docs/crm/gerenciando-funil-de-vendas) e [Importar negociações](/docs/crm/importar-negociacoes)). Para ter o mesmo funil em outro ambiente, crie o funil do zero em **Configurações** → **CRM** → **Funis** → **Novo funil** (escolhendo **Funil Comercial** ou **Funil Operacional** e configurando etapas, cadência, motivos e regras) e, se precisar transferir as negociações, use **Exportar** na origem e **Importar** no destino.
- **Excluí um funil, mas ainda vejo um na lista:** a lista mostra apenas os funis que o campo **Visível para** (**Todos**, **Grupos** ou **Apenas para mim**) permite que você veja (o proprietário vê todos). Se ainda aparecer um funil após excluir, confira se não existem dois funis distintos com visibilidades diferentes.

## Variações

- como arquivar um funil que não uso mais
- dá para mudar a ordem dos funis no menu lateral
- como duplicar ou clonar um funil na kinbox
- consigo copiar um funil para outro ambiente da kinbox
- exportar o funil leva as etapas e a cadência junto?
- excluí um funil mas ainda continua aparecendo para mim

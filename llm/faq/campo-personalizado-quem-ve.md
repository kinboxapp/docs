---
title: Como limitar quem vê um campo personalizado?
description: Use a opção Visível para ao criar ou editar um campo personalizado para limitar o acesso ao campo e aos valores dele por administrador, grupos ou membros.
keywords: [visível para, limitar campo personalizado, esconder campo por grupo, esconder campo por membro, quem vê campo personalizado, campo personalizado apenas administradores, permissão campo personalizado, variável vazia campo oculto, api campo personalizado visibilidade, patch negociação campos personalizados]
publico: llm
tipo: faq
fontes:
  - KIN-5028
  - KIN-8202
  - KIN-8242
  - kinboxapp/kinbox-web#1121
  - kinboxapp/kinbox-api-v0#231
  - kinboxapp/kinbox-api-v2#749
  - kinboxapp/kinbox-api-v2#753
  - kinboxapp/kinbox-api-v0#252
  - kinboxapp/kinbox-api-v2#778
  - kinboxapp/kinbox-web#1174
  - web:src/pages/settings/customFields/EditCustomField.tsx
  - web:src/pages/settings/customFields/index.tsx
  - api-v0:server/services/CustomFieldService.js
codigo:
  - web:src/pages/settings/customFields/EditCustomField.tsx
  - api-v0:server/services/CustomFieldService.js
  - api:src/modules/custom-fields/**
verificado_em: 2026-12-24
---

## Pergunta

Como limitar quem vê um campo personalizado?

## Resposta

Em **Configurações** → **Ambiente** → **Campos personalizados**, ao criar ou editar um campo, use a opção **Visível para** (logo depois de **Chave reservada**). Ela vale para todas as entidades, e a lista de campos exibe a coluna **Visível para**.

Opções disponíveis:

- **Todos os membros** (padrão; campos antigos sem escolha contam assim).
- **Apenas administradores:** na prática, somente o proprietário e membros com a permissão **Campos**.
- **Grupos específicos:** abre o campo obrigatório **Grupos** ("Escolha ao menos um grupo."); vê o campo quem pertence a pelo menos um dos grupos escolhidos.
- **Membros específicos:** abre o campo obrigatório **Membros** ("Escolha ao menos um membro."); apenas os membros escolhidos veem o campo.

Quem sempre vê tudo e exceções:

- O proprietário do workspace e membros com a permissão **Campos** veem todos os campos, em qualquer opção ("Quem gerencia campos personalizados sempre vê todos os campos.").
- Campos criados por integrações ficam sempre visíveis para todos.
- Bots, automações e agentes de IA continuam usando todos os campos.

O que muda para quem não vê o campo:

- **Telas e MCP:** o campo some das telas dessa pessoa e o valor deixa de aparecer nos cadastros de contatos, organizações, negociações, tarefas e produtos, nas sessões, nos relatórios e nas respostas do MCP. Salvar um registro não apaga o valor oculto de quem não vê o campo.
- **Mensagens:** quando essa pessoa envia, encaminha ou agenda uma mensagem com a variável `{{chave}}` do campo, a variável sai vazia.
- **Relatório agendado de contatos:** sai sem as colunas dos campos que quem agendou não vê.
- **API:** o token enxerga os mesmos campos que quem o criou.
- **PATCH de negociações na API (v1 e v3):** só as chaves de campos personalizados enviadas mudam; as que não vêm ficam como estavam. Para limpar um campo, envie a chave com valor vazio.

**Diferença para Esconder:** **Esconder** (apenas em **Contato** e **Sessão de conversa**) só tira o campo dos painéis laterais da conversa, para todos. **Visível para** controla quem tem acesso ao campo e ao valor.

Veja o guia completo em [Criar campos personalizados](/docs/configuracoes-no-workspace/campos-personalizados-no-kinbox).

## Variações

- como esconder um campo personalizado só para alguns atendentes
- dá para deixar um campo personalizado visível apenas para administradores
- restringir visualização de campo personalizado por grupo ou membro
- por que a variável do campo personalizado saiu vazia na mensagem enviada
- campo personalizado oculto aparece na api ou no mcp
- relatório agendado de contatos veio sem algumas colunas de campos personalizados
- diferença entre esconder e visível para no campo personalizado
- patch de negociação na api apaga os campos personalizados que não enviei

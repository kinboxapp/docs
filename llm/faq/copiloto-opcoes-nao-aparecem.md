---
title: Uma opção do copiloto (lead score, sugestões, menu) não aparece. Por quê?
description: Lista de verificação quando o menu do copiloto, as sugestões de resposta, o sentimento ou o lead score não aparecem para um membro ou em certas conversas.
keywords: [opção do copiloto não aparece, lead score não aparece, botão do copiloto sumiu, sugestões de resposta sumiram, botão sugestões sumiu, copiloto sumiu para um usuário, função nova do copiloto, já é cliente lead score, ativar, desativado]
publico: llm
tipo: faq
fontes:
  - KIN-8096
  - kinboxapp/kinbox-api-v2#681
  - kinboxapp/kinbox-web#1055
  - lacuna suporte-06-22
  - web:src/pages/settings/copilot/index.tsx
  - web:src/lib/copilotChecks.tsx
  - web:src/pages/settings/roles/permissionSections.tsx
  - web:src/components-old/chat/side/SessionInfoPlugin/SignalFields.tsx
codigo:
  - web:src/pages/settings/copilot/**
  - web:src/pages/inbox/Chat/CopilotAutoSuggest.tsx
  - web:src/lib/copilotChecks.tsx
  - web:src/pages/settings/roles/permissionSections.tsx
verificado_em: 2026-12-08
---

## Pergunta

Uma opção do copiloto (lead score, sugestões, menu) não aparece. Por quê?

## Resposta

Quase sempre é permissão, função não adicionada, desligada ou não salva, ou o escopo em **Onde o copiloto atua**. Confira os pontos abaixo em ordem:

- **Permissão para ver a tela de configuração:** o item **Copiloto** em **Configurações** → **Ambiente** (visual Kinbox) ou **Configurações** → **Automação** (visual Aldeia) só aparece para o proprietário do workspace ou para membros cujo papel tem a permissão **Copiloto**.
- **Função adicionada, ligada e salva:** todas as funções começam desligadas. Na tela **Copiloto**, confira se a função foi adicionada, se a chave **Ativar** dentro do cartão está ligada (cartão sem o selo **Desativado**) e se você clicou em **Salvar mudanças** na barra inferior. **Adicionar**, **Concluir** e a chave **Ativar** não salvam sozinhos, e as alterações podem levar até 60 segundos para fazer efeito. Para o botão **Sugestões** aparecer na conversa, **Sugestões automáticas** precisa estar adicionada, com a chave **Ativar** ligada e salva (se estiver desligada ou excluída, o botão não aparece nem gera sugestões sob demanda).
- **Escopo de atuação:** a regra **Onde o copiloto atua** (quando adicionada e com **Ativar** ligada) limita todas as funções aos canais e grupos selecionados. Em conversas fora desse escopo, o menu do copiloto some do editor e o bloco **Sugestões** não aparece.
- **Restrições no papel do membro:** em **Configurações** → **Ambiente** → **Permissões**, verifique se o papel do membro tem alguma destas restrições marcadas:
  - **Não mostrar sugestões de respostas** (seção **Copiloto**) — esconde as sugestões e o botão de sugerir (vale apenas para membros que não são o proprietário).
  - **Esconder sentimento do cliente** e **Esconder lead score** (quadro **Restrições** da seção **Conversas**) — ocultam sentimento e lead score da lateral do chat e da lista de conversas.
- **Saldo da carteira:** sem saldo, as análises mostram **Sem saldo**, o menu do copiloto exibe **Seus créditos acabaram** e o bloco **Sugestões** não aparece.
- **Lead score mostrando Já é cliente:** quando o contato já tem uma negociação ganha, a lateral exibe **Já é cliente** e a análise de lead score (nota de 0 a 100) para para esse contato.
- **Atualizar a sessão no navegador:** depois de ligar uma função ou ajustar permissões, aguarde até 60 segundos e atualize a página (ou saia e entre novamente na Kinbox).

Veja mais em [Copiloto: visão geral](/docs/copiloto/copiloto-atualizado), [Configurações do copiloto](/docs/copiloto/configuracoes-de-copiloto), [Analisar conversas com IA: sentimento, avaliadores, intenções e lead score](/docs/copiloto/analises-de-ia), [Usar o copiloto na conversa](/docs/copiloto/usar-o-copiloto-de-ia) e [Criar papéis e permissões](/docs/configuracoes-no-workspace/configurar-permissoes-dos-usuarios).

## Variações

- não encontro o menu do copiloto nas configurações da kinbox
- o lead score não está aparecendo na lateral da conversa
- o botão de sugestões do copiloto sumiu para um atendente
- o botão sugestões sumiu para todo mundo
- cartão do copiloto com selo desativado
- ativei uma função do copiloto mas ela não aparece no chat
- por que o lead score está mostrando já é cliente em vez da nota
- o copiloto aparece em alguns canais e em outros não

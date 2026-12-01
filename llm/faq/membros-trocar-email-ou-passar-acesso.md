---
title: Como trocar o e-mail de um membro ou passar o acesso de quem saiu para outra pessoa?
description: O e-mail de um membro não muda pela tela; para colocar outra pessoa no lugar, convide a nova pessoa e desative o membro antigo transferindo as atribuições.
keywords: [trocar e-mail do membro, alterar e-mail de login, usuário saiu da empresa, funcionário desligado, substituir membro, passar acesso para outra pessoa, transferir licença, reaproveitar usuário, mudar e-mail de usuário]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-07-01
  - web:src/pages/settings/members/EditMember.tsx
  - web:src/pages/settings/members/DeleteMemberModal.tsx
  - web:src/pages/settings/members/index.tsx
  - api-v0:server/controllers/OperatorController.js
codigo:
  - web:src/pages/settings/members/**
  - api-v0:server/controllers/OperatorController.js
verificado_em: 2026-12-01
---

## Pergunta

Como trocar o e-mail de um membro ou passar o acesso de quem saiu da empresa para outra pessoa?

## Resposta

O campo **E-mail** fica bloqueado em **Editar membro**, então o e-mail de um membro não muda pela tela.

Para colocar outra pessoa no lugar de quem saiu (exceto o proprietário, que não pode ser desativado nem excluído), existem dois caminhos em **Configurações** → **Ambiente** → **Membros**:

- **Manter o histórico (recomendado):** convide a nova pessoa em **Convidar membro** e use **Desativar** nos três pontos do membro antigo, marcando **Transferir atribuições** e escolhendo quem recebe as atribuições. O membro antigo fica **Inativo**, as conversas e negociações abertas passam para o membro escolhido, e as conversas já resolvidas continuam com o nome do membro antigo.
- **Reaproveitar o mesmo e-mail:** use **Excluir** no membro antigo e envie um novo convite com esse e-mail em **Convidar membro**. Excluir tira o membro do histórico de todas as conversas do workspace, inclusive as já resolvidas.

A licença não é "transferida" de uma pessoa para outra: cada licença é uma vaga de membro no plano. Desativar quem saiu libera a vaga, e enviar um novo convite ocupa uma vaga (se todas as licenças já estiverem ocupadas, desative o membro antigo antes de convidar a nova pessoa).

Veja o passo a passo em [Gerenciar membros](/docs/configuracoes-no-workspace/gerenciar-membros#substituir-quem-saiu-da-empresa) e os detalhes sobre vagas em [Licenças, desativar membros e transferir a propriedade](/docs/administracao/licencas-e-propriedade).

## Variações

- como mudar o login de um usuário na kinbox
- funcionário saiu da empresa, como passar o acesso dele para quem entrou no lugar
- quero trocar o e-mail de um atendente que saiu de férias ou foi substituído
- posso excluir o membro e criar de novo com o mesmo e-mail
- como transferir a licença de um colaborador desligado para outro
- o campo de e-mail em editar membro está bloqueado, como alterar

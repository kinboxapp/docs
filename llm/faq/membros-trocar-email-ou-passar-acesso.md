---
title: Como trocar o e-mail de um membro, passar o acesso de quem saiu ou recuperar o acesso se o proprietário saiu?
description: Pela tela, convide a nova pessoa e desative o membro antigo transferindo atribuições; o suporte também pode trocar o e-mail mantendo o histórico e, no caso do proprietário sem acesso, faz a troca mediante confirmação por escrito do responsável legal.
keywords: [trocar e-mail do membro, alterar e-mail de login, usuário saiu da empresa, funcionário desligado, substituir membro, passar acesso para outra pessoa, transferir licença, reaproveitar usuário, mudar e-mail de usuário, proprietário saiu da empresa, trocar e-mail do proprietário, ninguém tem login do proprietário]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-07-01
  - lacuna politica-comercial-21
  - lacuna politica-comercial-22
  - web:src/pages/settings/members/EditMember.tsx
  - web:src/pages/settings/members/DeleteMemberModal.tsx
  - web:src/pages/settings/members/index.tsx
  - api-v0:server/controllers/OperatorController.js
codigo:
  - web:src/pages/settings/members/**
  - api-v0:server/controllers/OperatorController.js
verificado_em: 2026-12-02
---

## Pergunta

Como trocar o e-mail de um membro que saiu da empresa ou recuperar o acesso quando o proprietário saiu e ninguém tem o login?

## Resposta

O campo **E-mail** fica bloqueado em **Editar membro**, então o e-mail de um membro não muda pela tela. Você pode resolver pela tela (convidando a nova pessoa) ou pedindo a troca ao suporte da Kinbox.

- **Trocar o e-mail pelo suporte (mantém o histórico):** o suporte da Kinbox pode trocar o e-mail de um membro a pedido, mantendo todo o histórico do membro.
- **Proprietário saiu e ninguém tem o login:** o suporte da Kinbox troca o e-mail do proprietário depois de uma **confirmação por escrito do responsável legal da empresa**.
- **Pela tela — manter o histórico (exceto proprietário):** em **Configurações** → **Ambiente** → **Membros**, convide a nova pessoa em **Convidar membro** e use **Desativar** nos três pontos do membro antigo, marcando **Transferir atribuições** e escolhendo quem recebe as atribuições. O membro antigo fica **Inativo**, as conversas e negociações abertas passam para o membro escolhido, e as conversas já resolvidas continuam com o nome do membro antigo.
- **Pela tela — reaproveitar o mesmo e-mail (exceto proprietário):** use **Excluir** no membro antigo e envie um novo convite com esse e-mail em **Convidar membro**. Excluir tira o membro do histórico de todas as conversas do workspace, inclusive as já resolvidas.

A licença não é "transferida" de uma pessoa para outra: cada licença é uma vaga de membro no plano. Desativar quem saiu libera a vaga, e enviar um novo convite ocupa uma vaga (se todas as licenças já estiverem ocupadas, desative o membro antigo antes de convidar a nova pessoa).

Veja o passo a passo em [Gerenciar membros](/docs/configuracoes-no-workspace/gerenciar-membros#substituir-quem-saiu-da-empresa) e os detalhes sobre vagas e propriedade em [Licenças, desativar membros e transferir a propriedade](/docs/administracao/licencas-e-propriedade).

## Variações

- como mudar o e-mail de login de um membro na kinbox
- funcionário saiu da empresa, como passar o acesso dele mantendo o histórico
- o suporte consegue alterar o e-mail de um usuário sem perder o histórico
- o proprietário da conta saiu da empresa e ninguém tem a senha nem o login dele
- como trocar o e-mail do dono do workspace quando ele não trabalha mais aqui
- o campo de e-mail em editar membro está bloqueado, o que faço
- como transferir a licença de um colaborador desligado para outro

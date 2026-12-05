---
title: O que fazer se suspeito que alguém entrou na minha conta ou no meu WhatsApp?
description: Troque a senha para encerrar todos os acessos abertos da conta, ative a verificação em duas etapas, peça para um gestor usar Desconectar na sua linha em Membros e, se mensagens saem por um número desconhecido, desconecte o canal e proteja o WhatsApp no celular.
keywords: [invasão de conta, acesso indevido, alguém entrou na minha conta, mensagens saindo por outro número, suspeita de invasão, usuário invadido, desconectar membro, senha salva no navegador, proteger conta]
publico: llm
tipo: faq
fontes:
  - KIN-7998
  - kinboxapp/kinbox-api-v0#195
  - lacuna suporte-07-19
  - web:src/pages/settings/members/index.tsx
  - web:src/pages/settings/profile/Profile.tsx
  - api-v0:server/controllers/OperatorController.js
codigo:
  - web:src/pages/settings/members/**
  - web:src/pages/settings/profile/**
  - api-v0:server/controllers/OperatorController.js
verificado_em: 2026-12-05
---

## Pergunta

O que fazer se suspeito que alguém entrou na minha conta da Kinbox ou no meu WhatsApp?

## Resposta

Estas são as ações disponíveis na Kinbox para proteger a conta:

1. **Troque a senha** em **Configurações** → **Perfil** → **Segurança** (veja [Trocar a senha, recuperar o acesso e sair da conta](/docs/conta/senha-e-sessoes)). A troca encerra em até 30 segundos, na próxima ação, todos os acessos abertos da conta em todos os workspaces, inclusive o seu; depois, entre de novo com a senha nova.
2. **Ative a verificação em duas etapas** para exigir um código de 6 dígitos ao entrar (veja [Ativar a verificação em duas etapas](/docs/conta/verificacao-em-duas-etapas)).
3. **Peça para usar Desconectar no membro:** quem é proprietário ou tem a permissão **Membros** pode abrir os três pontos da sua linha em **Configurações** → **Ambiente** → **Membros** e clicar em **Desconectar** (veja [Gerenciar membros](/docs/configuracoes-no-workspace/gerenciar-membros)). A opção **Desconectar** só fica ativa enquanto o membro está **Online** e não fica disponível para o proprietário.

Se mensagens estiverem saindo pelo canal com um número que a equipe não reconhece:

- Em **Configurações** → **Canais**, desconecte o canal de WhatsApp por QR Code usando **Desconectar** (essa opção só existe em canais por QR Code; no WhatsApp oficial não existe **Desconectar** — veja [Configurações do WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/configuracoes)).
- No celular, ative a verificação em duas etapas do próprio WhatsApp e desconecte os aparelhos conectados em **Dispositivos conectados** do WhatsApp (veja [Como evitar que o celular desconecte](/docs/canais/whatsapp/whatsapp-app/como-evitar-que-o-celular-desconecte)).

A tela **Configurações** → **Auditoria** mostra alterações feitas no workspace, mas não mostra logins nem IPs (veja [Ver o histórico de alterações](/docs/administracao/auditoria)).

## Variações

- acho que invadiram minha conta da kinbox, o que faço
- alguém mandou mensagem como se fosse eu na kinbox
- suspeita de usuário de outro país acessando o workspace
- mensagens saindo para clientes por um número que a equipe não reconhece
- como ver os IPs e o histórico de logins na auditoria da kinbox

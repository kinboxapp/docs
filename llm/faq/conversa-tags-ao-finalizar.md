---
title: As tags ficam no contato ou na conversa depois de finalizar o atendimento?
description: As tags ficam ligadas à sessão da conversa, não ao contato; ao resolver, elas permanecem na sessão encerrada e só passam para uma nova sessão se Preservar tags ao resolver uma conversa estiver ligado.
keywords: [tags ficam no contato ou na conversa, tags depois de finalizar atendimento, preservar tags ao resolver uma conversa, tags somem ao reabrir conversa, limpar tags ao finalizar, etiqueta no contato]
publico: llm
tipo: faq
fontes:
  - lacuna 6b0a20bc7b8f44290f87c6ac
  - api:prisma/schema.prisma
  - api-v0:server/controllers/CallController.js
  - api-v0:server/controllers/LabelController.js
  - api-v0:server/services/CallService.js
  - api-v0:server/modules/chat/auxiliary/sendMessageByClient.js
  - web:src/pages/settings/workspace/index.tsx
codigo:
  - api-v0:server/controllers/CallController.js
  - api-v0:server/controllers/LabelController.js
  - api-v0:server/services/CallService.js
  - api-v0:server/modules/chat/auxiliary/sendMessageByClient.js
  - web:src/pages/settings/workspace/index.tsx
verificado_em: 2026-12-01
---

## Pergunta

As tags ficam salvas no contato ou na conversa? O que acontece com elas depois de finalizar o atendimento?

## Resposta

As tags ficam salvas na **sessão da conversa**, e não no cadastro do contato.

Veja o que acontece em cada momento do atendimento:

- **Ao resolver (finalizar) a conversa:** a Kinbox **não** apaga as tags. Elas continuam gravadas naquela sessão encerrada, seguem aparecendo na conversa arquivada e entram normalmente nos relatórios daquela sessão. Não existe opção para limpar tags automaticamente ao finalizar.
- **Ao reabrir a mesma sessão:** se você reabrir a conversa manualmente, ou se o contato mandar mensagem dentro do **Tempo de tolerância ao resolver conversa**, a mesma sessão continua aberta com todas as tags que já tinha.
- **Quando abre uma nova sessão:** se o contato voltar fora do tempo de tolerância (ou se a equipe iniciar uma conversa ativa depois de resolvida), o comportamento depende da opção **Preservar tags ao resolver uma conversa** em **Configurações** → **Ambiente** → **Geral**:
  - **Ligada:** a sessão nova herda automaticamente as tags da sessão anterior daquela mesma conversa (o mesmo contato no mesmo canal).
  - **Desligada:** a sessão nova começa sem tags, e as tags antigas ficam registradas apenas na sessão anterior encerrada.

Veja mais em [Criar e usar tags](/docs/configuracoes-no-workspace/criar-e-gerenciar-tags) e [Mensagens automáticas e regras da caixa de entrada](/docs/administracao/mensagens-automaticas).

## Variações

- etiqueta fica vinculada ao contato ou ao atendimento
- quando encerro uma conversa as tags somem
- por que a nova conversa do mesmo cliente veio com as tags antigas
- como fazer para a nova sessão não herdar as tags da sessão anterior
- existe configuração para remover tags ao finalizar atendimento

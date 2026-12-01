---
title: Como inserir o nome do contato ou do atendente nas mensagens?
description: Quais chaves reservadas inserem nome do contato, primeiro e último nome e nome do membro responsável no bot, nas automações e nos templates, e quais regras de formato aplicar.
keywords: [variável nome do contato, nome do atendente na mensagem, chaves reservadas, operator, first_name, last_name, name, puxar nome do cliente no bot, variável saiu vazia]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-05-21
  - web:src/components-old/ui/PlaceholderDropSearch/index.tsx
  - api-v0:server/services/CustomerPlatformService.js
  - api-v0:server/auxiliary/Utils.js
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/chat/botFlowV2.js
codigo:
  - web:src/pages/settings/bot/**
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/chat/chatBotHandler.js
  - web:src/pages/settings/automations/**
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/controllers/ConditionProcessorController.js
  - api-v0:server/modules/conditionProcessor.js
verificado_em: 2026-12-01
---

## Pergunta

Como inserir o nome do contato ou do atendente nas mensagens?

## Resposta

Use as chaves entre chaves duplas — como `{{name}}` ou `{{first_name}}` para o contato e `{{operator}}` para o membro responsável pela conversa — escritas coladas e em minúsculas.

| Chave | O que insere | Onde vale |
| --- | --- | --- |
| `{{name}}` | Nome do contato no cadastro (vem do perfil do WhatsApp; pode conter emojis e fica vazio se não houver nome) | Mensagens do bot, **Notificar** (**Texto**), **Ação de CRM** (nome do negócio), automações (**Enviar mensagem** e **Agendar mensagem**) e **Mensagem ao resolver conversa** |
| `{{first_name}}` | Primeira palavra do nome do contato | Mesmos locais de `{{name}}` |
| `{{last_name}}` | Última palavra do nome do contato (não aparece no seletor `{}`; digite à mão) | Mensagens do bot e automações (**Enviar mensagem** e **Agendar mensagem**) |
| `{{email}}`, `{{phone}}`, `{{protocol}}` | E-mail, telefone do contato e protocolo da sessão | Bot (seletor `{}`), automações e **Mensagem ao resolver conversa** |
| `{{chave_do_campo}}` / `{{json:<chave>.<caminho>}}` | Campos personalizados do contato (e, no bot, também da sessão e campos do tipo json) | Bot (seletor `{}`); em automações valem apenas campos personalizados do contato |
| `{{operator}}` | Nome do membro responsável pela conversa no momento do envio (vazio se não houver responsável; não aparece no seletor `{}`; digite à mão) | Mensagens do bot, bloco **Definir campo**, campos de negócio da **Ação de CRM**, **Notificar** (**Texto**), automações e templates oficiais (corpo e botões de URL) |

**Regras de formato e limitações:**

- **Formato exato:** escreva em minúsculas e sem espaços internos (`{{name}}`). Formas como `{{ name }}` ou `{{Name}}` não são reconhecidas e saem vazias.
- **Chave sem dado ou inexistente:** sai sempre vazia na mensagem final (não fica escrita como `{{...}}`).
- **Repetições na mesma mensagem:** chaves comuns (como `{{name}}` e `{{first_name}}`) são trocadas em **todas** as ocorrências no texto; já `{{operator}}` e `{{customer_message}}` trocam apenas a **primeira** ocorrência.
- **Seletor do bot:** o botão `{}` (**Chaves reservadas**) nos campos de texto do bot mostra os grupos "Sessão da conversa" (**Protocolo** `{{protocol}}` e campos de sessão) e "Contato" (**Nome** `{{name}}`, **Primeiro nome** `{{first_name}}`, **E-mail** `{{email}}`, **Telefone** `{{phone}}` e campos personalizados). Ele não lista `{{operator}}` nem `{{last_name}}`. A opção **Link da conversa** aparece no seletor do bot, mas só funciona na simulação e sai em branco na conversa real.
- **Tela Geral:** entre as mensagens automáticas de **Configurações** → **Ambiente** → **Geral**, apenas **Mensagem ao resolver conversa** troca chaves.

Veja [Gatilhos, condições e ações das automações](/docs/automacao/gatilhos-e-acoes) e [Mensagens automáticas e regras da caixa de entrada](/docs/administracao/mensagens-automaticas).

## Variações

- colocar o primeiro nome do cliente na saudação do bot
- variável para mostrar o nome do atendente que está atendendo
- como puxar o nome do contato no nome do negócio no bot
- variável name saiu em branco na mensagem
- {{operator}} funciona em template oficial do whatsapp
- por que {{ name }} com espaço não funcionou

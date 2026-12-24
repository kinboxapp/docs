---
title: O agente de IA consegue atualizar o nome, o telefone ou outro campo do contato?
description: Sim, pela ferramenta Atualizar contato quando o contato informa o dado ou pela ação Definir campos em um ponto fixo do fluxograma.
keywords: [agente de ia atualizar contato, ferramenta atualizar contato, definir campos fluxograma, atualizar nome contato ia, atualizar telefone contato ia, atualizar email contato, atualizar sessão ferramenta, campos personalizados contato ia, requisição http contact phone]
publico: llm
tipo: faq
fontes:
  - lacuna 6b204505c38ba842bfc7c8d4
  - api:src/modules/agents/tools/update-contact.tool.ts
  - api:src/modules/agents/flow/actions/set-fields.action.ts
  - api:src/modules/agents/tools/http-request.tool.ts
  - api:src/modules/agents/flow/actions/http-request.action.ts
  - api:src/modules/agents/agent.runner.ts
codigo:
  - api:src/modules/agents/tools/update-contact.tool.ts
  - api:src/modules/agents/flow/actions/set-fields.action.ts
  - api:src/modules/agents/tools/http-request.tool.ts
  - api:src/modules/agents/flow/actions/http-request.action.ts
  - api:src/modules/agents/agent.runner.ts
verificado_em: 2026-12-24
---

## Pergunta

O agente de IA consegue atualizar o nome, o telefone ou outro campo do contato?

## Resposta

Sim. Você pode fazer o agente de IA gravar dados do contato de duas formas:

- **Ferramenta Atualizar contato:** fica no cartão **Ferramentas**, aba **Core**. O agente grava o dado quando o contato o informa na conversa. Ele altera apenas os campos que você adicionou à ferramenta, cada um com a sua **Condição** (por exemplo, "quando o contato disser o nome completo"). Aceita **Nome**, **E-mail**, **Telefone**, **Notas** e campos personalizados do contato. Para atualizar campos da sessão pela ferramenta, use **Atualizar sessão**.
- **Ação Definir campos:** usada no fluxograma do agente de texto para gravar em um ponto fixo do fluxo, com valor em **Manual**, **Prompt AI** ou **Auto**. Essa ação também aceita campos personalizados da sessão.

Como a gravação se comporta:

- O valor novo substitui o que já estava preenchido no campo.
- Valor vazio não apaga dados existentes: na ferramenta, campos em branco são ignorados; em **Definir campos**, se a IA não conseguir extrair um valor, o campo permanece inalterado.
- No chat de teste, as duas formas são simuladas e nada é gravado no contato real.

Para enviar os dados do contato em uma chamada externa, use `{{contact.phone}}`, `{{contact.name}}`, `{{contact.email}}` ou `{{contact.<placeholder do campo>}}` no endereço, cabeçalho ou corpo da ferramenta HTTP ou da ação **Requisição HTTP**.

## Variações

- como fazer o agente de ia salvar o nome e o email do contato
- agente de ia consegue preencher campo personalizado do contato
- diferença entre atualizar contato e definir campos no agente de ia
- agente de ia apaga o campo do contato se o cliente não informar
- por que o agente de ia não salvou o contato durante o chat de teste
- como atualizar campos da sessão pelo agente de ia
- quais variáveis usar para mandar telefone e nome do contato na requisição http do agente

---
title: "MCP: clientes aceitos, OAuth e token, permissões e o que aparece na Auditoria"
description: Referência do MCP da Kinbox — aplicativos e configurações, permissões da conexão, ferramentas por permissão, limites de uso, travas por papel, erros, parceiros, duração da conexão e registro na Auditoria.
keywords: [mcp erro, rate_limited, provisional_lock, permission_denied, confirmation_required, limite mcp, limite diário por token de api, conexão expirou, autorização indisponível, pedido de autorização expirou, conversations_read, messages_send, channels_read test, start_bot bot desligado, automations_read, node_types, validate, FIELD_UNKNOWN, VALUE_INVALID, FIELD_REQUIRED, REF_NOT_FOUND, FIELD_WARNINGS_TRUNCATED, campaigns_read, failuresByCode, errorCode, errorCategory, errorMessage, auditoria mcp, via mcp, via parceiro mcp, parceiro mcp, conexões ativas, scope_required, ferramenta não aparece, privacidade mcp, exemplos de pedidos, mcp não aparece, onde fica o mcp, knowledge_bases, base de conhecimento mcp]
publico: llm
tipo: referencia
fontes:
  - KIN-8185
  - kinboxapp/kinbox-api-v2#832
  - kinboxapp/kinbox-api-v2#831
  - KIN-7943
  - kinboxapp/kinbox-api-v2#709
  - KIN-8075
  - kinboxapp/kinbox-api-v2#673
  - KIN-8072
  - kinboxapp/kinbox-api-v0#228
  - kinboxapp/kinbox-api-v2#713
  - kinboxapp/kinbox-web#1098
  - KIN-8027
  - kinboxapp/kinbox-api-v2#653
  - kinboxapp/kinbox-web#1015
  - KIN-5598
  - kinboxapp/kinbox-api-v0#216
  - kinboxapp/kinbox-api-v2#684
  - lacuna suporte-10-10
  - KIN-7851
  - KIN-7898
  - KIN-7903
  - KIN-7924
  - kinboxapp/kinbox-api-v2#561
  - kinboxapp/kinbox-api-v2#563
  - kinboxapp/kinbox-api-v2#591
  - kinboxapp/kinbox-api-v2#601
  - kinboxapp/kinbox-api-v2#612
  - kinboxapp/kinbox-landing#33
  - api:src/modules/mcp/mcp-server.factory.ts
  - api:src/modules/mcp/mcp-rate-limit.service.ts
  - api:src/modules/mcp/mcp-auth.service.ts
  - api:src/modules/mcp/mcp-audit.service.ts
  - api:src/modules/mcp/mcp-tool.registry.ts
  - api:src/modules/mcp/tools/knowledge.actions.ts
  - api:src/modules/mcp/oauth/mcp-oauth.service.ts
  - api:src/shared/auth/operator-access.ts
  - KIN-8395
  - kinboxapp/kinbox-api-v2#949
  - kinboxapp/kinbox-web#1303
  - KIN-8034
  - kinboxapp/kinbox-api-v2#956
  - kinboxapp/kinbox-web#1314
codigo:
  - web:src/pages/settings/mcp/**
  - web:src/pages/oauth/McpConsent.tsx
  - web:src/pages/settings/audit/Audit.tsx
  - api:src/modules/mcp/**
  - api:src/modules/mcp/guides/agent.md
  - api:src/shared/auth/operator-access.ts
  - api:src/shared/auth/partner-access.service.ts
  - api:src/shared/helpers/subscription-access.helper.ts
verificado_em: 2026-12-31
---

Referência técnica do MCP da Kinbox, complementando [Conectar o Claude, o ChatGPT e outros agentes de IA (MCP)](/docs/desenvolvedor/mcp).

## Endereço, aplicativos e formas de conexão

O item **MCP** aparece em **Configurações** → **Integrações** nos dois layouts (antigo e novo), para quem tem a permissão **Integrações**.

- **URL única do servidor MCP:** `https://mcp.kinbox.com.br/mcp`.
- **Acesso à tela MCP:** **Configurações** → **Integrações** → **MCP** exige a permissão **Integrações** ou ser proprietário do workspace (veja [Referência de permissões](/docs/administracao/referencia-de-permissoes)).
- **Aplicativos com passo a passo na tela:** **Claude** (inclui o comando do Claude Code), **ChatGPT**, **Codex** e **Cursor**, todos por OAuth; a aba **Outros** traz a configuração JSON para qualquer aplicativo com servidor MCP, por OAuth ou, sem OAuth, com um token de API no cabeçalho `Authorization: Bearer kb_live_<seu_token>` (veja [Criar um token de API](/docs/desenvolvedor/tokens-de-api)). Passos em [Conectar o Claude, o ChatGPT e outros agentes de IA (MCP)](/docs/desenvolvedor/mcp).
- **Conexões ativas:** o cartão vem aberto por padrão, com contador e ícone **Atualizar** ao lado, listando todas as conexões OAuth vigentes (não revogadas e não expiradas) do workspace. Cada linha mostra ícone e nome do aplicativo, selos de permissão (**Leitura**, **Escrita**, **Envio** e **Parceiro** em violeta para membros elegíveis de parceiro), avatar e nome do membro que autorizou (ou **Membro removido** com ícone de alerta), `Conectado em` com a data/hora original da autorização (não muda ao renovar o token; em conexões mais antigas, a data pode ser aproximada), último uso (`Usado agora` em menos de 60 s, `Usado há {{time}}` com data completa ao passar o mouse, ou `Nunca usado`) e botão **Revogar** (confirmação `"Revogar a conexão \"{{name}}\" de {{member}}? O aplicativo perderá o acesso imediatamente."`, ou sem o membro enquanto a lista carrega; sucesso `"Conexão revogada"`).
- **OAuth × token de API:** conexões OAuth valem para o **workspace aberto no navegador** na hora de autorizar e aparecem em **Conexões ativas** (a lista mostra todas as conexões OAuth do workspace). Claude, ChatGPT, Claude Code e Codex podem se identificar por uma URL pública, e Claude Code e Codex usam retorno em `localhost` com qualquer porta (sem ação do cliente). Conexões feitas por token de API não aparecem em **Conexões ativas** — para encerrá-las, revogue o token em **API Tokens**.
- **Papel de quem autoriza:** no workspace da conexão, a IA age com o papel de quem autorizou a conexão (ou de quem criou o token de API). Nos workspaces clientes de um parceiro, vale a regra da seção Parceiros.

## Permissões da conexão

| Permissão na tela **Autorizar acesso** | Descrição exibida | Padrão |
| --- | --- | --- |
| **Ver conversas, contatos e negócios** | "Ler conversas, mensagens, contatos, negócios e configurações do workspace" | Sempre marcada (obrigatória) |
| **Alterar conversas, contatos e negócios** | "Alterar tags, atribuições, grupos, contatos e negócios (não envia mensagens)" | Marcada |
| **Enviar mensagens aos seus clientes** | "Enviar mensagens aos seus clientes em seu nome" | Desmarcada |
| **Acessar os ambientes clientes do parceiro** | Disponível apenas em workspaces de parceiro para membros com **Pode inspecionar clientes (Básico)** ou **(Avançado)** | Desmarcada |

## Ferramentas por permissão

A IA só enxerga as ferramentas das permissões concedidas na conexão: uma ferramenta de permissão não concedida não aparece no aplicativo de IA. O papel de quem autorizou não esconde ferramentas; ele recusa a chamada com `PERMISSION_DENIED` (veja Erros). Os nomes abaixo são os mesmos registrados na **Auditoria**:

| Permissão | Ferramentas e ações |
| --- | --- |
| **Ver** (`read`) | `conversations_read` (buscar, abrir, ler mensagens, status de envio e agendadas), `reports_read` (visão geral, produtividade, atribuição, avaliação e sessões; até 92 dias por pedido), `contacts_read` (contatos e organizações), `deals_read` (negociações, funis e produtos), `tasks_read`, `campaigns_read` (campanhas, resultados com `results` e diagnóstico com `diagnose`), `channels_read` (canais, status e ação `test` — **Testar conexão do canal** — para diagnosticar até 10 canais ativos de WhatsApp, Instagram e Facebook visíveis ao membro, sem reiniciar nem reconectar; sem permissão específica de papel; funciona também em modo parceiro), `catalog_read` (membros, grupos, tags, campos personalizados, frases rápidas, templates, bots, horários e bases de conhecimento dos agentes com `knowledge_bases`), `team_read` (membros, papéis e regras de atribuição), `automations_read` (listar, abrir, validar e consultar a referência de campos de cada tipo de nó com `node_types` para bots, agentes, cenários e automações), `billing_read` (plano, faturas, créditos de SMS e saldo; exige **Assinatura** no papel), `get_guide`, `help_read` (busca na central de ajuda), `report_gap` (avisa o que faltou na central de ajuda ou no MCP) e `list_partner_workspaces` (com permissão de parceiro). |
| **Alterar** (`write`) | `conversations_write` (resolver, reabrir, atribuir, mover de grupo, tags, nota interna, pendência, lida/não lida, seguir, campos, parar bot, cancelar agendamento, fixar nota, bloquear contato), `contacts_write` (criar, editar e excluir contatos e organizações), `deals_write` (criar, editar, mover etapa, excluir, ligar negociação à conversa, produtos e funis), `tasks_write`, `campaigns_write` (renomear, pausar e excluir; criar campanha pelo MCP só para WhatsApp por QR Code ou SMS, e a mensagem de campanha com template do WhatsApp oficial só muda pelo app), `settings_write` (tags, frases rápidas, campos personalizados, grupos, horários e bases de conhecimento dos agentes com `create_knowledge_base`, `update_knowledge_base` e `delete_knowledge_base`), `team_write` (convidar, editar, desativar e remover membros, papéis e regras de atribuição), `channels_write` (criar canal de WhatsApp por QR Code) e `automations_write` (criar e configurar bots, agentes, cenários e automações). |
| **Enviar** (`send`) | `messages_send` (responder texto e mídia, iniciar conversa por telefone via WhatsApp ou SMS, reagir, encaminhar e apagar mensagem). Algumas ações de ferramentas de escrita exigem as duas permissões, **Alterar** e **Enviar**, e contam no limite de envio: em `conversations_write`, `start_bot` (iniciar bot — exige **Iniciar Bot** e permissão para responder a conversa; inicia o bot mesmo se ele estiver desligado, sem ligar o interruptor automático; continua recusando bot de outro workspace/inexistente, conversas do Mercado Livre e conversas resolvidas), `schedule` (agendar mensagem) e `edit_schedule` (editar agendamento); em `campaigns_write`, `create` (criar campanha), `edit_message` (editar a mensagem) e `resume` (retomar). Em `automations_write`, criar já ativo, ligar ou editar um fluxo que pode rodar também exige **Alterar** e **Enviar**; rascunhos e desligar exigem só **Alterar**. |

## Fluxos: `node_types` e avisos do `validate` (`automations_read`)

- **Ação `node_types` (`automations_read`, somente leitura):** exige a permissão **Ver** (`read`) na conexão e a permissão correspondente do papel para o tipo de fluxo (**Bot**, **Agentes de IA**, **Cenários** ou **Automações**).
  - **Parâmetros:** `kind` (obrigatório: `bot`, `agent`, `scenario` ou `automation`) e `types` (opcional: lista de strings, máx. 80 caracteres cada, até **10 itens** por chamada; não existe parâmetro `type` no singular).
  - **Sem `types`:** devolve o índice do `kind`, com formato do nó (`shape`), variáveis (quando houver), campos comuns (`commonFields`) e a lista de tipos (`type`, `label` e `summary`, sem os campos individuais; tipos legados ficam fora do índice).
  - **Com `types`:** devolve os campos aceitos de cada tipo pedido (nome, tipo, valores aceitos, obrigatoriedade, valor padrão e descrição curta, incluindo subcampos). Tipos não encontrados voltam em `unknownTypes` junto com `validTypes`; pedidos repetidos são deduplicados.
- **Avisos do `validate` (`automations_read`):** o `validate` testa um fluxo sem gravar (inclusive um fluxo já salvo, passando apenas `id`). Além dos erros do validador do tipo de fluxo (que definem `ok: false` e impedem salvar ou ligar um fluxo executável), devolve avisos (`severity: "warning"`) que **não mudam o `ok`** e **aparecem apenas no `validate`** (não vêm nas respostas de `create` nem de `update` em `automations_write`):
  - `FIELD_UNKNOWN`: chave no nó (ou `field` em condição de automação) que não consta na referência do tipo, quando o objeto não aceita chaves abertas.
  - `VALUE_INVALID`: valor fora dos valores aceitos do campo (em lista, verifica cada item; em `node.data` de agente e em `template`, variável inteira `{{...}}` é aceita, mas texto misto não).
  - `FIELD_REQUIRED`: campo obrigatório da referência ausente, nulo, vazio ou lista vazia (não conta campo condicional, com valor padrão, legado ou em objeto com `enabled: false`; não repete caminho já apontado como erro pelo validador do fluxo).
  - `REF_NOT_FOUND`: id de referência que não existe no workspace, com dica da ferramenta que lista a entidade.
  - `FIELD_WARNINGS_TRUNCATED`: aparece quando há muitos avisos de campo na mesma validação e a lista é cortada — corrija os avisos exibidos e rode `validate` novamente para ver o restante.
- **O que `REF_NOT_FOUND` confere e o que não confere:**
  - **Confere no workspace:** grupo, tag e canal (inativos contam como inexistentes); operador (vínculo com o workspace inativo conta como inexistente); horário de atendimento e regra de atribuição (inativos continuam contando como existentes); campanha, funil, etapa (quando há funil no mesmo objeto, confere nas etapas desse funil; se o funil não existe, só o funil avisa), produto e base de conhecimento.
  - **Não gera `REF_NOT_FOUND`:** id vazio, `0`, id com variável (`{...}` ou começando com `$`) ou fora do formato esperado; referência a outro nó; e entidades sem essa consulta — campo personalizado, template, credencial e itens de agenda (recurso e serviço).
  - **Erros que bloqueiam em vez de só avisar:** referências a bot ou agente dentro de fluxos e, em automações, tag, grupo, canal ou bot inexistentes são apontados como **erro** pelo validador do fluxo (`REF_MISSING` na automação), impedindo salvar — nesses caminhos não sai aviso duplicado.
- **Webhook de entrada em cenário:** cenário com gatilho de webhook de entrada (`webhook_inbound`) sem URL de webhook (`webhookUrl`) passa a dar erro (`REQUIRED_FIELD`), bloqueando o salvamento pela API e pelo MCP.
- **IDs das etapas de agente de IA ao salvar (`automations_write`):** os IDs das etapas seguem o padrão do editor — números sequenciais em texto (`"1"`, `"2"`), com o início em `"start"`. Um ID novo fora do padrão vira o próximo número ao salvar, e as referências a ele no fluxo são trocadas junto; a resposta devolve `idMap`, com o ID enviado e o ID gravado. IDs em texto já salvos antes não mudam. Bots e cenários não mudam.

## Exemplos de pedidos

Frases fictícias que um usuário pode digitar no aplicativo de IA, com a ferramenta usada e a permissão da conexão exigida:

| Pedido | Ferramenta e ação | Permissão |
| --- | --- | --- |
| "Resuma as conversas abertas de hoje." | `conversations_read` (`search` com status aberta, depois as mensagens) | **Ver** |
| "Encontre o contato Ana Souza e resuma o histórico de conversas dela." | `contacts_read` e `conversations_read` | **Ver** |
| "Liste as negociações abertas no funil Vendas." | `deals_read` (`pipelines` e `search`) | **Ver** |
| "Qual foi o tempo médio de primeira resposta de cada membro nesta semana?" | `reports_read` (produtividade) | **Ver** |
| "Crie uma tarefa para amanhã às 10h na negociação Loja Exemplo." | `deals_read` para achar a negociação e `tasks_write` (`create` com a negociação e o prazo) | **Ver** e **Alterar** |

Em todos, vale também o papel de quem autorizou: sem a permissão do papel, a chamada é recusada com `PERMISSION_DENIED`.

## Confirmação e o que a IA não faz

- **Ações irreversíveis:** exigem confirmação explícita do usuário; sem confirmação a chamada é recusada com `CONFIRMATION_REQUIRED`. Lista: apagar mensagem (`messages_send`); excluir contato e organização (`contacts_write`); excluir negociação, produto e funil (`deals_write`); excluir campanha (`campaigns_write`); excluir tarefa (`tasks_write`); excluir tag, frase rápida, grupo, horário de atendimento e base de conhecimento de agente (`settings_write`); desativar e remover membro, excluir papel e regra de atribuição (`team_write`).
- **Aviso ao aplicativo de IA:** toda ferramenta de escrita que altera ou apaga dados (inclusive ferramentas que misturam ações comuns e de exclusão) é anunciada como podendo alterar dados, então o Claude e o ChatGPT podem pedir confirmação antes de executar, mesmo em ações comuns. Isso é separado do `CONFIRMATION_REQUIRED`, que é da Kinbox (as duas confirmações coexistem). As ferramentas que alcançam pessoas fora do workspace — envio e agendamento de mensagens (`messages_send`, `conversations_write`), início de bot (`conversations_write`), campanhas (`campaigns_write`) e convite de membro (`team_write`) — são anunciadas como alcançando terceiros.
- **Assinatura:** `billing_read` é somente leitura; o MCP não cancela nem troca o plano.
- **Conversas antigas:** não envia mensagens em conversas resolvidas há mais de 30 dias (`"Conversa resolvida há mais de 30 dias. Envio bloqueado por política do MCP."`).
- **WhatsApp oficial:** fora da [janela de 24 horas](/docs/canais/whatsapp/whatsapp-cloud-api/janela-de-24-horas), envia apenas template aprovado.

## Limites de uso

Limites configurados hoje (podem mudar):

- **Chamadas gerais:** 120 por minuto.
- **Envio de mensagens e ações que exigem Enviar:** 10 por minuto. Em conexões por token de API, também 500 por dia por token.
- **Novas conversas por telefone:** 5 por minuto. Em conexões por token de API, também 100 por dia por token.
- **Concorrência:** até 3 chamadas ao mesmo tempo; chamadas extras aguardam até 30 segundos na fila e, se não liberarem, falham com `"Too many concurrent calls..."`.
- **Consultas longas:** interrompidas em cerca de 55 segundos com `"A consulta demorou demais e foi interrompida. Reduza o período (from/to) ou use filtros mais específicos."`.
- **Período de relatórios e buscas:** até 92 dias por pedido.

Ao ultrapassar um limite, a ferramenta retorna `RATE_LIMITED` com o tempo de espera em segundos: espere esse tempo antes de repetir a chamada.

## Travas por papel

O proprietário do workspace nunca sofre trava. Papéis com determinadas restrições de visualização ou envio recebem `PROVISIONAL_LOCK`: o MCP fica bloqueado para esses papéis. O que fazer: peça ao proprietário do workspace para usar o MCP ou ajustar o seu papel.

Restrições que ativam essa trava (rótulos de **Configurações** → **Ambiente** → **Permissões**):

- **Esconder tags se não for atribuido**
- **Esconder informações do contato**
- **Esconder notas do contato**
- **Esconder informações da sessão**
- **Esconder linha do tempo**
- **Esconder lead score**
- **Esconder sentimento do cliente**
- **Somente pode iniciar chat ativo com conversa não atribuída a outro membro.** (e as duas variações de restrição de chat ativo)
- **Limitar horário que pode responder**
- **Limitar canais que pode responder**
- **Impedir envio de palavras proibidas**
- **Limitar horário de acesso ao ambiente**
- **Somente pode ver canais na lista se estiver no grupo do canal**
- **Somente pode ver frases rápidas na lista se estiver no grupo da frase rápida**
- Papel sem nenhuma opção selecionada em **Acesso as Conversas**

## Erros

- **Na tela Autorizar acesso** (pedido válido por 15 minutos): título `"Autorização indisponível"` com `"Pedido de autorização inválido."`, `"Pedido de autorização não encontrado ou expirado."`, `"Pedido de autorização expirou"` ou `"Pedido de autorização já foi respondido"`.
- **Ao clicar em Autorizar ou Cancelar:** se a decisão falhar, aparece o aviso flutuante `"Não foi possível concluir a autorização."` (ou a mensagem devolvida, como `O escopo "read" é obrigatório`).
- **Ferramenta não aparece:** a permissão correspondente não foi marcada na conexão. Não dá para incluir permissões numa conexão existente: revogue em **Conexões ativas** e autorize de novo marcando a opção. Numa conexão por token de API, valem as permissões do token.
- **Ação de envio sem Enviar (`SCOPE_REQUIRED`):** a ferramenta aparece, mas a ação que dispara mensagens é recusada com `"<ferramenta> com action <ação> dispara mensagens ao cliente final e exige o escopo send, que esta conexão não tem."`.
- **Papel sem permissão (`PERMISSION_DENIED`):** `"Seu papel não permite usar <ferramenta>..."` ou `"Seu papel não permite <ferramenta> com action <ação>..."`. O que fazer: pedir a quem gerencia os papéis para ajustar o papel.
- **Na autenticação (HTTP 401):** `Missing or invalid Authorization header`, `Invalid, expired or revoked access token`, `Invalid or revoked API token`, `Unsupported token type`, `Operador inativo ou removido do workspace`.
- **Nas ferramentas:** `FORBIDDEN`, `PERMISSION_DENIED` (`"Seu papel não permite..."`), `SCOPE_REQUIRED`, `PROVISIONAL_LOCK`, `CONFIRMATION_REQUIRED`, `NOT_FOUND`, `RATE_LIMITED`, `TIMEOUT`, `VALIDATION_FAILED`, `LIMIT_REACHED`, `PARTNER_ACCESS_DENIED`, `PARTNER_CONVERSATIONS_BLOCKED` e `TOOL_ERROR`.
- **Assinatura ou teste grátis vencidos:** a partir do 4º dia depois de **Expira em** (carência de 3 dias; status **Cancelado** sozinho não bloqueia), o acesso pelo MCP é recusado com as mensagens:
  - Autorização OAuth: `"A assinatura deste ambiente está expirada. Não é possível realizar a autenticação."`
  - Token de API (`kb_live_`, HTTP 403) ou uso: `"A assinatura deste ambiente está expirada. O acesso pelo MCP volta quando ela for regularizada."`
  - Conexão OAuth encerrada: `"Esta conexão foi encerrada porque a assinatura do ambiente expirou. Regularize a assinatura e autentique novamente."`
  - Falha temporária ao conferir a assinatura: `"Não foi possível conferir a assinatura do ambiente agora. Tente novamente em instantes."`
  - Parceiro em workspace cliente vencido: `"A assinatura deste workspace cliente está expirada. O acesso pelo MCP volta quando ela for regularizada."`

## Duração, renovação e revogação

- **Renovação OAuth:** o acesso dura 1 hora e é renovado automaticamente. Se ficar 30 dias sem renovação, expira e exige nova conexão.
- **Revogação:** clicar em **Revogar** em **Conexões ativas** encerra o acesso imediatamente; a renovação também deixa de funcionar e as chamadas seguintes recebem HTTP 401 (`Invalid, expired or revoked access token`). A conexão não volta sozinha: para usar de novo, refaça a conexão no aplicativo de IA (desconectando ou removendo o conector da Kinbox, se ele ainda aparecer) e autorize outra vez.
- **Membro desativado ou removido:** a conexão para na chamada seguinte e não renova (o mesmo vale para token de API).
- **Assinatura ou teste grátis vencidos:** a partir do 4º dia depois de **Expira em** (mesma carência de 3 dias para assinatura e teste grátis; status **Cancelado** sozinho não bloqueia), o workspace perde o acesso pelo MCP. No OAuth, autorizar, renovar e usar são recusados, e as conexões do workspace são encerradas (na chamada ou por uma verificação que roda de hora em hora); pagar não reativa a conexão — é preciso conectar o aplicativo e autorizar de novo. Com token de API (`kb_live_`), apenas o MCP é recusado (HTTP 403): o token não é revogado, a API pública `/v1` não muda e o token volta a funcionar no MCP sozinho quando a assinatura é regularizada.

## Parceiros

Com a permissão de parceiro (OAuth ou token de API com **Parceiro**, exigindo workspace de parceiro e **Pode inspecionar clientes (Básico)** ou **(Avançado)**), a IA lista os workspaces clientes via `list_partner_workspaces` e age neles dentro da restrição de ambientes do papel do parceiro. Num workspace cliente, a IA age com o papel de proprietário daquele cliente, mas continua sujeita às permissões de parceiro do seu papel (sem elas, `PERMISSION_DENIED`) e à opção **Permitir que o parceiro veja as conversas** do cliente.

Se o workspace cliente desativar **Permitir que o parceiro veja as conversas** (**Configurações** → **Ambiente** → **Geral**), o acesso a conversas e mensagens pelo parceiro retorna `PARTNER_CONVERSATIONS_BLOCKED`.

Se um workspace cliente estiver vencido (a partir do 4º dia depois de **Expira em**), o parceiro perde leitura e escrita pelo MCP apenas nesse workspace cliente (mensagem: `"A assinatura deste workspace cliente está expirada. O acesso pelo MCP volta quando ela for regularizada."`); os outros workspaces clientes seguem funcionando normalmente.

## Privacidade

Os dados que o assistente lê pelo MCP (conversas, mensagens, contatos, negociações e o que mais as permissões liberarem) são enviados ao provedor do aplicativo de IA conectado e seguem a política de privacidade desse provedor. Na Kinbox, o tratamento dos dados segue a [Política de Privacidade](https://www.kinbox.com.br/privacy/) (seção 21, "Conectores de assistentes de IA (MCP)") e os [Termos de Uso](https://www.kinbox.com.br/terms/) (seção 19, "Conectores de assistentes de IA"). Para cortar o acesso, revogue a conexão em **Conexões ativas** (OAuth) ou o token em **API Tokens**.

## Auditoria

- Cada chamada bem-sucedida fica registrada em **Configurações** → **Auditoria** (exige a permissão **Auditoria**) em nome do membro que conectou, com entidade **MCP**, nome da ferramenta (por exemplo, `conversations_read`) e ação `mcp:<ferramenta>`.
- **Retenção:** 30 dias para chamadas comuns; 180 dias para ações irreversíveis e chamadas de parceiro.
- **Parceiro:** chamadas feitas por um parceiro no workspace cliente aparecem com `"Ação feita por um parceiro pelo MCP"` e podem ser filtradas por **Parceiro via MCP**.
- **Central de ajuda:** a ferramenta `help_read` grava apenas a ação na auditoria, sem registrar o texto da pergunta.

## Selo via MCP

- **Exibição:** registros novos criados pelo MCP mostram automaticamente o selo **via MCP** (ou **via parceiro (MCP)** em workspaces clientes de parceiro) ao lado do nome de quem autorizou (dicas ao passar o mouse: `"Feita pelo MCP em nome de {{name}}"`, `"Feita pelo MCP"`, `"Feita por um parceiro, pelo MCP, em nome de {{name}}"` ou `"Feita por um parceiro, pelo MCP"`). O selo não exige configuração nem permissão extra e não identifica qual aplicativo de IA (Claude, ChatGPT etc.) executou a ação.
- **Onde aparece:**
  - **Conversa (Caixa de entrada):** cabeçalho de mensagem, nota privada, mídia e encaminhamento (abre sempre um cabeçalho novo mesmo em sequência do mesmo autor; o contato final recebe o mesmo conteúdo, sem o selo).
  - **Tarefa:** comentários e aba **Histórico**.
  - **Negócio:** linha de atividade na linha do tempo do negócio.
  - **Contato:** ao lado de **Criado por** no perfil do contato, na coluna de criador da tabela e na lista de contatos (para contatos criados pelo MCP; mesmo em modo parceiro, contatos mostram **via MCP**).
  - **Notificações (sino):** depois do nome do autor.
- **Limites e bordas:** aparece apenas em registros criados pelo MCP depois dessa atualização (registros e contatos antigos não ganham selo). Alterações posteriores não removem o selo do registro criado, e cada mudança registrada na linha do tempo gera uma nova atividade com o próprio selo. Ações disparadas indiretamente em segundo plano podem ficar sem selo. Chamadas da API pública `/v1` não recebem selo.

## Iniciar bot desligado (`start_bot`)

- A ação `start_bot` de `conversations_write` inicia o bot escolhido mesmo que o interruptor dele esteja desligado (espelhando **Executar bot** do app), sem ligar o interruptor do bot (ele continua sem iniciar automaticamente em conversas novas).
- Exige escopos **Alterar** (`write`) e **Enviar** (`send`), permissão **Iniciar Bot** no papel e permissão para responder a conversa (quando o papel só permite responder conversas atribuídas ao membro, retorna `"Seu papel só permite responder conversas atribuídas a você, e a conversa {id} não está."`).
- Recusas mantidas: bot de outro workspace ou inexistente (`"Bot {botId} não encontrado neste workspace (catalog_read bots)."`), conversa do Mercado Livre (`"Não é possível iniciar bot em conversas do Mercado Livre."`) e conversa resolvida (`"A conversa {id} está resolvida: reabra antes de iniciar um bot."`).
- Conta no limite de envio do MCP e devolve `{ started: true, botId, botName }`.

## Resultados e falhas de campanha (`campaigns_read`)

- **Permissões e visibilidade:** exige escopo **Ver** (`read`) na conexão e a permissão **Campanhas** no papel. Campanhas de outro workspace ou de canal fora da visibilidade do papel retornam `NOT_FOUND` (`"Campanha {id} não encontrada ou fora da visibilidade do seu papel"`). Se o papel tiver **Esconder telefone**, o telefone dos contatos é omitido.
- **Ação `results`:** aceita `campaignId`, `leadStatus`, `limit` (padrão 20, de 1 a 100) e `offset` (máx. 10.000).
- **Retorno de `results`:** `campaign`, `leadsByStatus` (contagem por status), `failuresByCode`, `leads`, `totalCount`, `limit`, `offset` e `isPartial` (verdadeiro quando a campanha ultrapassa 500 lotes).
- **`failuresByCode`:** lista `[{ code, count }]` ordenada da maior contagem para a menor, calculada sobre **todos** os contatos com status `failed` da campanha (não apenas a página atual); `code: null` agrupa falhas sem código identificável.
- **Campos de erro por contato com falha:** cada item com falha em `leads` traz `errorCode`, `errorCategory` e `errorMessage`. Contatos sem falha não trazem esses campos (ficam omitidos), e registros com motivo vazio ou `"-"` não entram como erro.
- **Texto saneado (não é o texto original da Meta):** `errorMessage` devolve sempre uma mensagem saneada (nunca o texto cru da Meta ou do provedor), e o MCP não devolve `message` nem `failureReason`. Os 20 códigos novos traduzidos na tela da Kinbox (**Detalhes** e **Falhas por motivo**) valem apenas para a tela, não para o MCP: códigos fora do dicionário do MCP voltam com `errorCategory: "unknown"` e `errorMessage: "A Meta retornou um erro inesperado. Tente novamente."`. Falhas sem código identificável retornam `errorCategory: "unknown"` e `"Não foi possível enviar a mensagem. Verifique o status do canal e tente novamente."`. A extração do código no MCP e na tela pode divergir em alguns formatos de mensagem.
- **Ação `diagnose`:** agrupa as falhas da campanha por categoria e também ignora registros com motivo vazio ou `"-"`.

## Bases de conhecimento dos agentes

- **Escopo:** gerencia apenas os conhecimentos dos **agentes de IA** (ver [Ensinar o agente com arquivos, textos, sites e vídeos](/docs/agente-de-ia/conhecimento)). As bases do bot e do copiloto (**Configurações** → **Automação** → **Base de conhecimento**) não entram nessa lista.
- **Listar (`catalog_read`, ação `knowledge_bases`):** exige a permissão de conexão **Ver** (`read`). Lista as **200** mais novas com id, nome, versão, tipo e status; `search` filtra pelo nome. Com `knowledgeBaseId`, traz também o conteúdo das bases de texto.
- **Criar, editar e excluir (`settings_write`):** ações `create_knowledge_base`, `update_knowledge_base` e `delete_knowledge_base`. Exigem a permissão de conexão **Alterar** (`write`) e a permissão **Base de conhecimento** no papel. Excluir é irreversível e exige confirmação (`CONFIRMATION_REQUIRED` sem ela).
- **Tipos e conteúdo:** aceita texto ou Markdown de até **50.000 caracteres**; em `update_knowledge_base`, `content` substitui o texto inteiro. Bases de arquivo, site ou YouTube são criadas só na Kinbox — pelo MCP dá para renomear e excluir. (Na tela da Kinbox, o conteúdo de um conhecimento continua sem edição; só o nome muda.)
- **Processamento e saldo:** depois de criar ou trocar o conteúdo, a base é processada e consome saldo da carteira, como na tela. O agente usa o conteúdo novo quando o status fica `ready`; até lá, responde com o anterior. Editar o conteúdo durante o processamento retorna `CONFLICT`.
- **Referência nos agentes:** excluir uma base não retira a referência do agente; o `validate` de `automations_read` avisa com `REF_NOT_FOUND`.

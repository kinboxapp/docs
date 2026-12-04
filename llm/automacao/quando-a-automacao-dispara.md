---
title: "Quando uma automação dispara, conflita ou não está disponível"
description: Quais origens disparam gatilhos de atribuição, grupo e tag, como resolver conflitos entre automação e bot, causas de mensagens duplicadas, condição de horário, pedidos sem suporte e uso com agente de IA.
keywords: [automação conflita com bot, automação dispara bot, executar bot, tag não dispara automação, atribuição não dispara automação, ao adicionar tag, ao atribuir membro, gatilho offline, gatilho ganho, horário fuso, follow-up duplicado]
publico: llm
tipo: referencia
fontes:
  - KIN-8002
  - kinboxapp/kinbox-api-v0#196
  - lacuna suporte-05-12
  - lacuna suporte-05-16
  - lacuna suporte-05-27
  - lacuna suporte-05-28
  - lacuna suporte-05-50
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/controllers/ConditionProcessorController.js
  - web:src/pages/settings/automations/EditAutomations.tsx
codigo:
  - web:src/pages/settings/automations/**
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/controllers/ConditionProcessorController.js
  - api-v0:server/modules/conditionProcessor.js
  - api-v0:server/modules/chat/botFlowV2.js
verificado_em: 2026-12-03
---

Referência complementar de [Gatilhos, condições e ações das automações](/docs/automacao/gatilhos-e-acoes) e [O bot não ativa, travou ou repete mensagens](/docs/bot/problemas-comuns).

## O que dispara cada gatilho de atribuição e tag

Os gatilhos **Ao atribuir membro**, **Ao mover grupo** e **Ao adicionar tag** dependem de quem fez a ação:

| Origem da ação | **Ao atribuir membro** | **Ao mover grupo** | **Ao adicionar tag** |
| --- | --- | --- | --- |
| Membro na tela (atribui/transfere, move grupo ou adiciona tag) | Dispara | Dispara | Dispara |
| Membro responde pela primeira vez em conversa sem responsável | Não dispara | — | — |
| Regra de atribuição automática (inclusive chamada pelo bloco **Atendimento** do bot) | Dispara (quando grava um membro) | — | — |
| Bloco do bot (**Atendimento** com **Membro** ou **Grupo** fixo; bloco **Adicionar tag**) | Não dispara | Não dispara | Não dispara |
| Outra automação (**Adicionar tag**) | — | — | Não dispara |
| Cenário | — | — | Não dispara |
| API pública (com token) | — | — | Dispara |
| Copiloto | — | — | Dispara |
| Integração com o HubSpot | Não dispara | — | Não dispara |

Usar uma tag apenas como **condição** (campo **Tags** em gatilhos como **Nova conversa ou sessão** ou gatilhos de tempo) funciona com tags aplicadas por qualquer origem — bot, automação, agente de IA, membro ou API. A restrição da tabela vale apenas para **disparar** o gatilho **Ao adicionar tag**.

## Automação e bot ao mesmo tempo

Vários gatilhos de automação podem rodar enquanto um bot está atendendo a conversa:

- **Nova conversa ou sessão:** roda quando a sessão nasce, em paralelo com o bot inicial do canal.
- **Mensagem recebida do cliente:** roda a cada mensagem do contato, mesmo com bot ativo (ignora mensagens de bot, de sistema e **Nota pro time**).
- **Gatilhos de tempo:** não verificam se há um bot ativo na conversa.
- **Ao atribuir membro:** dispara se uma regra de atribuição automática chamada pelo bloco **Atendimento** do bot gravar um membro responsável.

### O que acontece com a ação Executar bot

Quando uma automação executa a ação **Executar bot**, ela inicia o bot escolhido na conversa e substitui o bot que estava ativo — sem gerar mensagem de sistema no momento da substituição.

- Quando o bot anterior estava em pausa (**Esperar um tempo** ou **Esperar tempo** do **Menu**) e volta a rodar, a conversa registra: `"Execução do bot cancelada, outro bot já está em execução"`.
- Quando um bot percebe que outro já está ativo no lugar dele, registra: `"Bot [nome] não está mais ativo na conversa"`.

### Como achar qual automação agiu

Confira as mensagens de sistema na linha do tempo da conversa (fixas e não editáveis):

- Bot iniciado por automação: `"Automação {nome da automação} executou o bot {nome do bot}"` (quando um bot inicia sozinho, aparece `"Bot [nome] iniciado"`).
- Atribuição ou transferência feita por automação: `"Conversa transferida por Automação <nome> para <destino>"` (quando feita pelo bot, o operador aparece como `[Bot]`; quando feita por regra de atribuição, aparece `"Conversa transferida por [regra] para [destino]"`).
- Tag adicionada por automação: `"Automação atribuiu a tag [X] à conversa"`.

### Limites de execução

Cada evento fora dos gatilhos de tempo executa no máximo **10 ações** somadas, e cada automação roda no máximo **10 vezes** na mesma sessão. Ao ultrapassar o limite, a conversa mostra `"Limite de execução de automação atingido - {id}-{callId}"`.

### Como resolver o conflito

- Leve a regra para dentro do bot usando o bloco **Decisão** (grupos **Contexto**, **Contato**, **Conversa/Sessão**, **Negócio** e **Membro**).
- Se mantiver a automação, adicione condições (**Tags**, **Grupo**, **Atribuído**) para que ela não rode quando o bot já tratou a conversa.
- No bot, mova o bloco **Atendimento** para a última etapa do fluxo quando quiser evitar interferência de regras que dependam de responsável.

## Repetição e duplicidade de mensagens

- **Contagem nos gatilhos de tempo:** nos gatilhos de tempo (**Tempo sem nova mensagem**, **Tempo sem nenhuma resposta do membro na sessão nova**, **Tempo pendente**), o tempo conta a partir da última mensagem do contato ou de um membro. Mensagens do bot ou de agente de IA não reiniciam nem cancelam a contagem.
- **Bot e automação com tempos diferentes:** se houver uma automação de tempo e um follow-up montado no bot (**Esperar um tempo** + **Mensagem**) com intervalos diferentes, não há coordenação entre eles e as duas mensagens são enviadas. Alinhe os intervalos ou deixe apenas um deles ativo.
- **Follow-up no bot:** o editor do bot não possui recurso nativo de follow-up em cascata (esse recurso existe apenas no **Agente de IA**). Um follow-up no bot é montado manualmente com blocos **Esperar um tempo** (mínimo efetivo de 60 segundos) e **Mensagem**. O bot não monitora mudanças de etapa do funil sozinho: passos já agendados continuam rodando, a menos que o fluxo tenha uma **Decisão** (grupo **Negócio**) conferindo a etapa antes de cada mensagem.
- **Esperar tempo no Menu:** desligado por padrão (ao ligar, vem com **Duração** `10` e **Unidade** **Segundos**, máximo 7 dias). Se a saída de tempo voltar para o mesmo **Menu**, a pergunta é reenviada a cada ciclo até o contato responder (uma resposta do contato cancela a espera).
- **Considerar última mensagem do contato:** ligado no **Menu**, o bot não envia o texto do menu e usa a mensagem anterior do contato como resposta; se ela não casar com nenhuma opção, o contato recebe o aviso de resposta inválida.

## Condição Horário na automação

- A condição **Horário** (grupo **Contexto**, operadores **está dentro de** e **está fora de**) compara o momento atual com um horário comercial cadastrado. Não existe campo de fuso horário na condição nem no cadastro do horário: o fuso é único por workspace, definido em **Configurações** → **Ambiente** → **Geral** → **Fuso horário**.
- Em **Automações**, a condição **Horário** usa sempre o fuso horário do workspace, com ou sem condição de **Canal** ou **Tipo de canal**. O operador **está fora de** é o contrário exato de **está dentro de** (com o mesmo fuso e o mesmo dia da semana). Sem fuso horário válido configurado no workspace, vale o fuso de Brasília (`-3`).
- Ao mudar o fuso horário do workspace, automações com canal podem levar até 24 horas para passar a usar o novo fuso por causa do cache do canal.
- Outras opções que também usam o fuso do workspace: o bloco **Decisão** com **Horário** no bot, a **Mensagem quando fora do horário comercial** em **Configurações** → **Ambiente** → **Geral** e as ações **Agendar mensagem** e **Executar bot** agendada das automações.

## Pedidos que a automação não suporta

- **Gatilho de membro offline:** não existe. Na seção de membro, apenas **Ao membro ficar online** está disponível.
- **Gatilho de classificação ou de negócio "Ganho":** não existe. O gatilho **Negócio da conversa atualizado** dispara a cada atualização do negócio e aceita condições apenas dos grupos **Contato**, **Contexto** e **Conversa/Sessão**, sem filtrar por status Ganho ou etapa. Como contorno, crie uma etapa **Ganho** no funil ou use uma tag como gatilho (aplicada por membro ou pela API para disparar **Ao adicionar tag**).
- **Ação de remover tag:** não existe em automações — há apenas **Adicionar tag**. Para remover tags automaticamente, use o bloco **Adicionar tag** no bot, que possui **Remover tags**.

## Automação com agente de IA

- **Não há condição para diferenciar IA de humano:** a condição **Atribuído** indica apenas se há um membro humano responsável pela conversa.
- **Gatilhos de tempo disparam enquanto só a IA atende:** como mensagens do agente de IA não contam como resposta de membro e não reiniciam a contagem de tempo, **Tempo sem nenhuma resposta do membro na sessão nova** e **Tempo pendente** podem disparar numa conversa atendida apenas pela IA. Apenas a resposta de um membro cancela esses gatilhos.
- **Contorno com tag:** crie uma tag aplicada quando a conversa passa para atendimento humano e adicione a condição **Tags** **não contém** nos gatilhos de tempo. Como condição, a tag funciona independentemente de quem a aplicou (bot, automação, agente de IA, membro ou API).
- **Iniciar agente de IA por automação:** não existe gatilho "iniciar agente de IA". O agente atua conectado ao canal ([Ligar o agente aos canais e passar para um humano](/docs/agente-de-ia/conectar-canais)) ou dentro de um bot (bloco **Agente de IA**). Para iniciar esse bot na primeira mensagem, use **Nova conversa ou sessão** com a ação **Executar bot** (lembrando que **Executar bot** substitui o bot que já iniciou na conversa). Também é possível usar uma tag aplicada por membro ou pela API no gatilho **Ao adicionar tag** com a ação **Executar bot**.

Veja também [Gatilhos, condições e ações das automações](/docs/automacao/gatilhos-e-acoes) e [O bot não ativa, travou ou repete mensagens](/docs/bot/problemas-comuns).

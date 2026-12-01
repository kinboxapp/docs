---
title: "Métricas dos relatórios: como TME, TMA, sessões novas e resolvidas são contadas"
description: Regras exatas de cada métrica e relatório de atendimento da Kinbox, o que entra e o que fica fora, e por que números de relatórios diferentes não batem.
keywords: [tme, tma, tmp, primeira resposta, nota interna, bot, horário comercial, sessão transferida, responsável atual, sessões novas, resolvidas, leads, mensagens, atribuição, interação, presença, avaliação, ao vivo, mapa de calor, setores, análise do setor, cache, números não batem, tempo de resposta, sla, mensagem enviada pelo celular, mensagem do app]
publico: llm
tipo: referencia
fontes:
  - KIN-7600
  - kinboxapp/kinbox-web#755
  - KIN-7872
  - kinboxapp/kinbox-web#920
  - kinboxapp/kinbox-api-v2#560
  - api:src/modules/reports/session-summary/session-summary.consumer.ts
  - api:src/modules/reports/session-summary/session-summary.service.ts
  - api:src/modules/reports/session-summary/session-summary.helper.ts
  - api:src/modules/reports/session-summary/time-average.ts
  - api:src/modules/reports/presence-block/presence-block.service.ts
  - api:src/modules/live-floor/live-floor.scope.ts
  - api-v0:server/modules/chat/auxiliary/sendMessageToClient.js
  - api-v0:server/modules/chat/botFlowV2.js
  - web:src/pages/reports/useReports.tsx
  - lacuna suporte-08-30
  - lacuna suporte-08-31
  - lacuna suporte-08-29
codigo:
  - api:src/modules/reports/**
  - api:src/modules/live-floor/**
  - api:src/modules/live-sales/**
  - api-v0:server/modules/chat/auxiliary/sendMessageToClient.js
  - api-v0:server/modules/chat/ChatEventsNotificator.js
  - api-v0:server/controllers/AutomationEventsController.js
  - api-v0:server/modules/chat/botFlowV2.js
  - web:src/pages/reports/**
  - web:src/pages/live-view/**
verificado_em: 2026-11-26
---

Referência técnica complementar de [Como os relatórios contam sessões e tempos](/docs/relatorios/como-funcionam), [Relatório Visão geral (tempo real)](/docs/relatorios/visao-geral), [Atendimento e vendas ao vivo](/docs/relatorios/ao-vivo), [Relatório de produtividade](/docs/relatorios/produtividade), [Relatório de atribuição](/docs/relatorios/atribuicao), [Relatório de interação](/docs/relatorios/interacao), [Relatório de presença](/docs/relatorios/presenca) e [Relatório de avaliação](/docs/relatorios/avaliacao).

## Acesso, permissões e restrições

- **Menu:** **Relatórios** no menu lateral. Quando o membro define **Dashboard** como **Home**, o item **Relatórios** sobe para o topo do menu lateral.
- **Permissão base:** **Gerenciar relatórios** (seção **Relatórios** do papel). Sem ela, o item **Relatórios** e todos os relatórios somem do menu. O proprietário do workspace sempre tem acesso e não sofre restrições. Nos papéis prontos, **Administrador** e **Supervisor** vêm com **Gerenciar relatórios**; **Atendente** não.
- **Vendas ao vivo:** exige **Gerenciar relatórios** e **Gerenciar negociações**.
- **Restrições da seção Relatórios do papel** (lista completa em [Referência de permissões](/docs/administracao/referencia-de-permissoes)):
  - **Restringir relatórios ao membro:** limita os relatórios às sessões em que o membro é o responsável atual (na **Avaliação**, às avaliações registradas para ele; na **Presença**, só a presença dele) e limita os filtros ao próprio membro.
  - **Restringir relatórios aos grupos do membro:** limita os relatórios de sessões aos grupos do membro (na **Atribuição**, sessões que estão ou já estiveram nos grupos dele) e limita os filtros aos grupos dele e aos colegas desses grupos. Se o membro não pertence a nenhum grupo, o relatório não abre e aparece um aviso de que ele não pertence a nenhum grupo.
  - **Restringir relatórios ao membro** e **Restringir relatórios aos grupos do membro** se excluem mutuamente (marcar uma desmarca a outra; ambas podem ficar desmarcadas).
  - **Não pode exportar relatórios:** impede exportar a lista de sessões dos relatórios.
  - **Não pode criar ou excluir Dashboard:** impede criar, clonar, editar e excluir dashboards ([Criar dashboards](/docs/relatorios/dashboard)).
- **Canais restritos a grupos:** canais com visibilidade restrita a grupos não aparecem nos filtros de relatórios para membros fora desses grupos (exceto o proprietário e quem tem acesso **Global**).
- **Atendimento ao vivo:** o mapa e a fila mostram as conversas que o **Acesso as Conversas** do papel deixa ver, igual à [Caixa de entrada](/docs/conversas/caixa-de-entrada-do-kinbox) (veja [Workspace, membros e papéis](/docs/conceitos/workspace-membros-e-papeis)). Com a restrição **Esconder telefone**, o telefone dos contatos não é exibido. Os indicadores do dia no conjunto **Tempo médio** (**resolvidas hoje** e **TM 1ª resposta**) vêm da **Produtividade** de hoje e seguem as restrições de relatórios.

## Sessão e primeira resposta

- Os relatórios contam **sessões** (cada atendimento com protocolo próprio; veja [Conversas, sessões e status](/docs/conceitos/conversas-e-sessoes)), e não conversas nem contatos. Uma sessão reaberta dentro do **Tempo de tolerância ao resolver conversa** continua sendo a mesma sessão.
- **Primeira resposta:** marcada na primeira mensagem enviada por um membro na sessão.
  - **Contam:** mensagem comum de membro, **nota interna** enviada por um membro e ligação atendida por um membro.
  - **Não contam:** mensagens de bot e mensagens automáticas do sistema.
- **Sessão iniciada pela equipe:** sessão aberta por um membro pelo botão **Enviar mensagem** (veja [Iniciar uma conversa com um contato](/docs/conversas/iniciar-conversa)). Na lista de sessões aparece com **Sessão iniciada pelo contato** = "Não", e no filtro **Estado** como **Criado por chat ativo**. Fica fora de **TME** e **TMP** e entra como **Em atendimento** na **Visão geral**.
- **Mensagem enviada pelo celular:** no WhatsApp por QR Code ([O que funciona no WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/o-que-funciona)) e no WhatsApp oficial em coexistência ([WhatsApp oficial em coexistência](/docs/canais/whatsapp-api-oficial-coexistente)), a mensagem enviada direto pelo aparelho entra na conversa com o remetente **App**, sem membro associado. Ela não grava a primeira resposta (o **TME** só para quando um membro responde pela Kinbox ou a sessão é resolvida sem resposta de membro) e não conta como interação de um membro no [Relatório de interação](/docs/relatorios/interacao).

## TME, TMP e TMA

| Métrica | Começa | Termina | Quando é calculada |
| --- | --- | --- | --- |
| **TME** (Tempo médio de espera) | Criação da sessão | Primeira resposta de membro | Na primeira resposta |
| **TMP** (Tempo médio pós-atribuição) | Primeira atribuição a um membro | Primeira resposta de membro | Na primeira resposta, se já havia membro atribuído |
| **TMA** (Tempo médio de atendimento) | Primeira resposta de membro | Resolução da sessão | A cada resolução, se houve resposta de membro |

O que entra e o que fica fora das médias na [Produtividade](/docs/relatorios/produtividade):

- **Recorte inicial:** a **Produtividade** considera só as sessões **criadas ou resolvidas** dentro do período. Uma sessão criada antes do período, respondida dentro dele e ainda aberta (ou resolvida depois) fica fora do relatório inteiro, inclusive do **TME**. Exemplo: sessão criada no domingo, respondida na segunda e ainda aberta não aparece com o período só da segunda.
- **TME e TMP:** dentro desse recorte, média das sessões com o tempo calculado e maior que zero, cuja **primeira resposta** ocorreu no período e que **não** foram iniciadas pela equipe.
- **Transferência e TMP:** o **TMP** começa na **primeira** atribuição a um membro; transferir depois não reinicia a contagem.
- **TMA:** média das sessões **resolvidas** dentro do período que tiveram resposta de membro e TMA de **1 minuto ou mais** (sessões resolvidas em menos de 1 minuto ficam fora da média).
- **Tempo com o [bot](/docs/bot/visao-geral):** o bot não marca a primeira resposta, então o tempo dele até a primeira resposta entra no **TME**. Os tempos são medidos entre duas datas, sem descontar o bot à parte: o tempo antes da primeira atribuição fica fora do **TMP** e o tempo antes da primeira resposta fica fora do **TMA**; se o bot atuar dentro do intervalo de uma métrica, esse tempo entra nela.
- **Sessão sem resposta de membro:** sessões resolvidas sem nenhuma resposta de membro (por exemplo, atendidas apenas por bot ou agente de IA e resolvidas por automação) não têm TME, TMP nem TMA.
- **Sessão reaberta:** o **TMA** é recalculado na nova resolução, indo da primeira resposta até a última resolução (o intervalo em que ficou resolvida entra no cálculo).
- **Exibição:** na tela os tempos aparecem em horas e minutos (ex.: `3h 51m`), ou `-` sem dado.
- **Exportação da Produtividade** (**...** → **Exportar**): colunas do agrupamento (**Período**, **Atendente**, **Grupo**, **Tag** ou **Canal**), **TME**, **TMP** e **TMA** (em horas e minutos), **Sessões novas**, **Sessões respondidas** (só em **Por Dia**; a coluna sai sem valor), **Leads**, **Sessões resolvidas**, **Mensagens trocadas**, **Mensagens de bot**, **Mensagens de membro** e **Mensagens de contato**.
- **Lista de sessões × número do cartão:** a lista aberta pelo cartão **TMA** não mostra sessões reabertas, mas a média do **TMA** inclui as reabertas; por isso a lista pode não reproduzir o número. A coluna **Mensagens** da tabela só abre a lista no agrupamento **Por Membro**.

## Horário comercial

- Definido no workspace (na tela, **ambiente**) em **Configurações** → **Ambiente** → **Geral**, no campo **Horário comercial**, escolhendo um horário cadastrado em **Configurações** → **Ambiente** → **Horários**.
- Quando há um horário escolhido, **TME**, **TMP** e **TMA** contam apenas os minutos dentro desse horário. Sem horário escolhido, contam todos os minutos corridos.
- **Tempo zero fica fora das médias:** uma sessão em que a espera (ou o atendimento) aconteceu inteira fora do horário comercial fica com tempo zero e não entra na média daquele indicador. No **TMA**, também ficam fora as sessões com menos de 1 minuto.
- O cálculo é gravado na sessão no momento da primeira resposta (TME e TMP) e da resolução (TMA), usando o horário vigente naquele momento: alterar o horário comercial depois não recalcula sessões antigas.

## Sessões novas, leads, resolvidas e mensagens

- **Sessões novas:** sessões criadas no período selecionado.
- **Leads:** sessões criadas no período cujo contato foi criado junto com essa sessão (contato novo). Um contato que já existia no workspace e escreve pela primeira vez em outro canal não conta como lead.
- **Sessões resolvidas** (cartão) / **Resolvidas** (coluna): sessões resolvidas no período, mesmo se criadas antes.
- **Mensagens:** soma as mensagens comuns (de membros e de contatos) e as mensagens de bot registradas por dia no período, nas sessões do recorte do relatório (criadas ou resolvidas no período); notas internas não entram. Fora do agrupamento **Por Membro**, passar o mouse mostra a divisão entre membros, bots e contatos. Em **Por Membro**, soma as mensagens de membro das sessões em que ele é o responsável atual.

### Qual data cada coluna usa no agrupamento Por Dia

No agrupamento **Por Dia** da **Produtividade**, cada coluna usa uma data própria no fuso do workspace:

| Coluna | Data usada |
| --- | --- |
| **Sessões novas** e **Leads** | Dia de criação da sessão |
| **TME** e **TMP** | Dia da primeira resposta de membro (só sessões criadas ou resolvidas no período) |
| **TMA** e **Resolvidas** | Dia da resolução |
| **Mensagens** | Dia em que cada mensagem foi registrada |

Por isso, numa mesma data da tabela, colunas diferentes podem se referir a sessões diferentes.

## Por que os números de relatórios diferentes não batem

| Relatório | Unidade contada | Como atribui ao membro ou grupo |
| --- | --- | --- |
| [**Produtividade**](/docs/relatorios/produtividade) e [**Visão geral**](/docs/relatorios/visao-geral) | Sessões | Pelo **responsável atual** da sessão (ou responsável na resolução). Uma sessão transferida ([Atribuir e transferir](/docs/conversas/atribuir-e-transferir)) conta inteira para o último responsável. |
| [**Atribuição**](/docs/relatorios/atribuicao) | Registros de atribuição | Cada vez que a sessão recebe um membro ou grupo (primeira atribuição, atribuição automática, resposta em sessão sem responsável, chat ativo ou transferência). A mesma sessão pode somar várias vezes e o registro permanece depois da transferência. Uma mesma mudança pode somar `1` para o membro e `1` para o grupo. O período compara a data e a hora da atribuição (registros antigos sem hora usam só o dia). |
| [**Interação**](/docs/relatorios/interacao) | Sessões únicas por membro por dia | Toda sessão em que o membro enviou mensagem, nota interna ou fez uma ação registrada na conversa (como passar a seguir a conversa) naquele dia, mesmo sem ser o responsável. Com **Restringir relatórios ao membro**, considera só as sessões em que ele é o responsável atual. Responder a mesma sessão em dois dias soma `1` em cada dia; dois membros na mesma sessão somam `1` para cada um. |

## Período, cache e limites

- **Período padrão** (Produtividade, Atribuição, Interação, Presença e Avaliação): últimos 7 dias, sem hoje (de 7 dias atrás às `00:00` até ontem às `23:59`).
- **Seletor de período:** formato `DD/MM/YYYY HH:mm`, com atalhos **Hoje**, **Ontem**, **Últimos 7 dias**, **Últimos 30 dias**, **Esse mês** e **Mês passado**. Não aceita datas futuras nem datas anteriores a `03/06/2022`. Não há limite máximo de duração no seletor.
- **Cache:** relatórios de períodos que terminam antes de hoje ficam guardados em cache até a meia-noite — alterações feitas hoje em sessões de dias anteriores podem aparecer só no dia seguinte. Períodos que incluem hoje são calculados na hora.
- **Limite de consultas:** trocar filtros ou períodos em sequência muito rápida pode fazer a busca falhar; espere alguns segundos e tente novamente.
- **Linhas especiais nos agrupamentos:** **Sem atribuição** (sem membro), **Sem grupo** (sem grupo) e `Excluído #id` (membro excluído do ambiente). Sessões sem tag não ganham linha no agrupamento **Por Tag**.

## Visão geral

- Mostra apenas sessões abertas agora, de qualquer data, sem seletor de período. Não se atualiza sozinha; clique em **Atualizar** para recarregar.
- **Não atribuído:** sessões abertas sem membro responsável (ao passar o mouse, divide entre **Bot atendendo** e **Sem bot**).
- **Em espera:** sessões abertas sem primeira resposta de membro e não iniciadas pela equipe.
- **Em atendimento:** sessões abertas com primeira resposta de membro ou iniciadas pela equipe.
- **Em espera** + **Em atendimento** = total de sessões abertas.
- **Pendente:** o número inclui todas as sessões abertas de conversas pendentes, também as que estão em espera e as sem responsável.
- **Atribuído:** sessões abertas com membro responsável.
- **Bot:** sessões abertas com bot ativo.

## Atendimento ao vivo e Vendas ao vivo

- **Atendimento atual:** ao abrir a tela, o **Atendimento ao vivo** considera apenas o atendimento atual em aberto de cada conversa, e conversas já encerradas não aparecem no mapa (por exemplo, como **Vez do cliente**).
- **Estados no Atendimento ao vivo:**
  - Com bot: bot ou agente de IA atendendo (área dos robôs).
  - Na fila: sem membro responsável (fila na recepção do grupo, ou **Sem departamento** quando sem grupo).
  - Aguardando: com membro responsável, sem primeira resposta de membro ou com a conversa pendente (o contato escreveu e ainda não teve resposta, ou alguém usou **Marcar como pendente**); a cor segue o tempo de espera, contado desde que ficou pendente ou, na falta, desde a última mensagem.
  - Vez do contato (na tela, **Vez do cliente**): membro já respondeu e a conversa não está pendente (cor apagada).
- **Tempo de espera e atraso:** a conversa que espera resposta passa a "aguardando há mais de" ao atingir o primeiro limite e a "atrasado" ao atingir o segundo. Os dois tempos vêm da **Indicação dinâmica de conversa pendente** (**Configurações** → **Ambiente** → **Geral**) quando ela está ligada (com o atraso sempre pelo menos 1 minuto acima do alerta); desligada, são **10 minutos** e **20 minutos**. No ao vivo real o relógio corre de forma contínua (não pausa fora do horário comercial). Esses mesmos limites alimentam o mapa de calor, a lista **Setores** e o veredito de cada setor.
- **Membros:** online com fone (Kinbox aberta e **Disponível**), em pausa (Kinbox aberta e fora de **Disponível**), mesa sem ninguém/offline (sem a Kinbox aberta).
- **Indicadores no topo:**
  - **Fila** (padrão): `na fila` (sessões sem membro responsável; seta de variação na última hora), `aguardando` (sessões esperando resposta de um membro: sem primeira resposta ou pendentes; dica `"Clientes esperando resposta do operador"`) com `· N atrasado(s)` (conta apenas as atrasadas entre as que aguardam resposta, **sem incluir a fila**, por isso nunca passa do número de `aguardando`), `N/M online · N em pausa`.
  - **Tempo médio:** `resolvidas hoje`, `TM 1ª resposta` (TME de hoje; `—` sem dado), `pior espera` (maior espera agora, contando também as sessões da fila) com `· N acima do limite` (inclui também as sessões atrasadas da fila — base diferente de `aguardando · N atrasado(s)`). Esses números do dia seguem as restrições de relatório do papel; o mapa e a fila seguem o **Acesso as Conversas**.
  - Quando o copiloto analisa sentimento, pode mostrar também `irritados`/`impacientes`.
- **Configurações** (ícone no topo; ficam salvas no navegador):
  - **Estilo visual**: **Do tema** (padrão; "Escritório no tema claro, Grafite no escuro"), **Claro**, **Escuro**, **Grafite**, **Escritório**, **Maquete** (a **Maquete** só existe no **Atendimento ao vivo**; no **Vendas ao vivo** ela vira **Claro**).
  - **Cidade em volta**: **Mostrar** ou **Ocultar**; a escolha vale só para o estilo visual atual ("só neste estilo").
  - Só no **Atendimento ao vivo**: **Departamentos** (**Todos os departamentos** ou grupos escolhidos; **Mostrar todos** volta a mostrar todos — limita também os setores do mapa de calor), **Cor dos clientes** (**Tempo de espera** ou **Canal**; com **Canal**, "atraso vira um losango acima da cabeça"), **Quem vira bonequinho** (**Todas as conversas** ou **Só quem espera**), **Indicadores** (**Fila** ou **Tempo médio**), **Operadores offline** (**Mostrar** ou **Ocultar**).
  - **Nome dos operadores** no **Atendimento ao vivo** (padrão **Ao passar o mouse**) ou **Nome dos vendedores** no **Vendas ao vivo** (padrão **Sempre**), com as opções **Ao passar o mouse** ou **Sempre**.
  - Nos dois: **Estilo visual**, **Cidade em volta** e **Grade no piso** (**Ligada**, padrão, ou **Desligada**).
  - Topo: busca **Buscar cliente, operador, robô...** (atalho `/`; só no **Atendimento ao vivo** e fora do modo TV), botão **TV** (dica **Modo TV**) e, no modo TV, **Sair** (dica **Sair do modo TV**; ou a tecla `Esc`). No modo TV, o botão de **Configurações** some.
  - **Legenda**: botão no canto inferior esquerdo (inclui a seção **De longe**, com `"Mapa de calor: quanto mais quente, mais clientes esperando; vermelho é atraso"` e `"Setor hachurado: ninguém online para atender"`); a legenda curta do mapa de calor (`Espera`, `atraso`, `operador`) fica ao lado no mesmo canto, e ambas somem no modo TV.
- **Mapa de calor por setor (somente Atendimento ao vivo):** não existe no **Vendas ao vivo** e não exige permissão além de **Gerenciar relatórios**.
  - **Entradas e modo TV:**
    - Seletor **Escritório** | **Mapa de calor** no rodapé (some no modo TV): **Mapa de calor** liga o mapa em qualquer zoom; **Escritório** volta à cena na hora (indo à visão geral se a câmera estava longe) até a câmera mudar de faixa de zoom.
    - Afastar a câmera (rolagem do mouse ou botão **Afastar**; controles de câmera: **Aproximar**, **Afastar**, **Girar** e **Visão geral**): abaixo de 9 pixels por metro alterna automaticamente para o mapa de calor.
    - **15 segundos sem interação** (mouse, clique, rolagem ou teclado): ativa o mapa de calor e leva a câmera à visão geral; não dispara se o mapa já está aberto, se há algo selecionado, se **Configurações** está aberto ou no modo TV.
    - **Modo TV:** abre no mapa de calor e fica nele por até 12 segundos após a chegada dos dados; depois inicia um passeio automático pelas paradas (fila, cliente, mapa de calor — entra só se há alguém na fila ou aguardando resposta —, atrasado, sem atendimento e visão geral). Clique, rolagem ou tecla pausam o passeio e saem do mapa. No modo TV, somem o seletor, a lista **Setores**, a legenda do mapa e o painel do setor.
    - Com o mapa de calor ativo, as veias de humor e o feed de irritados ficam escondidos; os indicadores do topo, a **Legenda** e a busca continuam.
  - **Setor e cálculo do calor:** cada setor é um departamento (grupo) do workspace, composto pelas mesas dos operadores que têm o departamento como principal e pelo guichê (fila sem grupo cai em **Sem departamento**). Esquentam apenas conversas esperando a equipe: na fila (calor no guichê) e sem resposta ou vez do operador (calor ao redor da mesa de quem deve responder); **Vez do cliente** e conversas com bot não esquentam. Pesos por cliente: dentro do prazo `0,3`; em alerta `0,9`; atrasado `3,8` (mesa de operador offline com cliente esperando e guichê sem ninguém online nem em pausa multiplicam o peso por `1,5`). Escala: azul claro, amarelo, laranja, vermelho e vinho. Setor com gente esperando e ninguém online nem em pausa fica hachurado. Miniaturas: cliente branco (em dia), amarelo (alerta) ou vermelho (atrasado); operador online azul, em pausa laranja (offline não aparece).
  - **Lista Setores (canto superior esquerdo):** exibe o resumo `"N crítico(s) · N em atenção"` ou `"Tudo no prazo"`, barra de proporção, linhas com ícone, nome, clientes esperando, barra de calor e frase do momento, e rodapé `"barra = clientes esperando"` / `"atrasados"`. Ordem (também usada pelas setas `←` e `→`): **Crítico**, **Atenção**, **Em dia**; no empate, mais atrasados e depois mais clientes esperando. Passar o mouse sobre a lista pausa a reordenação; com o painel aberto, a ordem das setas fica fixa na abertura e gira em ciclo.
  - **Frases da linha do setor** (vale a primeira aplicável): (1) o achado crítico ou de atenção mais grave; (2) `"Ninguém esperando"`; (3) `"Respondendo em N min"` (quando a média de 1ª resposta do setor é maior que 0 e de até 5 min, mínimo 1); (4) `"Dentro do prazo"`. Regras dos achados:
    - **Crítico:** alguém esperando e ninguém online (`"Ninguém atendendo N cliente(s)"` ou, com alguém em pausa, `"Equipe em pausa com N esperando"`); 3 ou mais atrasados (`"N clientes atrasados"`); alguém offline com cliente esperando atrasado (`"{Nome} offline com N cliente(s)"` ou `"N offline com M cliente(s)"`).
    - **Atenção:** 1 ou 2 atrasados (`"1 cliente atrasado"` / `"2 clientes atrasados"`); pelo menos 1 online com 4 ou mais clientes por atendente (`"X clientes por atendente"`); 3 ou mais na fila do guichê com alguém online (`"N parados no guichê"`); 2 ou mais online e uma pessoa online com 3 ou mais e pelo menos metade das conversas esperando resposta do setor (`"{Nome} com X de Y"`); alguém offline com cliente esperando sem atraso (`"{Nome} offline com N cliente(s)"` ou `"N offline com M cliente(s)"`).
    - **Tendência** (informativo; não define cor nem frase da lista): 1ª resposta de uma pessoa de pelo menos 5 min e pelo menos 2× a média do setor (`"{Nome} leva X na 1ª resposta"`).
  - **Análise do setor (painel à direita):** abre ao clicar num setor no mapa ou na lista e destaca o setor. Vereditos: **Crítico**, **Atenção**, **Tendência** (quando o único achado é informativo) e **Em dia**. Mostra **esperando** (fila + aguardando resposta), **atrasados** (atrasados aguardando resposta + atrasados na fila — soma também a fila, diferente do indicador `aguardando · N atrasado(s)` do topo), **pior espera**, a régua **Clientes por atendente** (`0` a `8+`, marcas `0`, `2,5`, `4`, `8+`; mostra o número, `"ninguém atendendo"` sem ninguém online nem em pausa, ou `"sem ninguém"` sem ninguém online mas com alguém em pausa), **Espera nos últimos minutos** (uma leitura a cada 2 segundos, guardando os últimos **3 minutos** enquanto a tela está aberta, sem histórico salvo ao recarregar; no início mostra `"Coletando os primeiros pontos…"`) e **Por pessoa** (5 pessoas no painel normal, 14 no ampliado e `"e mais N"` para o resto; ordena offline com cliente esperando primeiro, depois mais atrasados e mais esperando; não lista a fila, por isso a soma de atrasados por pessoa pode ficar abaixo de **atrasados** do setor; ponto laranja indica `"Citado no diagnóstico"`; clicar numa pessoa sai do mapa e leva a câmera até ela). Controles: **Setor anterior (←)** / **Próximo setor (→)** (atalhos `←` e `→`), **Ver o setor de perto**, **Fechar (Esc)** (`Esc`) e **Ampliar** / **Reduzir** (vale para todos os setores até reduzir). Só no **Ampliar** aparecem **Há quanto tempo esperam** (6 faixas pelos limites do workspace; com 10 e 20 min: `0–5`, `5–10`, `10–15`, `15–20`, `20–30`, `30+`) e **Canais e números do dia** (**Na fila**, **Pior espera**, **1ª resposta**, **Resolvidas hoje**).
- **Limite de sessões:** carrega até as **20.000** sessões abertas mais recentes do workspace; acima disso, as mais antigas ficam fora.
- **Mensagens de erro exatas:**
  - Sem permissão em **Vendas ao vivo:** "Seu perfil não tem acesso aos negócios" / `A Vendas ao vivo mostra os negócios do CRM. Peça a um administrador a permissão "Gerenciar negociações" no seu perfil.` (botão **Abrir Atendimento ao vivo**).
  - Sem WebGL: "Este navegador não consegue mostrar o Ao vivo" / "A tela usa gráficos 3D (WebGL), que estão desligados ou não existem neste aparelho. Tente outro navegador, como o Chrome, ou ative a aceleração de hardware."
  - Erro ao montar: "Não foi possível abrir o Ao vivo" / "Algo deu errado ao montar a tela. Tente de novo; se continuar, avise o suporte." (botões **Tentar de novo** e **Voltar para os relatórios**).
- **Vendas ao vivo:** mostra negociações abertas de um funil por vez, mais as ganhas e perdidas hoje, respeitando o acesso a negociações do papel (o proprietário vê todas). Funis do tipo **Operacional** não entram.
  - Indicadores: ganho no mês (sem meta de vendas cadastrada para o mês, `ganho em` + mês; com meta, uma barra com `N% da meta`), `em aberto` (soma das negociações abertas do funil) e `parados · N críticos` (paradas na mesma etapa a partir de **7 dias**; críticas a partir de **14 dias**).
  - Carrega até **3.000** negociações abertas por funil, começando pelas que estão há mais tempo na mesma etapa.
  - Escolha do funil: botão com o nome do funil, no topo.
  - Símbolos da **Legenda:** caixa = negociação (maior = maior valor), fita dourada = negociação de **R$ 20.000** ou mais, esteira = etapas, pódio = venda ganha, caçamba = perdida, tubo na mesa = progresso da meta do mês do vendedor, coroa = primeiro do ranking do mês.

## Presença

- A Kinbox registra a cada **5 minutos** quais membros estão conectados; cada registro conta 5 minutos online, e quem está desconectado no momento da verificação conta como offline naquele intervalo.
- Mede conexão ativa, não o status **Disponível** nem se o membro está atendendo.
- Histórico retido por **90 dias**; períodos anteriores aparecem vazios.
- **Grade de horários:** clicar na célula de um membro num dia abre a grade daquele membro naquele dia; **Ver presenças** abre a grade de todos os membros do filtro no período. A grade lê no máximo **500** blocos de presença (um a cada 5 minutos em que havia alguém conectado, com todos os membros conectados naquele momento), o que equivale a cerca de 41h40 com alguém conectado: em períodos maiores que isso, fica incompleta. Cada faixa fica **Online** se houve registro de conexão em pelo menos um intervalo de 5 minutos dentro dela. **Tolerância** define o tamanho da faixa: **5 minutos**, **15 minutos**, **30 minutos** (padrão) ou **1 hora** (salva no navegador). Mensagem de falha ao exportar a grade: "Ocorreu um erro ao exportar os dados".
- **Tabela por dia × grade:** a tabela soma o tempo pelo dia em horário UTC (3 horas à frente de Brasília), então o tempo online das 21h à meia-noite de Brasília aparece no dia seguinte da tabela. A grade de horários mostra os horários no fuso do navegador.

## Avaliação

- Enviada pela ação **Avaliar atendimento** de uma automação (**Configurações** → **Automação** → **Automações**, permissão **Automações**) usando o bot de avaliação do workspace. A janela **Configurar** do relatório muda só a pergunta, as opções e o agradecimento.
- **Quando não é enviada:** sessão reaberta, sessão já avaliada, workspace sem bot de avaliação, ou sessão em que o contato não enviou nenhuma mensagem.
- **Cálculo da nota:** a resposta do contato vale se for igual à **Nota** ou ao **Texto** de uma opção (sem diferenciar maiúsculas) ou, se não for igual, pelo menos **75%** parecida com o **Texto** de uma opção. Grava a **Nota** (`0` a `5`) da opção escolhida. Outra resposta encerra a pesquisa sem nota. Vale apenas uma avaliação por sessão.
- **Membro creditado:** responsável pela sessão no momento da resposta; se não houver responsável, o último membro que foi responsável; se a sessão nunca teve membro, a avaliação não é gravada.
- **Agrupamento e período:** entram sessões **resolvidas no período** que têm avaliação (**Por Dia** usa a data da resolução). **Por Membro** usa o membro gravado na avaliação; **Por Grupo**, **Por Tag** e **Por Canal** usam os da sessão. A exportação inclui o agrupamento, **Nota média** e **Avaliadores**.
- **Nota de avaliação pública:** opção em **Configurações** → **Ambiente** → **Geral** ("Mostrar a nota de avaliação de cada membro para os demais nas salas").

## Lista de sessões e opções do filtro Estado

- **Colunas disponíveis em Ver sessões:** **TME** (Criado em → Primeira resposta), **TMP** (Atribuído em → Primeira resposta), **TMA** (o número mede primeira resposta → resolução), **Status** (**Resolvida**, **Não atribuído**, **Em atendimento**, **Esperando atendimento**), **Protocolo**, **Mensagens trocadas**, **Mensagens de bot**, **Mensagens de membro**, **Mensagens de contato**, **Resolvido em**, **Primeira mensagem do membro**, **Reaberto**, **Contato novo**, **Conversa nova**, **Sessão iniciada pelo contato**, **Avaliação**, **Trilha de atribuídos**, **Trilha de grupos**, **Trilha de bots**, **Trilha de autoatribuição**.
- **Critérios em Filtrar:** **Estado**, **Atribuído**, **Grupo**, **Tag**, **Canal**, **Tipo de canal**, **Campanha**, **Bot**, **Atribuição automática**, **Automação**, **Quantidade de atribuições**, **Data de criação da sessão**, **Data de criação da conversa**, além de filtros de contato e campos personalizados (de contato e de sessão).
- **Opções do filtro Estado:** **Aberto**, **Resolvido**, **Não lido**, **Atribuído**, **Não atribuído**, **Em espera**, **Em atendimento**, **Pendente**, **Bot atendendo**, **Sem tags**, **Nunca respondido pelo membro**, **Nunca respondido pelo contato**, **Bloqueado**, **Contato novo**, **Conversa nova**, **Importado**, **Tem agendamento**, **Criado por chat ativo**, **Criado por Google Ads**, **Criado por Meta Ads**, **Tem negócio**.

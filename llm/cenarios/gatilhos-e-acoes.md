---
title: "Cenários: limites de loop e split, busca de negócios, logs de 60 dias e operações"
description: Detalhes dos cenários para consulta — limites do Loop, do Split e da busca de negócios, respostas do webhook de entrada, variáveis, mensagens de erro das execuções, operações e retenção de 60 dias.
keywords: [limite de iterações, limite de loop excedido, split, buscar negócio 500, variáveis do cenário, json requisição http, erro no cenário, operações consumidas, histórico 60 dias, webhook resposta 404, conversa resolvida, criar tarefa]
publico: llm
tipo: referencia
fontes:
  - KIN-8348
  - kinboxapp/kinbox-api-v2#885
  - KIN-4418
  - kinboxapp/kinbox-api-v2#711
  - KIN-7904
  - kinboxapp/kinbox-api-v2#567
  - kinboxapp/kinbox-web#923
  - kinboxapp/kinbox-api-v0#143
  - lacuna suporte-05-20
  - lacuna suporte-05-44
  - api:src/modules/workflows/workflow.consumer.ts
  - api:src/modules/workflows/workflow.helper.ts
  - api:src/modules/workflows/entities/utils.workflow.ts
  - api:src/modules/workflows/entities/deal/deal.workflow.ts
  - api:src/modules/workflows/entities/task.workflow.ts
  - api:src/modules/workflows/executions/workflow-log.schema.ts
  - api:src/modules/webhooks/webhooks.service.ts
  - web:src/pages/settings/workflows/workflow.defs.tsx
  - KIN-8397
  - kinboxapp/kinbox-api-v2#944
codigo:
  - web:src/pages/settings/workflows/**
  - web:src/components-old/forms/InputVariable/**
  - api:src/modules/workflows/**
  - api:src/modules/webhooks/**
  - api:src/modules/campaigns/**
  - api:src/shared/utils/json-path.ts
  - api-v0:server/services/WorkflowService.js
  - api-v0:server/controllers/CallController.js
  - api-v0:server/modules/EventsEmiter.js
verificado_em: 2026-12-31
---

Complemento técnico de [Gatilhos e ações dos cenários](/docs/cenarios/gatilhos-e-acoes). Ver, criar e editar cenários exige a permissão **Cenários** (ou ser o proprietário).

## Ligado, publicado e execuções em andamento

- Um cenário só roda **ligado e publicado**.
- No editor, **Publicar** grava nome, gatilho, passos e o interruptor do topo. Mexer no interruptor do editor só passa a valer depois de clicar em **Publicar**. O selo **Live** ou **Inativo** ao lado do interruptor aparece apenas quando o cenário tem pelo menos um gatilho e reflete sempre o estado já gravado.
- Na lista **Cenários**, o interruptor da linha só aparece quando o cenário tem pelo menos um gatilho e grava na hora, sem precisar publicar.
- Alterações no editor só entram em vigor após clicar em **Publicar**. Sair com mudanças pendentes mostra: `"Você tem mudanças não salvas, tem certeza que deseja fechar?"`. O histórico de desfazer e refazer no editor guarda até **30** passos.
- No celular, o editor não exibe **Publicar** nem **Analítico**.
- Desligar um cenário impede novas execuções e remove gatilhos e agendamentos ativos, mas **não interrompe** execuções que já começaram (inclusive as que estão em **Esperar um tempo**). Execuções em andamento passam a usar os passos da nova versão assim que você publica.

## Operações

- Uma execução concluída registra **1 operação por passo executado**.
- Se um passo falhar, a execução registra os passos que rodaram (incluindo o que falhou) **mais 1**.
- Passos dentro de um **Loop sobre itens da lista** contam novamente a cada item processado.
- O consumo aparece na coluna e no total **Operações** no **Analítico** e na variável **Operações consumidas**.
- Operações servem para acompanhar o tamanho das execuções e **não descontam saldo da carteira**. A única funcionalidade do editor que usa saldo da carteira é o botão **Corrigir e formatar com IA** no corpo da **Requisição HTTP** (sem saldo suficiente, aparece `"Você não tem créditos suficientes para usar essa funcionalidade."`).

## Histórico e Analítico

- O histórico de execuções fica guardado por **60 dias**. O filtro **Período** do **Analítico** mostra no máximo os **Últimos 30 dias** (**Hoje**, **Últimos 7 dias**, **Últimos 15 dias**, **Últimos 30 dias**).
- Os totais de dias anteriores são fechados uma vez por dia; os números de **Hoje** são contabilizados na hora.
- Quando não há execuções no filtro, o painel mostra: `"Parece que você ainda não adicionou nenhum registro..."`.
- Uma execução nos status **Executando** ou **Pendente** parada há mais de **1 hora** sem avançar (sem estar em espera) pode ser marcada como **Falhou** na verificação diária, com a mensagem `"Execução travou por mais de uma hora."`.
- Os dados do gatilho e dos passos de uma execução ficam guardados por até **31 dias** a partir do início. Um passo que roda depois disso (por exemplo, após um **Esperar um tempo** longo) não encontra mais esses dados: referências e variáveis do gatilho e de passos anteriores chegam vazias, e o passo pode falhar.
- **Exportar** (**CSV** ou **XLSX**) gera o arquivo `relatorio_execucoes_<id do cenário>` com as execuções do período e status filtrados. Colunas exportadas: **ID**, **Status**, **Data de início**, **Data de término**, **Duração** (em ms), **Operações consumidas**, **Ações executadas** (números dos passos, ex.: `1 > 2 > 3`), **Tipo de gatilho**, **Dados recebidos** e **Erro**. Se a exportação falhar, aparece `"Ocorreu um erro ao exportar os dados"`.

## Webhook recebido

- Recebe requisições apenas com método **POST** e corpo em **JSON** (`Content-Type: application/json`), sem token nem cabeçalho de autenticação. Parâmetros de URL chegam em **Query**.
- Tamanho máximo do corpo: **20 MB**.
- Abrir a janela **Webhook de Recebimento** (botão **Determinar estrutura**) ativa a captura da estrutura por **10 minutos**, contados a partir da abertura; fechar a janela não encerra a captura, e abrir de novo reinicia a contagem.
- Com o cenário ligado e publicado, uma amostra enviada para capturar a estrutura também inicia uma execução real do cenário.

| Situação | Resposta do endereço |
| --- | --- |
| Cenário ligado e publicado | `{"success": true}` na hora; o cenário roda em seguida por conta própria (a resposta não contém o resultado dos passos). |
| Cenário que não está ligado e publicado (desligado, não publicado, excluído ou com o gatilho trocado), com a captura da estrutura ativa | Amostra reconhecida, sem iniciar execução: `success: false` com a mensagem `"Estrutura determinada mas cenário não foi publicado ainda."` |
| Sem cenário ligado e publicado para esse endereço e sem captura ativa, ou endereço incorreto | Endereço não encontrado: erro **404** (`"Inbound Webhook not found"`). |

- Variáveis do grupo **Webhook**:
  - **Url**: URL do webhook de recebimento.
  - **Query**: parâmetros de query da URL do webhook.
  - **Body**: payload recebido no corpo do webhook.
  - **Origem**: domínio de origem vindo do cabeçalho `Origin` (geralmente preenchido por navegadores e vazio em chamadas servidor-a-servidor).

## Agendamento cíclico

- **Periodicidade**: **Diária** (padrão ao adicionar: 09:00), **Semanal** (**Dia da semana**: Domingo a Sábado), **Mensal** (**Dia do mês**: 1 a 31) e **Cron customizado**.
- **Horário de execução**: hora (`00`–`23`) e minuto (`00`–`59`).
- **Cron customizado**: campo **Expressão cron** com 5 campos (`minuto hora dia-mês mês dia-semana`), intervalo mínimo de 1 minuto (exemplo: `*/15 * * * *`). Mensagens de validação: `"Informe uma expressão cron."` e `"Expressão deve ter 5 campos: minuto hora dia-mês mês dia-semana."`.
- O horário segue o [**Fuso horário**](/docs/configuracoes-no-workspace/configuracoes-gerais#preferências) do workspace, no cartão **Preferências** de **Configurações** → **Ambiente** → **Geral** (padrão `America/Sao_Paulo` quando não definido).
- Na periodicidade **Mensal**, escolher dia 29, 30 ou 31 faz o cenário rodar apenas nos meses que possuem esse dia.
- O agendamento só existe enquanto o cenário está ligado e publicado; desligar remove o próximo disparo.
- Variáveis do grupo **Agendamento cíclico**: **Data do disparo**, **Periodicidade**, **Hora configurada**, **Minuto configurado**, **Dia da semana**, **Dia do mês**, **Expressão cron**.

## Mensagem de campanha enviada, Nova Sessão e Conversa resolvida

- **Mensagem de campanha enviada**: dispara uma execução por destinatário para cada mensagem de campanha enviada pelo canal escolhido (canal obrigatório). Variáveis do grupo **Campanha**: **Telefone do lead**, **ID** (da campanha), **Texto** (da mensagem).
- **Nova Sessão**: dispara a cada sessão nova nos canais escolhidos (se **Canais** ficar vazio, vale para **Todos os canais**). Usa o mesmo evento de nova conversa ou sessão das **Automações** e entrega a referência **Conversa #trigger**.
- **Conversa resolvida**: dispara quando uma conversa é resolvida nos canais escolhidos (vazio = **Todos os canais**), inclusive quando resolvida sem atendente (como por bot ou automação), e entrega a referência **Conversa #trigger**. Não dispara quando uma conversa reaberta é resolvida novamente, nem quando o cenário está desligado. Proteção contra repetição em duas camadas: (1) uma conversa resolvida por um cenário que possui o gatilho **Conversa resolvida** não dispara nenhum cenário com esse gatilho novamente; (2) o mesmo cenário não dispara duas vezes para a mesma sessão dentro de **10 minutos** (uma sessão nova da mesma conversa dispara normalmente).

## Saídas não ligadas

Quando uma saída extra não tem caminho ligado a outro passo, o resultado depende da ação:

| Passo e situação | Resultado da execução |
| --- | --- |
| **Buscar conversa** sem resultado | **Falhou** com `"Conversa não encontrada."` |
| **Criar conversa** com erro | **Falhou** com `"Erro ao criar conversa."` |
| **Buscar contato** sem resultado | **Concluído** (**Executado**), encerrando ali |
| **Buscar negócio** sem resultado (ou lista vazia em **Todos por funil**) | **Concluído** (**Executado**), encerrando ali |
| **Buscar produto** sem resultado | **Concluído** (**Executado**), encerrando ali |
| **Decisão** = **Não** | **Concluído** (**Executado**), encerrando ali |
| **Atribuir para membro** sem membro elegível (tipos **Membro**, **Cíclico** e **Último membro que atendeu a conversa**; **Cíclico com fila** não tem essa saída) | **Concluído** (**Executado**), encerrando ali |

## Limite de repetição fora do Loop

Fora de um **Loop sobre itens da lista**, o mesmo passo pode rodar no máximo **6 vezes** na mesma execução (por exemplo, quando um caminho volta para um passo anterior). Na 7ª repetição, a execução falha com `"Limite de loop excedido."`. Dentro de um **Loop**, esse limite conta por item.

## Ações: regras e mensagens

### Conversa

- **Buscar conversa**: apenas canais de WhatsApp. Busca pelo **ID** ou pelo par contato + canal. Erros: `"Necessário informar id da conversa ou id do contato para buscar conversa."`, `"Canal não informado para criação de conversa."`, `"Conversa não encontrada."`.
- **Criar conversa**: apenas canais de WhatsApp. Registra a mensagem de sistema `"Conversa criada via Cenário"`. Telefone do contato com tamanho inválido causa falha e segue pela saída **Em caso de falha** (se ligada) ou falha a execução com `"Erro ao criar conversa."`. Sem contato: `"Contato #<n> não encontrado."`.
- **Resolver conversa**: resolve a conversa com origem `"Cenário"`.
- **Executar bot**: roda o bot mesmo que ele esteja desligado; com **Reabrir conversa** marcada, reabre conversas encerradas. Sem bot: `"Bot não informado."`.
- **Enviar mensagem**: apenas canais de WhatsApp (o campo **Canal** fica travado quando a conversa escolhida já define um único canal). No WhatsApp oficial exige **Template oficial** (**Modelo de mensagem** aprovado); no WhatsApp por QR Code usa **Texto livre**. A mensagem sai como mensagem de bot. Se o envio falhar, a execução falha com a mensagem do erro ou `"Erro ao enviar mensagem."`. Outros erros: `"Template não informado para envio de mensagem."`, `"Mensagem não informada para envio."`, `"Canal não informado para envio de mensagem."`.
- **Atribuir para membro**:
  - Campos: **Conversa**, **Tipo** (**Cíclico**, **Cíclico com fila**, **Membro** ou **Último membro que atendeu a conversa**) e **Condições de elegibilidade**. No tipo **Membro**, escolha o membro no campo **Membro**.
  - Em **Cíclico** e **Cíclico com fila**, o painel **Membros participantes** tem **Selecionar por** (**Membro** ou **Grupo**): com **Membro**, monte a lista de **Membros participantes**; com **Grupo**, a lista de **Grupos participantes**. Cada item da lista tem **Capacidade** (máximo de outras conversas abertas para o membro receber a conversa; `0` ou vazio = ilimitado).
  - **Cíclico**: distribui em rodízio entre os membros participantes (ou os membros dos grupos participantes) que caibam na **Capacidade**.
  - **Cíclico com fila**: põe a conversa numa fila até alguém ter vaga, verificando a cada **30 segundos**; o cenário segue para o próximo passo logo depois de colocar a conversa na fila (não aguarda a atribuição). Esse tipo não tem a saída **Nenhum membro elegível**.
  - **Último membro que atendeu a conversa**: busca o último membro das sessões anteriores dessa conversa.
  - **Condições de elegibilidade** (**Membro deve estar disponível**, **Membro deve estar online**) aplicam-se a **Membro**, **Cíclico**, **Cíclico com fila** e **Último membro que atendeu a conversa**.

### Contato

- **Buscar contato**: normaliza o número de celular antes de consultar. Quando mais de um campo (**ID**, **Celular**, **E-mail**) é preenchido, o contato precisa corresponder a **todos os preenchidos**. Quando há contatos duplicados com o mesmo número, devolve apenas o primeiro encontrado (sem ordem definida). Nenhum campo informado: `"Necessário informar id, número de telefone ou email para buscar contato."`.
- **Criar contato**: se já existir um contato com o mesmo telefone (com ou sem DDI `55`, com ou sem 9º dígito), reaproveita esse contato em vez de criar outro (não deduplica por e-mail); telefones enviados com `+` na frente podem não ser reconhecidos como o mesmo número (envie só dígitos). Campos vazios são ignorados.
- **Atualizar contato**: cada campo adicionado em **Campos** começa vazio, e um campo deixado em branco ou mapeado para variável que resolve vazia grava vazio e **apaga** o valor atual de **Nome**, **E-mail**, **Celular**, **Notas** e campos personalizados (diferente de **Criar contato**, que descarta campos vazios). Sem contato referenciado, falha com `"Referência de contato não setada."` ou `"Necessário informar id do contato para atualizar."`.

### Negócio

As ações de negócio agem sobre as negociações dos funis (veja [Funis e negociações: visão geral](/docs/crm/visao-geral)).

- **Buscar negócio**:
  - **Um negócio**: exige ID, contato ou conversa (`"Necessário informar id ou contato ou conversa para buscar negócio."`).
  - **Todos por funil**: exige **Funil** (`"Necessário informar funil para buscar negócios."`). Retorna até **500** negociações do funil, ordenadas das mais novas para as mais antigas. Campos do resultado: `data` (lista para o **Loop**), `totalCount`, `count` e `truncated`. Lista vazia segue pela saída **Não encontrado**.
- **Criar negócio**:
  - Campos: **Contato**, **Conversa**, **Funil** e **Etapa** (obrigatórios), **Tags**, **Produtos** (escolhidos do cadastro), **Produtos por variável** (cada item com **Produto (ID, ID externo ou nome)**, **Quantidade** — padrão 1 — e **Preço unitário** — padrão: preço cadastrado no produto), **Nome**, **Status** (**Aberto**, **Ganho** ou **Perdido**), **Responsável**, **Grupo**, **Valor** e os campos personalizados de negociação.
  - Precisa de nome ou contato (`"Necessário informar nome do negócio ou contato."`).
- **Atualizar negócio**:
  - Campos: **Negócio** (referência, obrigatório) e, na lista **Campos**: **Adicionar tags**, **Remover tags**, **Mudar etapa** (com **Funil** e **Etapa**), **Adicionar produto** (do cadastro), **Adicionar produto por variável**, **Nome**, **Status**, **Responsável**, **Grupo**, **Valor** e os campos personalizados de negociação.
  - Campos nativos vazios (**Nome**, **Etapa**, **Funil**, **Status**, **Responsável**, **Grupo** e **Valor**) são descartados e **não** apagam o valor atual; campos personalizados do negócio cuja variável resolve vazia gravam vazio. Sem nenhum campo configurado, o passo não altera nada e não dá erro.
  - Sem negociação referenciada, falha com `"Referência de negócio não setada."` ou `"Negócio não encontrado."`.

### Produto

As ações de produto usam o cadastro de produtos (veja [Cadastrar produtos](/docs/crm/criar-e-gerenciar-produtos)).

- **Buscar produto**: exige **ID** ou **ID Externo** (`"Necessário informar id ou id externo para buscar produto."`).
- **Criar produto**: **Nome** obrigatório (`"Necessário informar nome do produto."`); grava **Nome**, **ID Externo**, **Descrição** e **Preço**.
- **Atualizar produto**: altera **Nome**, **ID Externo**, **Preço** e campos personalizados. O campo **Descrição** aparece na lista de **Campos**, mas este passo não altera a descrição do produto. Sem produto referenciado: `"Produto não encontrado."`.

### Tarefa

- **Criar tarefa**:
  - Campos na ordem da tela: **Título** (obrigatório; não aceita só espaços), **Descrição**, **Tipo** (**Tarefa** padrão, **Ligar**, **Reunião**, **Deadline**, **E-mail**, **Almoço** — não há agendamento nem iniciar bot), **Responsável**, **Prazo** (número mínimo `0`, padrão `1`) + **Unidade** (**Minutos**, **Horas**, **Dias** padrão), **Prazo por variável** (data ISO que substitui o prazo relativo), **Conversa**, **Contato** e **Negócio**.
  - Padrões ao adicionar o nó: **Tipo** = **Tarefa**, **Prazo** = `1` **Dias**, e **Conversa** vinculada ao gatilho somente se todos os gatilhos do cenário trazem conversa (**Conversa resolvida** e/ou **Nova Sessão**).
  - Variáveis: sintaxe de uma chave `{tipo|caminho|ref|fallback}` (4ª parte = fallback), ex.: `Follow-up {conversation:json|$.contact.name|trigger|sem nome}`.
  - Responsável: vazio usa o responsável da conversa vinculada (no gatilho **Conversa resolvida**, o da sessão que foi resolvida). Valor `0`, não inteiro positivo ou membro que não é ativo no workspace resulta em tarefa sem responsável (com aviso no log da execução).
  - Prazo: **Prazo por variável** preenchido prevalece sobre o relativo (data inválida faz falhar); prazo `0` ou vazio faz vencer na hora; unidade inválida assume **Dias**.
  - Vínculos: **Conversa** vincula à conversa e ao protocolo; **Contato** vazio usa o da conversa (ou do negócio); **Negócio** vincula a negociação. Referência escolhida sem resultado faz a ação falhar.
  - Duração e lembrete: nasce com duração de **5 minutos** e lembrete **5 minutos antes** do prazo, com autor do tipo cenário. O responsável recebe apenas o lembrete perto do prazo (sem notificação de atribuição na criação). No **Analítico**, registra `"A tarefa <nome> foi criada."` com link para a tarefa.

### Controle

- **Requisição HTTP**: use um endereço `https://` (a tela orienta: "Apenas links https são permitidos"). Tamanho máximo da resposta: **50 MB**. Se o sistema externo responder com erro ou não responder, o cenário **segue** para o próximo passo sem os campos da resposta (a execução não falha por isso). Erros que fazem falhar: `"URL ou método não setado."` e `"Erro ao parsear o corpo da requisição."` (quando o JSON do **Body** fica inválido após a substituição das variáveis).
- **Esperar um tempo**: sem duração ou unidade, falha com `"Duração ou unidade não setada."`. Durante a pausa, a execução fica em **Aguardando** (no detalhe: `"Aguardando delay..."`).
- **Decisão**: campos **Campo**, **Operador** e **Valor**, com 10 operadores (**é igual a**, **não é igual a**, **é maior que**, **é menor que**, **contém**, **não contém**, **é vazio**, **não é vazio**, **começa com**, **não começa com**). **é maior que** e **é menor que** comparam como número quando os dois lados são claramente numéricos — aceitam vírgula ou ponto decimal (`10,5`, `9.75`), negativo e milhar sem ambiguidade (`1.500,00`, `1.500.000`); formatos ambíguos (`1.500`, `1,500`), datas, telefones com `+` e outros textos são comparados como texto (para comparar 1500, use `1500` ou `1.500,00`), e campo vazio não conta como zero. Os outros oito operadores comparam como texto, **diferenciando maiúsculas de minúsculas**. Não combina condições com E/OU e **não possui condição de horário ou data** (objeto `{}` e lista `[]` vazios contam como preenchidos em **não é vazio**). Para horário no cenário, **Esperar um tempo** → **Considerar horários** apenas adia a execução sem criar desvio; para desviar por horário, use **Executar bot** e configure **Decisão** com **Horário** no bot. Sem campo ou operador: `"Faltando campo ou operador."`.
- **Loop sobre itens da lista**:
  - **Limite máximo de repetições**: de 1 a **1000** (padrão **300**). Se a lista tiver mais itens que o limite, a execução **falha** com `"Limite máximo de iterações excedido."`.
  - **Tamanho do lote**: de 1 a **500** (padrão **50**).
  - Outros erros: `"Lista do loop não configurada."` e `"A variável da lista não retornou uma lista."`.
- **Split**: **Quantidade de saídas** de 2 a 10. O revezamento (`1, 2, 3, 1…`) continua de uma execução para a outra no mesmo passo. Saídas sem caminho não recebem execuções; se nenhuma saída estiver ligada, falha com `"Nenhuma saída do Split está ligada."`.

## Variáveis

- **Sistema** (disponíveis em qualquer cenário):
  - **Ambiente**: **ID**, **Nome**.
  - **Cenário**: **ID**, **Data da execução**, **Operações consumidas**.
  - **Utils**: **uuid**, **Agora**, **Timestamp**, **Aleatório**.
- **Conversa** (**Conversa #…**): **ID**, **Criado em**, **$json** (a conversa inteira), **ID da sessão**, **Protocolo**, **Atribuído**, **Grupo**, **Canal**, **Veio de anúncio Meta**, **ID do anúncio Meta**.
- **Contato** (**Contato #…**): **ID**, **Nome**, **Telefone**, **E-mail**, **Origem**, **Criado em**, **ID Externo**, **Tem conversas**, **Foi importado**, **É novo**, **É privado**, **Notas**, **$json**.
- **Negócio** (**Negócio #…**): **ID**, **Criado em**, **$json**, **Status do negócio**, **Negócio ganho**, **Negócio perdido**, **Negócio em andamento**, **Valor do negócio**, **Etapa do negócio**, **Funil do negócio**.
- **Produto** (**Produto #…**): **ID do produto**, **Criado em**, **$json**, **Nome**, **ID Externo**, **Preço**, **Descrição**.
- **Requisição HTTP**: **$json** (em `{...}` → **Contexto** → **Requisição HTTP** → **$json**, com caminho JSONPath como `$.name` e **Fallback** opcional) entrega os campos da resposta em qualquer método (inclusive **GET**) para as ações seguintes; cenários já publicados passam a receber os valores sem precisar salvar de novo. Clique em **Testar Requisição** na aba **Resposta** para que o editor liste os campos da resposta.
  - **Somente a resposta:** o bloco `input` com o que foi enviado (URL, método, cabeçalhos como `Authorization` e corpo) é removido e não chega às ações seguintes — caminhos como `$.input...` ou `$..Authorization` saem vazios ou usam o **Fallback** (mesmo se aparecerem sugeridos após **Testar Requisição**). Se a resposta retornar um campo chamado `input` na raiz, ele também é removido.
  - **Sem campo escolhido:** retorna a resposta inteira em JSON (em mensagens e e-mails, informe o caminho do campo desejado).
  - **Resposta em texto (não JSON):** fica disponível no campo `response` (não em `message`).
  - **Campo ausente ou requisição com erro (ex.: 404):** o conteúdo do erro não fica disponível para as ações seguintes; a variável fica vazia ou usa o **Fallback** e o cenário segue normalmente.
  - **Múltiplas requisições no mesmo cenário:** cada variável lê a resposta do seu próprio passo de **Requisição HTTP**.
  - **Uso no Loop sobre itens da lista:** o campo **Lista** aceita **$json** com caminho até uma lista dentro da resposta (por exemplo, `$.users`, até 1000 iterações). Se a resposta já for uma lista diretamente na raiz, sem um campo em volta, não funciona como **Lista** (resulta em `"A variável da lista não retornou uma lista."`).
  - **Caminhos JSONPath aceitos:** filtros aceitam apenas leitura de dados — caminho com chamada de método dentro de filtro ou com índice calculado `[(...)]` não é aceito (para o último item de uma lista, use `[-1:]`, por exemplo `$.itens[-1:]`). Limite de 2.000 caracteres e 500 ms por caminho. Caminho não aceito fica vazio ou usa o **Fallback**.
- **Loop sobre itens da lista**: **$item** (item atual do loop), **Índice** (começa em 0), **Iteração**, **Total**, **Processados**, **Concluído**, **Cursor**.

## Mensagens de falha no Analítico

| Mensagem | Causa |
| --- | --- |
| `Ação não encontrada.` | O gatilho (cartão **Quando...**) não está ligado à primeira ação, ou o cenário foi excluído ou publicado sem nenhum passo enquanto a execução estava em andamento. |
| `Limite de loop excedido.` | Um mesmo passo rodou mais de 6 vezes na mesma execução fora de um **Loop**. |
| `Limite máximo de iterações excedido.` | A lista do **Loop sobre itens da lista** excedeu o **Limite máximo de repetições** configurado. |
| `Lista do loop não configurada.` | Campo **Lista** do **Loop sobre itens da lista** está vazio. |
| `A variável da lista não retornou uma lista.` | O campo informado em **Lista** do **Loop** não contém uma lista. |
| `Nenhuma saída do Split está ligada.` | Passo **Split** sem nenhum caminho conectado. |
| `Execução travou por mais de uma hora.` | Execução em **Executando** ou **Pendente** ficou mais de 1 hora sem avançar e foi marcada como **Falhou** na verificação diária. |
| `Conversa não encontrada.` | **Buscar conversa** sem resultado e sem caminho na saída **Não encontrado**. |
| `Erro ao criar conversa.` | **Criar conversa** falhou (ex.: telefone inválido) sem caminho na saída **Em caso de falha**. |
| `Erro ao enviar mensagem.` | **Enviar mensagem** falhou sem mensagem mais específica. |
| `Necessário informar id da conversa ou id do contato para buscar conversa.` | **Buscar conversa** sem ID da conversa e sem contato. |
| `Canal não informado para criação de conversa.` | **Buscar conversa** ou **Criar conversa** sem canal informado. |
| `Contato #<n> não encontrado.` | Referência de contato inexistente ao criar conversa. |
| `Bot não informado.` | **Executar bot** sem bot selecionado. |
| `Template não informado para envio de mensagem.` | **Enviar mensagem** em WhatsApp oficial sem **Modelo de mensagem**. |
| `Mensagem não informada para envio.` | **Enviar mensagem** em WhatsApp por QR Code sem texto. |
| `Canal não informado para envio de mensagem.` | **Enviar mensagem** sem canal definido. |
| `Necessário informar id, número de telefone ou email para buscar contato.` | **Buscar contato** sem nenhum campo preenchido. |
| `Necessário informar id do contato para atualizar.` | **Atualizar contato** sem referência de contato. |
| `Necessário informar id ou contato ou conversa para buscar negócio.` | **Buscar negócio** (**Um negócio**) sem ID, contato nem conversa. |
| `Necessário informar funil para buscar negócios.` | **Buscar negócio** (**Todos por funil**) sem funil selecionado. |
| `Necessário informar nome do negócio ou contato.` | **Criar negócio** sem nome e sem contato. |
| `Negócio não encontrado.` | **Atualizar negócio** sem negociação referenciada. |
| `Necessário informar id ou id externo para buscar produto.` | **Buscar produto** sem ID e sem ID externo. |
| `Necessário informar nome do produto.` | **Criar produto** sem nome. |
| `Produto não encontrado.` | **Atualizar produto** sem produto referenciado. |
| `URL ou método não setado.` | **Requisição HTTP** sem **Endereço URL** ou sem **Método**. |
| `Erro ao parsear o corpo da requisição.` | **Body** da **Requisição HTTP** gerou JSON inválido após substituir variáveis. |
| `Duração ou unidade não setada.` | **Esperar um tempo** sem **Duração** ou **Unidade**. |
| `Faltando campo ou operador.` | **Decisão** sem **Campo** ou **Operador**. |
| `Necessário informar o título da tarefa.` | **Criar tarefa** com **Título** vazio após resolver variáveis. |
| `Prazo da tarefa inválido: "<valor>".` | **Criar tarefa** com data inválida em **Prazo por variável**. |
| `Referência de conversa #<n> não encontrada.` | **Criar tarefa** com referência de conversa sem resultado na execução. |
| `Referência de contato #<n> não encontrada.` | **Criar tarefa** com referência de contato sem resultado na execução. |
| `Referência de negócio #<n> não é um negócio único.` | **Criar tarefa** com referência de negócio inexistente ou que retornou uma lista. |

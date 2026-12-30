---
title: "Campanhas: uma por canal, tipos de conexão, erros ao criar e ao enviar"
description: Regras de borda das campanhas da Kinbox, como fila por canal, distribuição entre canais, normalização de números, variáveis, status dos contatos da lista, contagem de respostas e mensagens de erro.
keywords: [campanha regras, fila de campanha, aguardando outra campanha, misturar canais, normalizar números, nono dígito, ddi 55, número internacional campanha, variável vazia, first_name campanha, status do lead, formatação incorreta, duplicado, respondido 96 horas, erro campanha, sem créditos disponíveis, canal desconectado campanha express, disparar para etapa do funil, negócios ganhos, excluir tag da campanha, não enviar para contatos com tag, campanha enviou para quem não tem a tag, contato bloqueado recebe campanha, anexo na campanha oficial, tamanho do vídeo na campanha]
publico: llm
tipo: referencia
fontes:
  - KIN-8341
  - kinboxapp/kinbox-api-v2#873
  - KIN-8273
  - kinboxapp/kinbox-web#1224
  - KIN-8241
  - kinboxapp/kinbox-api-v2#781
  - KIN-7943
  - kinboxapp/kinbox-web#1096
  - kinboxapp/kinbox-api-v2#709
  - kinboxapp/kinbox-api-v0#235
  - KIN-8006
  - kinboxapp/kinbox-web#1008
  - lacuna suporte-09-08
  - lacuna suporte-09-23
  - lacuna suporte-09-35
  - lacuna suporte-09-36
  - lacuna suporte-09-37
  - web:src/pages/crm/campaigns/AddCampaign/index.tsx
  - web:src/pages/crm/campaigns/AddCampaign/LeadsSource.tsx
  - web:src/pages/crm/campaigns/AddCampaign/SelectContactsDrawer.tsx
  - web:src/pages/crm/campaigns/AddCampaign/validate-leads.worker.ts
  - web:src/pages/crm/campaigns/ChunkLeadsDrawer.tsx
  - web:src/models/campaignsv2.ts
  - api:src/modules/campaigns/campaigns.service.ts
  - api:src/modules/campaigns/campaigns.consumer.ts
  - api:src/modules/campaigns/chunks/chunk.worker.ts
  - api:src/modules/campaigns/chunks/chunk-action.consumer.ts
  - api:src/modules/campaigns/chunks/chunk-message.consumer.ts
  - api:src/shared/utils/helper.ts
  - api:src/modules/reports/session-summary/session-summary.consumer.ts
  - api-v0:server/controllers/CampaignController.js
  - api-v0:server/controllers/**
  - api-v0:server/controllers/WbaCloudController.js
codigo:
  - web:src/lib/metaMessagingErrors.ts
  - web:src/pages/crm/campaigns/**
  - web:src/models/campaignsv2.ts
  - api:src/modules/campaigns/**
  - api:src/shared/utils/helper.ts
  - api:src/modules/reports/session-summary/session-summary.consumer.ts
  - api-v0:server/controllers/CampaignController.js
  - api-v0:server/controllers/**
  - api-v0:server/modules/**
verificado_em: 2026-12-29
---

Referência complementar de [Criar uma campanha](/docs/campanhas/campanhas-no-kinbox), [Criar uma campanha por SMS](/docs/campanhas/campanha-de-sms), [Acompanhar os resultados da campanha](/docs/campanhas/acompanhar-resultados) e [Minha campanha não envia ou parou](/docs/campanhas/problemas-comuns).

## Fila por canal e distribuição entre canais

- **Uma campanha por canal principal:** a fila considera o **primeiro canal** escolhido em **Canais de disparo**. Só barra quando a outra campanha está em **Enviando mensagens** nesse canal principal: aí a nova fica em **Aguardando outra campanha** e inicia automaticamente quando a anterior termina, é excluída ou entra em **Aguardando horário**.
- **Outra campanha em pausa entre lotes:** se a outra está em **Aguardando lote** (ou **Aguardando horário**), a nova começa a enviar; quando a pausa da primeira acaba, é ela que passa para **Aguardando outra campanha** até a nova terminar.
- **Canais principais diferentes:** duas campanhas cujo primeiro canal é diferente podem rodar ao mesmo tempo, mesmo que compartilhem canais secundários.
- **Pausar e retomar na fila:** pausar e retomar uma campanha não repete mensagem para quem já recebeu e não acelera o ritmo (ao retomar, o próximo envio espera o que falta do intervalo entre mensagens). Se a pausa acontece com uma mensagem já entregue ao canal, essa mensagem ainda sai, conta como enviada e o contato não recebe de novo. Campanha em **Pausado** (ou já encerrada) continua parada quando outra campanha do mesmo canal termina — campanha pausada só volta com **Resumir**. Ao **Pausar** uma campanha que tem outra esperando o mesmo canal, a Kinbox exibe a janela **Iniciar campanha** perguntando se deseja iniciar a campanha da fila (botão **Sim**). Clicar em **Resumir** na campanha em **Aguardando outra campanha** não fura a fila enquanto a outra continuar ativa.
- **Horário comercial no meio do lote:** se o **Horário comercial** fecha no meio de um lote, a campanha fica em **Aguardando horário** e, na abertura, continua de onde parou sem repetir contatos.
- **WhatsApp oficial e SMS:** apenas um canal por campanha.
- **WhatsApp por QR Code:** permite selecionar vários canais do mesmo tipo (todos **Express** ou todos **Clássica**). A cada mensagem, a Kinbox sorteia um dos canais escolhidos que esteja **Conectado**; se nenhum estiver conectado, tenta enviar pelo primeiro canal.
- Para os comportamentos automáticos da conexão **Express** ("digitando..." por 2 segundos e verificação se o número tem WhatsApp antes do envio), consulte [Enviar campanhas pelo QR Code com menos risco de bloqueio](/docs/canais/whatsapp/whatsapp-app/como-fazer-numero-nao-ser-bloqueado-campanhas).

## Canal desconectado durante o envio (só WhatsApp por QR Code na conexão Express)

- Se o canal desconectar durante uma campanha na conexão **Express**, cada mensagem enviada enquanto o canal está desconectado falha na hora (status **Falha**). A campanha não pausa sozinha e não reenvia essas falhas depois, mesmo que os contatos ainda na fila exibam **Aguardando canal conectar**.
- Para evitar perda de envios, clique em **Pausar** assim que notar a desconexão e use **Resumir** depois de reconectar o canal.
- Em campanhas com vários canais **Express**, os canais desconectados são pulados no sorteio e os envios saem pelos canais que continuam conectados.

## Arquivo de upload e normalização de números

- **Formatos e tamanho:** um arquivo `.csv`, `.xls` ou `.xlsx` de até **100 MB** (arquivos maiores são recusados). Planilhas do Excel são convertidas para CSV automaticamente.
- **Quantidade de contatos:** a Kinbox não limita a quantidade de contatos da lista.
- **Separador e estrutura:** não coloque linha de título (toda linha vira um contato e cabeçalho conta como erro). Separe as colunas com **vírgula**: com outro separador (como ponto e vírgula), os contadores **Erros**/**Sucesso** da tela e a **Pré-visualização** podem não bater com o que é enviado. Aspas são removidas apenas do início e do fim da célula, sem suporte a vírgula dentro de célula.
- **Validação e duplicados:** após remover caracteres não numéricos, um número válido tem de **10 a 13 dígitos**. Linhas com erro não recebem a campanha; números repetidos escritos da mesma forma recebem uma única vez (na tela, o repetido aparece em **Duplicados** e também em **Sucesso**). O mesmo número escrito de formas diferentes (por exemplo, `+5511900000001` e `5511900000001`, ou com e sem espaços depois do `+`) pode receber a campanha mais de uma vez: padronize a coluna de números antes do upload. Se nenhum número do arquivo for válido, a campanha fica em **Falhou**.
- **Normalizar números do Brasil adicionando o DDI 55 automaticamente quando aplicável** (marcada por padrão):
  - Números iniciados com `+` não são alterados. Números de fora do Brasil precisam sempre começar com `+`; sem `+`, são tratados como brasileiros e ficam incorretos.
  - Número sem `+` com menos de 12 dígitos que não começa com `55` ganha o DDI `55` (exemplo: `11900000001` → `5511900000001`).
  - Número sem `+` com menos de 13 dígitos ganha o dígito `9` após o DDD (vale tanto para celular brasileiro de 12 dígitos com `55` + DDD sem o nono dígito quanto para número fixo brasileiro de 10 dígitos com DDD + 8 dígitos). Para disparar para números fixos brasileiros, desmarque a caixa de normalização e informe o número completo com DDI e DDD.
  - Números do DDD 55 (Rio Grande do Sul) sem DDI ficam errados com a caixa marcada, porque o DDD é confundido com o DDI: escreva-os com o DDI (`+55 55 9...`).
  - Com a caixa desmarcada, a Kinbox mantém apenas os dígitos informados (ou o número com `+`), sem acrescentar DDI nem nono dígito.

## Fonte Contatos e ordem das colunas

- A lista em **Selecionar Sessões** é uma lista de **sessões** (uma linha por sessão). Ao clicar em **Selecionar**, a Kinbox inclui todas as sessões que correspondem ao filtro (não apenas as da página atual), remove contatos repetidos (cada contato recebe uma única vez) e descarta contatos sem celular válido.
- O filtro **Tag** (em **Filtrar** → **Tag**) avalia as tags da **sessão**, não as tags atuais do contato. Um contato que tinha a tag em uma sessão antiga aparece ao filtrar por ela mesmo sem a tag hoje; ao excluir uma tag, um contato com várias sessões pode entrar pela sessão que não tem a tag.
- Operadores do filtro **Tag** em **Selecionar Sessões**: **é igual a** e **não é igual a** (uma tag), **é qualquer um dentre** e **é nenhum dentre** (várias tags). Esses filtros são próprios de **Selecionar Sessões** (não usam os mesmos operadores do editor de filtros da Caixa de entrada).
- A fonte **Contatos** não filtra por funil, etapa nem status da negociação (como ganho ou perdido); o único campo ligado a negócio em **Estado** é a opção "Tem negócio".
- Ordem das colunas disponíveis como variáveis na fonte **Contatos** (campos vazios viram `-`):
  - `{{1}}`: celular do contato
  - `{{2}}`: **Nome**
  - `{{3}}`: **Criado em**
  - `{{4}}`: **E-mail**
  - `{{5}}`: **Notas**
  - Colunas seguintes: **Importado**, **Contato novo**, **Campanha** e os campos personalizados (primeiro os da sessão, depois os do contato).

## Disparar para uma etapa do funil

Como a fonte **Contatos** não filtra por funil, etapa nem status da negociação, o disparo para esses públicos usa a exportação do funil (menu do funil → **Exportar**, em CSV ou XLSX; bloqueado pela restrição **Não pode exportar negociações**) seguida de **Upload** na campanha. A planilha exportada inclui cabeçalho e as colunas **Funil**, **Etapa**, **Nome do contato**, **E-mail do contato** e **Telefone do contato**, então precisa ser reorganizada antes do envio (telefone na primeira coluna e sem linha de título). Veja [Criar uma campanha](/docs/campanhas/campanhas-no-kinbox).

## Contato bloqueado

Bloquear um contato na Kinbox não tira o número de uma lista de campanha enviada por planilha (**Upload**). Remova contatos bloqueados da planilha antes de enviar. Veja [Criar uma campanha](/docs/campanhas/campanhas-no-kinbox).

## Anexos

- **WhatsApp por QR Code:** usa o botão **Anexar** no editor de texto da campanha.
- **WhatsApp oficial:** não tem o clipe **Anexar** no editor; o arquivo vai no campo **Anexo** do bloco do template, que só aparece se o template exige mídia no cabeçalho. Sem arquivo quando o template exige, a campanha não é criada e exibe `"Necessário escolher um anexo"`.
- **Formato e tamanho:** a tela da campanha não define formato nem tamanho máximo para o anexo, tanto no WhatsApp oficial quanto no QR Code.
- **Formatos e limites do cabeçalho do template (cadastro do template no WhatsApp oficial):**
  - Imagem: JPG ou PNG até 5 MB (`"Formato não permitido. Use JPG ou PNG."`, `"Imagem deve ter no máximo 5 MB."`).
  - Vídeo: MP4 até 16 MB (`"Formato não permitido. Use MP4."`, `"Vídeo deve ter no máximo 16 MB."`).
  - Documento: PDF até 100 MB (`"Formato não permitido. Use PDF."`, `"Documento deve ter no máximo 100 MB."`).
- **Como vai no WhatsApp oficial:** a mídia vai como link no cabeçalho do template e a Meta baixa o arquivo. O tipo é definido pela extensão do arquivo; arquivos que não são mídia vão como documento. Se a Meta recusar a mídia (erro `131053`), veja "Falhas de envio no WhatsApp oficial".

## Variáveis, células vazias e chaves de contato

- `{{1}}` é o número do contato; `{{2}}`, `{{3}}`... são as colunas seguintes. O botão **Chaves reservadas** lista **Coluna 1** a **Coluna 5**, mas variáveis acima de `{{5}}` (como `{{6}}`) digitadas à mão também funcionam.
- Na lista de contatos de uma campanha aberta, a 1ª coluna aparece em **Número**, portanto **Coluna 1** na lista exibe a 2ª coluna do arquivo (`{{2}}`).
- **Célula vazia (ou número de coluna inexistente):**
  - **Só no WhatsApp por QR Code e no SMS:** a variável sai como o próprio número da coluna (por exemplo, `Olá {{2}}` vira `Olá 2`), o mesmo que ocorre na **Pré-visualização** sem arquivo.
  - **Só no WhatsApp oficial:** a célula vazia é substituída por texto vazio.
- **Chaves de contato (`{{first_name}}`, `{{email}}`, campos personalizados por nome):** não funcionam em campanhas. No WhatsApp por QR Code e no SMS, a **Frase aleatória** converte `{{palavra}}` em `palavra` (por exemplo, `Olá first_name`); no WhatsApp oficial, a chave vai literal para o contato (`{{email}}`, `{{first_name}}`). Use sempre o número da coluna (`{{2}}`, `{{4}}`...).

## Regras específicas do SMS

- Nos canais de SMS da Kinbox, cada SMS que a campanha tenta enviar desconta **1 crédito de SMS** antes do envio, mesmo se o envio falhar depois. Créditos: [Adicionar saldo e créditos de SMS](/docs/assinatura/adicionar-saldo) (permissão **Assinatura**).
- Contador de acentos: letras fora do alfabeto básico do SMS (como `ã`, `õ`, `ç`, `á`, `í`, `ó`, `ú`, `ê`) fazem o contador ao lado de **Mensagem** trocar o limite exibido de 160 para 70 caracteres (67 por parte em textos maiores) e ficar vermelho ao passar disso. A Kinbox só bloqueia a criação acima de 160 caracteres.
- Se a mensagem ultrapassar 160 caracteres após a substituição das variáveis, a Kinbox corta o texto em **160 caracteres**.
- Nos canais de SMS da Kinbox, se os créditos acabarem durante o envio, as mensagens seguintes ficam em **Falha** com `"Sem créditos disponíveis"` em **Detalhes** e a campanha continua até o fim da lista sem pausar; falhas não são reenviadas.
- Outros motivos por contato no SMS (em **Detalhes**): `"Número com modo não perturbe ativado"`, `"Número na blacklist"`, `"Número duplicado"`, `"Número inválido"` (quando o número é recusado no envio), `"Mensagem inválida, número inválido ou você não tem permissão para enviar SMS para este número"` (quando a recusa não traz um dos quatro motivos), `"Você atingiu o limite de envio de SMS por minuto"` e `"Falha interna ao enviar a mensagem"` (para erro inesperado). Se o envio for aceito pelo provedor de SMS e falhar depois na operadora, o contato não passa para **Falha** com motivo (não há recibo de entrega).

## Status da campanha e dos contatos da lista

### Status da campanha

| Rótulo na tela | Dica / significado |
| --- | --- |
| **Processando** | Lendo o arquivo e montando os lotes. |
| **Agendado** | "Início de campanha agendada para `{data}`" |
| **Enviando mensagens** | "Enviando mensagens do lote" |
| **Aguardando lote** | "Aguardando tempo para próximo lote" |
| **Aguardando horário** | "Início de campanha agendada para `{data}`" |
| **Aguardando outra campanha** | "Somente uma campanha pode ser executada por vez no mesmo canal" |
| **Pausado** | "Campanha pausada pelo membro" |
| **Falhou** | Nenhum número válido na lista ou erro ao ler o arquivo. |
| ✓ verde | "Campanha concluída" |
| Selo **Canal desconectado** | Canal principal desconectado no momento atual (na lista aparece no lugar do status em campanhas em **Enviando mensagens** ou concluídas; no painel da campanha aparece sempre que o canal principal está desconectado). |

Campanhas agendadas até 28/12/2026 mantêm a data e a hora salvas. Para confirmar quando o disparo vai ocorrer, confira a data no detalhe da campanha.

### Status dos contatos da lista

| Rótulo na tela | Significado |
| --- | --- |
| **Pronto** | Contato preparado para envio. |
| **Aguardando envio** | Na fila para ser disparado. |
| **Aguardando canal conectar** | Na fila enquanto o canal principal está desconectado no momento. |
| **Enviado** | Envio realizado ao canal. |
| **Recebido** | Recebimento confirmado. |
| **Lido** | Leitura confirmada. |
| **Respondido** | Contato para o qual a mensagem saiu e que respondeu dentro da regra de rastreamento (exibido como selo ao lado do estágio de entrega; contatos em falha ou aguardando envio não aparecem como respondidos). |
| **Falha** | Falha no envio (motivo em **Detalhes**). |
| **Duplicado** | Número repetido na lista, escrito da mesma forma (recebe uma vez só). |
| **Formatação incorreta** | Número inválido na validação da lista. |

## Campanhas grandes no painel

- O painel da campanha carrega os contatos de até **500 lotes**. Com lotes de 100 contatos (**Moderado** no WhatsApp), isso dá até 50.000 contatos; acima disso, as listas, o gráfico e as contagens calculadas a partir delas podem ficar parciais.

## Regra do Respondido e sessão atribuída

- **Quando conta em Respondido:** conta quando o contato envia mensagem **depois** que a mensagem da campanha saiu para ele, em **qualquer sessão** (inclusive em conversa já aberta antes do envio), pelo **canal principal** da campanha (campanha sem canal aceita qualquer canal), dentro do prazo de rastreio (padrão de **96 horas** após o início do lote do contato). A resposta é gravada uma vez por contato e campanha.
- **Quem fica de fora de Respondido:** contatos cujo envio **falhou** ou ainda está **aguardando envio** não contam no contador nem aparecem como respondidos na lista de contatos — **Respondido** nunca ultrapassa **Enviados**. Também ficam de fora mensagens enviadas antes de a campanha sair para aquele contato, respostas fora do prazo de rastreio (96 horas a partir do início do lote) e respostas por canal secundário em campanhas com vários canais de WhatsApp por QR Code.
- **Estágios cumulativos:** a resposta é gravada à parte, sem remover o contato dos estágios de entrega (**Enviados**, **Recebidos**, **Lidos**).
- **Sessão atribuída à campanha (não confundir com resposta):** na **primeira sessão nova** aberta para o contato depois que a mensagem da campanha saiu para ele, no canal principal da campanha e dentro do prazo de rastreio, a Kinbox grava o cartão **Campanha** na conversa (posicionado 30 segundos antes da abertura da sessão, com o texto original da campanha, sem variáveis e frases aleatórias preenchidas) e atribui a sessão à campanha nos relatórios. Abrir a sessão nova não marca o contato como **Respondido** (nem apaga o rastreio de enviado, recebido e lido); reciprocamente, uma resposta em sessão já aberta conta em **Respondido**, mas não grava o cartão **Campanha** nem cria sessão atribuída.
- **Clique no cartão Respondido:** abre a lista de **sessões atribuídas** à campanha filtradas pela campanha e pelo canal principal (que pode diferir do número do contador **Respondido** pelas regras acima).

## Mensagens de erro ao criar, controlar e enviar

| Mensagem exata | Quando ocorre |
| --- | --- |
| `"O canal de disparo escolhido está desconectado."` | Ao criar com canal principal de WhatsApp (QR Code ou oficial) fora do status **Conectado**. |
| `"Necessário recriar esse canal para usar as campanhas."` | Ao criar com canal de WhatsApp por QR Code na conexão **Clássica** criado ou recriado até 27/01/2024. |
| `"Você não tem permissão para criar campanhas de WhatsApp."` (veja [Referência de permissões](/docs/administracao/referencia-de-permissoes)) | Ao criar campanha de WhatsApp com a restrição **Proibir criar campanha de WhatsApp** ativa no papel (não se aplica ao proprietário). |
| `"Mensagem de SMS não pode conter mais de 160 caracteres."` | Ao criar campanha de SMS com texto acima de 160 caracteres. |
| `"Mensagem não pode conter emojis."` | Ao criar campanha de SMS contendo emojis. |
| `"Necessário escolher um anexo"` | Ao criar campanha de WhatsApp oficial com template de mídia no cabeçalho sem arquivo selecionado. |
| `"Sem saldo de créditos SMS suficiente."` | Ao criar campanha num canal de SMS da Kinbox quando o workspace não tem nenhum crédito de SMS disponível. |
| `"Canal de disparo não encontrado."` | Ao criar campanha de SMS quando o canal escolhido não é encontrado. |
| `"Não é possível misturar canais de versões diferentes na mesma campanha."` | Ao criar campanha de WhatsApp por QR Code misturando canais **Express** e **Clássica** (por exemplo, pela API). |
| `"Campanha não encontrada."` | Ao tentar excluir uma campanha que não existe. |
| `"Campanha não está pausada ou esperando outra campanha."` | Ao tentar usar **Resumir** em campanha fora dos status **Pausado** e **Aguardando outra campanha**. |
| `"Sem créditos disponíveis"` | Em **Detalhes** de um contato (só nos canais de SMS da Kinbox), quando os créditos acabam durante o disparo. |
| `"Número com modo não perturbe ativado"`, `"Número na blacklist"`, `"Número duplicado"` ou `"Número inválido"` | Em **Detalhes** de um contato (só no SMS), quando o número é recusado no envio. |
| `"Mensagem inválida, número inválido ou você não tem permissão para enviar SMS para este número"` | Em **Detalhes** de um contato (só no SMS), quando a recusa não traz um dos quatro motivos acima. |
| `"Você atingiu o limite de envio de SMS por minuto"` | Em **Detalhes** de um contato (só no SMS). |
| Mensagem traduzida da Meta (com orientação curta, quando houver) ou `"Erro da Meta (código X)"` (quando a Kinbox não tem tradução para o código) | Em **Detalhes** de um contato (só no **WhatsApp oficial**), quando a Meta recusa o envio com código. Ao passar o mouse na célula, a dica mostra **Código da Meta** e o texto original devolvido pela Meta (nos formatos `<código> - <mensagem>` ou `(<código> <tipo>) <detalhe>`). Veja [Problemas ao conectar ou enviar pelo WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/problemas-comuns). |
| Mensagem em português de carrossel (como `"Template aprovado não corresponde ao template informado"`, `"Não foi possível baixar a mídia do carrossel (HTTP 404)"`, `"MIME type não suportado: image/webp"`, `"Tamanho de mídia inválido"` e validações de cards/botões) | Em **Detalhes** de um contato (só em campanhas de **carrossel** do **WhatsApp oficial**), sem código da Meta (entra em **Sem código** no resumo **Falhas por motivo**). Limites do carrossel: imagem JPEG/PNG até 5 MB; vídeo MP4/3GP/3GPP até 16 MB. |
| `"Falha interna ao enviar a mensagem"` | Em **Detalhes** de um contato no **WhatsApp oficial** (inclusive carrossel) ou no **SMS**, quando ocorre erro inesperado sem motivo específico. |

## API pública

Os endpoints em `/v1/campaigns` permitem criar, listar, atualizar, pausar, retomar, excluir e consultar leads de campanhas pela API. Veja [Criar uma campanha (API)](/api-reference/campaigns/create-a-campaign) e [Atualizar uma campanha (API)](/api-reference/campaigns/update-a-campaign). A tela de **Campanhas** não tem edição: a atualização só existe pela API.

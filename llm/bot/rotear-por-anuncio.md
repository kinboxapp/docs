---
title: "Rotear leads por anúncio, campanha ou palavra-chave no bot"
description: Como separar conversas vindas de anúncios no WhatsApp usando Decisão com source_id ou o bloco Palavra-chave, onde os campos de anúncio funcionam e como usar a condição Campanha.
keywords: [source id, source_id, utm, gclid, anúncio, criativo, rotear por anúncio, tag por anúncio, ctwa, campanha, palavra-chave do anúncio, lead de anúncio, click to whatsapp]
publico: llm
tipo: referencia
fontes:
  - lacuna suporte-05-03
  - lacuna suporte-05-10
  - lacuna suporte-05-48
  - web:src/components-old/forms/ConditionsInput/index.tsx
  - web:src/pages/settings/bot/drawers/EditNodeDecisionDrawer.tsx
  - api-v0:server/modules/chat/botFlowV2.js
codigo:
  - web:src/pages/settings/bot/**
  - web:src/components-old/forms/ConditionsInput/**
  - api-v0:server/modules/chat/botFlowV2.js
  - api-v0:server/modules/chat/chatBotHandler.js
verificado_em: 2026-12-01
---

Referência complementar de [Blocos do bot](/docs/bot/blocos-do-bot) para separar contatos que chegam por anúncio no WhatsApp ou por campanha.

## Quando usar

A origem de anúncio só é gravada quando uma **sessão nova** nasce de um clique em anúncio que abre conversa no WhatsApp (Meta): a Meta envia os dados do anúncio na primeira mensagem e a Kinbox guarda essas informações na sessão (vale para WhatsApp oficial e WhatsApp por QR Code). Os dados guardados incluem `source_id`, `ctwa_clid`, `source_url`, `source_type`, `headline`, `body`, `media_type`, `image_url`, `video_url`, `thumbnail_url`, `utm_*`, `gclid`, `fbclid` e `gad_source`.

Há duas formas de rotear esses contatos no bot:

- **`source_id` no bloco Decisão (recomendada para anúncio de clique para WhatsApp):** não depende do texto que o contato envia, portanto continua funcionando mesmo se o contato editar a mensagem antes de enviar.
- **Bloco Palavra-chave:** usa a mensagem pré-escrita do anúncio; se o contato alterar o texto antes de enviar, o desvio não acontece.

## Roteamento com Decisão e source_id

Como apenas um bot automático inicia por sessão (o primeiro bot ligado da lista que atende o canal), monte a separação no início do bot que atende o canal.

1. Obtenha o `source_id` de cada anúncio no Gerenciador de Anúncios da Meta.
2. Adicione um bloco **Decisão** no início do bot (logo após **Início do fluxo**).
3. No bloco **Decisão**, há duas listas de condições: "Quando **todas** as condições são verdadeiras" e "E quando **qualquer** das condições são verdadeiras". Ligue o interruptor **Cada condição do tipo qualquer deve virar uma opção**.
4. Na lista "E quando **qualquer** das condições são verdadeiras", adicione uma linha por anúncio usando o campo `source_id` (operadores disponíveis: **É igual a**, **Não é igual a**, **Contém**, **Não contém**, **É vazio**, **Não é vazio**, com valor em texto livre).
   - **É igual a** compara o texto exato (evite espaço sobrando ao colar o ID).
   - **Contém** não diferencia maiúsculas de minúsculas.
   - Duas condições com o mesmo campo, operador e valor caem na mesma saída.
5. Com o interruptor ligado, se todas as condições da lista "todas" forem verdadeiras e ao menos uma da lista "qualquer" for verdadeira, o fluxo segue pela **primeira** condição "qualquer" verdadeira (uma saída por anúncio). Caso contrário, segue pela saída **Nenhum**. Sem o interruptor ligado, o bloco tem apenas as saídas **Sim** e **Não**.
6. Ligue a saída **Nenhum** ao fluxo comum do bot, para atender quem não veio de nenhum dos anúncios listados.
7. Para aplicar uma tag diferente por anúncio, ligue cada saída da **Decisão** a um bloco **Adicionar tag** (no fluxo aparece como **Tags**) com a tag daquele anúncio.

## Gravar o criativo em um campo personalizado

Não existe variável de texto `{{source_id}}` nas mensagens nem nos campos do bot — chaves desconhecidas saem vazias.

Para gravar o anúncio ou criativo em um campo personalizado do contato ou da sessão, crie uma saída por anúncio na **Decisão** e ligue cada saída a um bloco **Definir campo** preenchido com o valor fixo que identifica aquele anúncio.

## Roteamento com Palavra-chave

Use esta abordagem quando o anúncio abre a conversa com uma mensagem pré-escrita e você quer separar o fluxo por esse texto:

1. No mesmo bot que atende o canal, adicione o bloco **Palavra-chave** (bloco sem entrada, com uma saída por opção; cada palavra-chave cadastrada é única).
2. Copie a mensagem pré-escrita do anúncio exatamente como será enviada.
3. Ligue cada saída ao fluxo daquele anúncio (por exemplo, **Adicionar tag** e **Mensagem** específica). O que não casar com nenhuma palavra-chave segue pelo fluxo normal a partir do **Início do fluxo**.

Regras do bloco **Palavra-chave**:

- Compara a **mensagem inteira**, sem diferenciar maiúsculas de minúsculas; os espaços nas pontas são ignorados, mas espaços duplicados no meio, acentos e pontuação contam.
- Se o contato editar a mensagem pré-escrita antes de enviar, acrescentar texto ou mudar acento/pontuação, não casa e o bot segue o fluxo normal.
- É verificada na mensagem que inicia o bot (em sessão nova), nas respostas de **Menu**, na **Entrada de dados** e entre blocos.
- No bot, a **Decisão** não tem condição de texto da mensagem. A condição **Texto da mensagem** existe apenas em **Automações**, com o gatilho **Mensagem recebida do cliente** (operadores **Contém**, **Não contém**, **É igual a**, **Não é igual a** e **Começa com**).

## Como testar

O **Simular bot** avalia a **Decisão** no navegador e não reproduz origem de anúncio, campanha nem origem de marketing: essas condições nunca batem na simulação e o fluxo sempre cai em **Nenhum** (ou **Não**). Para testar o roteamento por `source_id`, UTMs ou `gclid`, teste com um anúncio real.

## Outros campos de origem e onde cada um vale

| Campo | No bot (**Decisão**) | Em **Automações** | Observação |
| --- | --- | --- | --- |
| `source_id` | Habilitado | Desabilitado | Identificador do anúncio (anúncio de clique para WhatsApp) |
| `utm_source`, `utm_medium`, `utm_campaign`, `gclid` | Habilitados | Desabilitados | Operadores **É igual a**, **Não é igual a**, **Contém**, **Não contém**, **É vazio**, **Não é vazio** |
| **Estado**, **Origem da sessão**, **Janela de resposta** | Habilitados | Desabilitados | Exclusivos do bot |
| **Campanha** | Habilitado | Habilitado | Campanhas de disparo da Kinbox (não de anúncio da Meta) |
| **Ads** | Habilitado | Habilitado | Diferencia apenas **Google** × **Meta**, não separa anúncios específicos |

## Em automações e cenários

- **Automações:** `source_id`, `utm_source`, `utm_medium`, `utm_campaign` e `gclid` ficam desabilitados. Apenas **Campanha** e **Ads** ficam habilitados nas condições.
- **Cenários:** a variável **$json** do contato ("Contato em formato JSON") inclui a lista `crmData.referrals[]`, que acumula as origens do contato, e a variável da conversa inclui `referral`.

## Campanha × anúncio e formulário da Meta

- **Condição Campanha:** tanto na **Decisão** do bot quanto em **Automações**, o campo **Campanha** (operadores **É igual a**, **Não é igual a**, **É vazio**, **Não é vazio**) lista as campanhas de disparo criadas no módulo **Campanhas** da Kinbox — não as campanhas de anúncio da Meta.
- **Quando Campanha fica preenchida:** a conversa só fica ligada à campanha da Kinbox quando o contato responde dentro da janela de acompanhamento depois do disparo; fora dela, a condição **Campanha** fica vazia.
- **Formulário de anúncio (Lead Ads):** não existe gatilho nativo para formulários da Meta abrirem conversa ou iniciarem bot. Para anúncios da Meta com início de bot, o recurso disponível é o anúncio de clique para WhatsApp.
- **Usar tags como condição:** você também pode usar a condição **Tags** (no grupo **Conversa/Sessão**) na **Decisão** do bot ou em **Automações** (em gatilhos que avaliam condições, como **Nova conversa ou sessão**). No bot, o campo **Tag** (no singular, em **Contexto**) não aparece. Lembre que tag aplicada por bot, automação ou cenário não dispara o gatilho **Ao adicionar tag** — esse gatilho só dispara quando a tag é aplicada por um membro, pela API pública ou pelo copiloto.

Veja também [Blocos do bot](/docs/bot/blocos-do-bot), [Instalar o Tracking no site](/docs/marketing/tracking) e [Campanhas: visão geral](/docs/campanhas/visao-geral).

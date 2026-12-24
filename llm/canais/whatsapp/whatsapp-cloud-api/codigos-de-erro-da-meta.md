---
title: "Códigos de erro da Meta no WhatsApp oficial: o que significam e o que fazer"
description: Tabela de códigos de erro da Meta exibidos no WhatsApp oficial da Kinbox, onde cada erro aparece e o que fazer em cada caso.
keywords: [código de erro meta, erro whatsapp oficial, "131042", "131031", "131049", "131037", "131050", "131000", "131016", "131047", "131026", "131056", "130429", "131048", "131051", "131053", "132000", "132001", "132005", "132007", "132012", "132015", "132016", "368", "190", oauthexception, erro ao enviar mensagem, experimento meta]
publico: llm
tipo: referencia
fontes:
  - KIN-7952
  - kinboxapp/kinbox-web#1027
  - kinboxapp/kinbox-api-v2#659
  - lacuna suporte-02-02
  - lacuna suporte-02-11
  - lacuna suporte-02-12
  - lacuna suporte-02-29
  - lacuna suporte-02-33
  - lacuna suporte-02-42
  - api:src/modules/whatsapp-api/utils/meta-graph-error.mapper.ts
  - web:src/pages/inbox/Message.tsx
  - KIN-8275
  - kinboxapp/kinbox-web#1190
  - kinboxapp/kinbox-api-v2#793
codigo:
  - web:src/pages/settings/channels/whatsappCloud/**
  - web:src/pages/settings/channels/whatsapp/embed/**
  - web:src/pages/settings/whatsappApi/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
  - api:src/modules/whatsapp-api/**
  - web:src/pages/inbox/Message.tsx
verificado_em: 2026-12-12
---

Referência dos códigos de erro devolvidos pela Meta no **WhatsApp oficial** da Kinbox. Para diagnóstico geral do canal, veja [Problemas ao conectar ou enviar pelo WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/problemas-comuns).

## Como o erro aparece na Kinbox

Esta referência vale apenas para canais de **WhatsApp oficial**:

- Quando a Meta recusa uma mensagem enviada na **Caixa de entrada**, a bolha exibe um ícone de alerta. Ao passar o mouse sobre o ícone, aparece o motivo devolvido pela Meta sem tradução (em inglês), ou **Erro ao enviar mensagem** quando não há motivo informado.
- Em falhas imediatas no envio, o motivo aparece no formato `(código tipo) detalhe`.
- Clicar no ícone copia o texto do erro e mostra **Erro copiado.**; o menu da mensagem também tem a opção **Copiar erro**.
- Na **Caixa de entrada**, o único código de erro da Meta com tratamento específico é o `131050` (contato pediu para não receber marketing), que exibe o selo **Opt-out** no topo da conversa com a dica `"Esse contato optou por não receber marketing desse canal"`. Os demais códigos — como `131042`, `131031`, `131049`, `131037` e `131000` — aparecem na conversa com o texto original da Meta.

> **Onde aparecem as traduções em português:** as mensagens traduzidas em português listadas abaixo aparecem na API pública e nas telas de **Templates**, **Flows** e **Carrossel** (**Configurações** → **Automação** → **WhatsApp API**), em um aviso único com o motivo, **Detalhes para o suporte** com o botão **copiar** (em erros devolvidos pela Meta) e, nos erros que exigem reconexão, o link **Reconectar canal** (que leva à lista de **Canais**). Na conversa da **Caixa de entrada**, o texto exibido vem direto da Meta (em inglês).

## Tabela de códigos de erro da Meta

As regras e mensagens da Meta abaixo valem apenas para o **WhatsApp oficial** e podem mudar por decisão da Meta.

| Código | O que a Meta quer dizer | O que fazer |
| --- | --- | --- |
| `131050` | O contato pediu para não receber marketing desse canal. Na conversa, a Kinbox exibe o selo **Opt-out** com a dica `"Esse contato optou por não receber marketing desse canal"`. | Não envie templates de marketing para esse contato por esse canal. |
| `131042` | Pendência de pagamento na conta do WhatsApp Business (tradução na API pública e em templates, Flows e carrosséis: `"Há uma pendência de pagamento na conta do WhatsApp Business. Verifique a forma de pagamento no WhatsApp Manager."`). Na conversa, o texto da Meta costuma citar elegibilidade de pagamento (`Business eligibility payment issue`). Pode ocorrer por falta de forma de pagamento vinculada à conta do WhatsApp (e não só à conta de anúncios), cartão expirado ou recusado, débitos pendentes, dados fiscais ou moeda ausentes, ou limite excedido. | Regularize a forma de pagamento diretamente na Meta, em Contas de mensagens (conta do WhatsApp Business). Após regularizar, o envio volta sozinho (a propagação pode levar de alguns minutos até 24 horas). Veja a FAQ "O que significa o erro de elegibilidade de pagamento (131042) e como cadastro ou troco o cartão na Meta?". |
| `131031` | Conta do WhatsApp Business bloqueada pela Meta (`Business Account locked`; tradução na API pública e em templates, Flows e carrosséis: `"A conta do WhatsApp Business está bloqueada pela Meta. Verifique o WhatsApp Manager."`). | A Kinbox não pede revisão à Meta. Verifique a conta no WhatsApp Manager e peça análise na Central de Suporte da Meta; ou avalie usar um número novo ou um novo portfólio empresarial (com CNPJ legítimo, sabendo que a Meta pode restringir de novo). Veja a FAQ "Minha conta foi restringida pela Meta. A Kinbox pede revisão?". |
| `131049` | Segundo a Meta, a mensagem não foi entregue para manter o engajamento saudável do ecossistema. Atinge principalmente templates de marketing quando o contato não interage, a frequência é alta ou há risco de spam. | Aguarde cerca de 24 horas antes de tentar novamente. Evite mensagens repetidas sem resposta, personalize com variáveis, use botões de resposta rápida, incentive o contato a responder e use a categoria **Utility** quando o conteúdo for de utilidade (sem ser promocional). Veja a FAQ "Por que a Meta não entrega meu template a alguns contatos (131049, experimento)?". |
| Erro de experimento | Segundo orientação de suporte, a Meta seleciona por mês uma pequena parcela de contatos (cerca de 1%) para um experimento e não entrega templates de marketing a eles; o texto da Meta informa que o número do usuário faz parte de um experimento. Não é bloqueio do número nem da conta. | Aguarde cerca de 24 horas para reenviar, peça que o contato envie uma mensagem primeiro para responder dentro da janela de 24 horas ou, se o canal estiver em coexistência, fale pelo app WhatsApp Business no celular. Veja a FAQ "Por que a Meta não entrega meu template a alguns contatos (131049, experimento)?". |
| `131037` | Segundo orientação de suporte, ocorre quando o nome de exibição do número está pendente ou reprovado na Meta. | Consulte o status do nome de exibição e a verificação da empresa no WhatsApp Manager e evite nomes genéricos (por exemplo, "comércio"). Veja a FAQ "Como troco o nome, a foto ou a descrição do número oficial?". |
| `131000` / `131016` | Instabilidade na Meta quando há erro HTTP 500 ou superior ou ausência de resposta (tradução na API pública e em templates, Flows e carrosséis: `"A Meta está instável no momento. Tente novamente em alguns minutos."`). Na conversa, costuma aparecer como `(131000 OAuthException) detalhe`. | Tente enviar novamente depois de alguns minutos. Se persistir, reconecte o canal de WhatsApp oficial em **Configurações** → **Chat** → **Canais** para conferir as permissões. Veja a FAQ "O que é o erro 131000 (OAuthException) ao enviar mensagens?". |
| `131047` | `"Mais de 24 horas se passaram desde a última mensagem do contato. Envie um template para retomar a conversa."` | Envie um template aprovado para retomar a conversa. Veja [Janela de 24 horas: quando é preciso usar um template](/docs/canais/whatsapp/whatsapp-cloud-api/janela-de-24-horas) e [Enviar um template aprovado](/docs/canais/whatsapp/whatsapp-templates/enviar-template). |
| `131026` | `"Não foi possível entregar a mensagem. O número pode não ter WhatsApp ou estar com o app desatualizado."` | Confirme que o número do contato tem WhatsApp e que o app dele está atualizado. |
| `131056` / `130429` | `"A Meta limitou as requisições deste número por alguns minutos. Tente novamente mais tarde."` | Aguarde alguns minutos e tente novamente. |
| `131048` | `"A Meta limitou os envios deste número por excesso de mensagens marcadas como spam."` | Reduza os disparos para esse número e verifique a qualidade da conta no WhatsApp Manager. |
| `131051` | `"Este tipo de mensagem não é suportado pelo WhatsApp."` | Envie um tipo de mensagem aceito pelo WhatsApp. |
| `131053` | `"A Meta não conseguiu processar a mídia. Confira o formato e o tamanho do arquivo."` | Confira o formato e o tamanho do arquivo antes de reenviar (em template, crie um novo com o arquivo corrigido). Veja a FAQ "Quais formatos e tamanhos de imagem, vídeo e áudio o WhatsApp oficial aceita (erro de mídia)?". |
| `132000` | `"A quantidade de variáveis enviada não bate com a do template."` | Preencha exatamente a quantidade de variáveis configurada no template. |
| `132001` | `"O template não existe na Meta para este idioma ou ainda não foi aprovado."` | Confira em **Configurações** → **Automação** → **WhatsApp API** (exige permissão **Gerenciar Canais** ou ser proprietário do workspace) se o template está com status **Aprovado** no idioma e no canal oficial usados. |
| `132005` | `"O texto da mensagem ficou longo demais depois de preencher as variáveis."` | Reduza o texto preenchido nas variáveis do template. |
| `132007` | `"O conteúdo das variáveis viola as regras de formatação da Meta."` | Revise o conteúdo enviado nas variáveis para atender às regras de formatação da Meta. |
| `132012` | `"O formato de um parâmetro não corresponde ao que o template espera."` | Confira se cada parâmetro enviado tem o formato que o template espera. |
| `132015` | `"O template está pausado pela Meta por baixa qualidade."` | O envio desse template fica indisponível enquanto ele estiver pausado. Veja [Meu template foi rejeitado, pausado ou desativado](/docs/canais/whatsapp/whatsapp-templates/template-rejeitado). |
| `132016` | `"O template foi desativado pela Meta e não pode mais ser enviado."` | Crie um novo template. Veja [Meu template foi rejeitado, pausado ou desativado](/docs/canais/whatsapp/whatsapp-templates/template-rejeitado). |
| `368` | `"A Meta bloqueou temporariamente esta ação por violação de política. Verifique a qualidade da conta no WhatsApp Manager."` | Verifique a qualidade da conta e eventuais alertas no WhatsApp Manager antes de tentar novamente. |
| `190` | `"O acesso do Kinbox à conta da Meta expirou ou foi removido. Reconecte o canal do WhatsApp em Configurações > Canais."` (inclui os subcódigos `458`, `459`, `460`, `463`, `464`, `467` e `492`). Nas telas de **WhatsApp API**, o aviso inclui o link **Reconectar canal**, que leva à lista de **Canais**. A Kinbox também verifica o token a cada 6 horas e envia aviso no sino de **Notificações** para todos os membros ativos do workspace quando está inválido ou expira em até 7 dias. | Reconecte o mesmo número pelo botão **Conectar WhatsApp** em **Configurações** → **Chat** → **Canais** → **Novo canal** → **WhatsApp** → **API Oficial**, no mesmo modo em que o canal estava (padrão ou coexistência). Exige ser proprietário do workspace ou ter a permissão **Gerenciar Canais**, sem a restrição **Somente pode dar manutenção simples em canais**. Veja [Problemas ao conectar ou enviar pelo WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/problemas-comuns). |

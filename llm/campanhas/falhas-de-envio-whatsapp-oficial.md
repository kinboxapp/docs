---
title: Falhas de envio no WhatsApp oficial (131049, 131026, 131042, 131053)
description: Como ver o resumo Falhas por motivo e a coluna Detalhes em campanhas do WhatsApp oficial, os códigos da Meta traduzidos na tela, os motivos de carrossel e o que fazer.
keywords: [campanha falhou, falhas por motivo, erro 131049, message undeliverable, mensagem não entregue marketing, engajamento saudável, grupo de controle, erro 131026, erro 131042, pendência de pagamento, forma de pagamento meta, erro 131053, mídia recusada, erro 131030, erro 130403, erro 131063, erro 131064, erro 131066, erro 2494100, carrossel falhou, motivo desconhecido, falha em todas as mensagens, muitos envios falharam, campanha whatsapp oficial falhando]
publico: llm
tipo: solucao-de-problema
fontes:
  - KIN-7943
  - kinboxapp/kinbox-web#1096
  - kinboxapp/kinbox-api-v2#709
  - kinboxapp/kinbox-api-v0#235
  - KIN-8006
  - kinboxapp/kinbox-web#1008
  - lacuna suporte-09-09
  - lacuna suporte-09-34
  - lacuna suporte-09-08
  - web:src/lib/metaMessagingErrors.ts
  - web:src/pages/crm/campaigns/ChunkLeadsDrawer.tsx
  - web:src/pages/crm/campaigns/ViewCampaign.tsx
  - api-v0:server/services/ConversationMessageStatusService.js
  - api-v0:server/controllers/WbaCloudController.js
  - api:src/modules/whatsapp-api/utils/meta-graph-error.mapper.ts
codigo:
  - web:src/lib/metaMessagingErrors.ts
  - web:src/pages/crm/campaigns/**
  - api-v0:server/services/ConversationMessageStatusService.js
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/sms/kolmeya.client.js
  - api:src/modules/whatsapp-api/utils/**
verificado_em: 2026-12-12
---

Referência complementar para campanhas pelo **WhatsApp oficial** (veja também [Minha campanha não envia ou parou](/docs/campanhas/problemas-comuns) e [Acompanhar os resultados da campanha](/docs/campanhas/acompanhar-resultados)).

## Onde ver o motivo

Em campanhas enviadas pelo **WhatsApp oficial**, abra a campanha:

- **Resumo no cartão Falhas (Falhas por motivo):** quando há falhas carregadas na tela (sem falhas, o cartão exibe `-`), passe o mouse sobre o número do cartão **Falhas** para abrir **Falhas por motivo**. O painel lista uma linha por causa, da mais frequente para a menos frequente, com o texto à esquerda e a contagem em negrito à direita:
  - Código traduzido: `<código> · <mensagem em pt-BR>` (sem a orientação curta; por exemplo, `131030 · O número do contato não está na lista de números permitidos do canal de teste da Meta.`).
  - Código sem tradução: `Erro da Meta (código <código>)`.
  - Falha sem código da Meta: **Sem código** (junta falhas de carrossel, SMS, WhatsApp por QR Code, `"Falha interna ao enviar a mensagem"` e `"-"`).
  - Clicar no cartão continua abrindo a lista **Falhas**. Em campanhas muito grandes (acima de 500 lotes), a contagem de **Falhas por motivo** considera apenas os contatos carregados na tela e pode diferir do total mostrado no cartão **Falhas**.
- **Lista detalhada (coluna Detalhes):** clique no cartão **Falhas** (ou **Enviados**) e confira a coluna **Detalhes** dos contatos com status **Falha**.

A Kinbox reconhece códigos da Meta (até 7 dígitos) no início do motivo salvo em dois formatos:

- `<código> - <mensagem>` (e, quando houver, `- <detalhe>`): quando a falha chega depois do envio.
- `(<código> <tipo>) <detalhe>`: quando a Meta recusa a mensagem no momento do envio.

Como o motivo aparece na coluna **Detalhes** (nas falhas do **WhatsApp oficial**):

- **Código com tradução:** a célula mostra a mensagem traduzida em português e, abaixo em letra menor, uma orientação curta do que fazer (quando o código tem orientação).
- **Dica ao passar o mouse:** mostra a mensagem traduzida, a orientação (quando houver), **Código da Meta** (no formato `Código da Meta: <código>`) e o texto original devolvido pela Meta (em um dos dois formatos acima).
- **Código sem tradução:** a célula mostra `"Erro da Meta (código X)"`, e a dica ao passar o mouse mostra o texto original devolvido pela Meta.
- **Motivo sem código da Meta:** continua igual ao texto salvo, com o texto inteiro na dica — por exemplo, textos em português de falhas de carrossel do WhatsApp oficial, motivos de recusa do SMS, `"Falha interna ao enviar a mensagem"` em erro inesperado ou `"-"` quando não há motivo registrado.
- **Campanhas antigas e idioma:** a tradução dos códigos da Meta acontece na tela, sem alterar o motivo salvo, por isso campanhas antigas que já tenham o código salvo também aparecem traduzidas (campanhas antigas sem motivo salvo continuam `"-"`). Com a Kinbox em inglês, os textos aparecem em inglês.
- **Exportar:** ao clicar em **Exportar** dentro da campanha (CSV ou planilha do Excel), o arquivo inclui a coluna **Detalhes** com a mensagem, a orientação e `(código X)` em uma linha só (vazia quando não há motivo).

Uma falha em um contato não pausa a campanha no **WhatsApp oficial**: o contato fica com status **Falha** e os envios para os outros contatos continuam.

## Códigos mais comuns

Para os códigos abaixo, a coluna **Detalhes** já exibe a mensagem traduzida em português com orientação. A tabela reúne os mais comuns:

| Código | O que significa | O que fazer |
| --- | --- | --- |
| `131049` | A Meta não entregou uma mensagem de marketing para manter o engajamento saudável do ecossistema. Pesam o volume de mensagens de marketing que a pessoa recebeu recentemente e a pouca interação; a Meta também pode manter um grupo de controle que não recebe esse tipo de mensagem. | Orientações que costumam ajudar (reduzem a chance de recusa, mas não garantem entrega): aguarde antes de reenviar ao mesmo número; envie em ritmo mais lento (veja [Velocidade de envio e horário comercial](/docs/campanhas/velocidade-e-horario)); inclua na mensagem uma forma de a pessoa sair da lista; confira se o número tem WhatsApp. |
| `131026` / `Message Undeliverable` | A Meta não conseguiu entregar a mensagem. O número pode não ter WhatsApp ou estar com o aplicativo desatualizado. | Confira se o número está correto e ativo no WhatsApp antes de tentar novamente. |
| `131042` | Há uma pendência de pagamento na conta do WhatsApp Business na Meta. | Verifique a forma de pagamento no WhatsApp Manager da Meta (veja "Todas as mensagens falharam" abaixo). |
| `131053` | A Meta não conseguiu processar a mídia enviada no cabeçalho do template. | Confira formato e tamanho do arquivo enviado no campo **Anexo** do template (referência do cabeçalho: imagem JPG ou PNG até 5 MB, vídeo MP4 até 16 MB, documento PDF até 100 MB) e crie uma nova campanha com o arquivo ajustado. |

## Outros códigos traduzidos na tela

Os 20 códigos abaixo passaram a ter tradução em português na tela (**Detalhes** e **Falhas por motivo**; no resumo **Falhas por motivo** entra apenas a mensagem, sem a orientação; no MCP esses códigos ainda não têm tradução própria e retornam mensagem genérica saneada). Atenção especial ao código `131030`: ele significa que o número não está na lista de números permitidos do canal de teste da Meta, e não que o contato não tem WhatsApp.

| Código | Mensagem na tela | Orientação em **Detalhes** |
| --- | --- | --- |
| `0` | A Meta não conseguiu autenticar o canal: o token expirou, foi invalidado ou o acesso foi bloqueado. | Reconecte o canal do WhatsApp oficial e envie de novo. |
| `3` | O token do canal não tem uma permissão que a Meta exige para este envio. | Reconecte o canal do WhatsApp oficial. |
| `4` | O app da Meta atingiu o limite de chamadas à API. | Tente enviar de novo mais tarde. |
| `10` | A permissão necessária na Meta não foi concedida ou foi removida. | Reconecte o canal do WhatsApp oficial. |
| `33` | O número do canal foi excluído na Meta e não é mais válido. | Reconecte o canal com um número ativo. |
| `100` | A Meta recusou a requisição por um parâmetro inválido ou não suportado. | — |
| `80007` | A conta do WhatsApp Business atingiu o limite de uso da Meta. | Tente enviar de novo mais tarde. |
| `130403` | O contato bloqueou a empresa no WhatsApp. | Não reenvie para este contato até ele desbloquear a empresa. |
| `130497` | A conta do WhatsApp Business não pode enviar mensagens para contatos deste país. | — |
| `131030` | O número do contato não está na lista de números permitidos do canal de teste da Meta. | Use um canal com número aprovado ou cadastre este número na lista de teste da Meta. |
| `131037` | O número do canal precisa de um nome de exibição aprovado pela Meta. | Verifique o nome de exibição no WhatsApp Manager. |
| `131045` | O número do canal não está registrado corretamente na Meta. | Conclua o registro do número e envie de novo. |
| `131055` | A Meta só aceita templates de marketing neste tipo de envio. | — |
| `131063` | Os templates de marketing estão desativados na API oficial desta conta. | Reative os envios de marketing na conta da Meta. |
| `131064` | A Meta limitou os envios da conta por violações na categoria dos templates. | Revise a categoria dos templates usados. |
| `131066` | A Meta não entregou a mensagem de marketing por causa da qualidade ou do preço do template. | — |
| `132018` | Um parâmetro do template tem um problema. | Corrija as variáveis do template e envie de novo. |
| `132068` | O Flow da mensagem está bloqueado na Meta. | Corrija o Flow no WhatsApp Manager. |
| `132069` | O Flow da mensagem atingiu o limite de envios por hora. | Espere uma hora antes de enviar de novo. |
| `2494100` | O número do canal está em manutenção na Meta. | Tente enviar de novo em alguns minutos. |

Também continuam com tradução na tela os códigos `1`, `2`, `190`, `368`, `470`, `130429`, `130472`, `131000`, `131005`, `131008`, `131009`, `131016`, `131021`, `131026`, `131031`, `131042`, `131047` a `131053`, `131056`, `131057`, `132000` a `132016`, `133010` e `135000`. Demais códigos aparecem como `"Erro da Meta (código X)"`.

## Motivos de falha em carrossel (WhatsApp oficial)

Em campanhas de **carrossel** pelo **WhatsApp oficial**, erros de validação ou de mídia aparecem em **Detalhes** em português (sem código da Meta, entrando em **Sem código** no resumo **Falhas por motivo**). Quando o template do carrossel está pausado, reprovado ou indisponível na Meta, o contato passa para **Falha** com o motivo registrado (em vez de ficar aguardando):

- **Template pausado, reprovado ou diferente do informado:** `"Template aprovado não corresponde ao template informado"`
- **Mídia indisponível ao baixar:** `"Não foi possível baixar a mídia do carrossel"` ou `"Não foi possível baixar a mídia do carrossel (HTTP <código>)"` (por exemplo, `HTTP 404`)
- **Tamanho acima do limite:** `"Tamanho de mídia inválido"` (limites do carrossel: imagem até 5 MB; vídeo até 16 MB)
- **Formato de mídia não suportado:** `"MIME type não suportado: <tipo>"` (por exemplo, `image/webp`; ou `ausente` quando não há tipo; aceitos: imagem JPEG e PNG; vídeo MP4, 3GP e 3GPP)
- **Outros motivos de validação do carrossel:** `"Id, nome e idioma do template são obrigatórios"`, `"Token do canal é obrigatório"`, `"URL de mídia inválida"`, `"Card sem URL de mídia"`, `"Tipo de mídia não suportado: <tipo>"`, `"Falha ao obter o media ID"`, `"O carrossel deve possuir entre 2 e 10 cards"`, `"O conteúdo não corresponde ao template informado"`, `"O template aprovado não possui carrossel"`, `"A quantidade de cards não corresponde ao template aprovado"`, `"Valores do BODY principal não correspondem ao template aprovado"`, `"Card N inválido"`, `"Card N sem URL de mídia"`, `"Mídia do card N não corresponde ao template aprovado"`, `"BODY dinâmico não suportado no card N"`, `"Botões do card N não correspondem ao template aprovado"`, `"Botão N inválido no card N"`, `"URL dinâmica não suportada no card N"`, `"URL do botão N não corresponde ao template aprovado"`, `"Telefone do botão N não corresponde ao template aprovado"`.
- **Erro da Meta ao consultar o template:** aparece com código da Meta no formato `(<código> <tipo>) <detalhe>` (como o código `100`, traduzido na tela).
- **Outro erro inesperado:** `"Falha interna ao enviar a mensagem"`.

## Todas as mensagens falharam

Se todas as mensagens de uma campanha pelo **WhatsApp oficial** falharem, passe o mouse sobre o número do cartão **Falhas** (**Falhas por motivo**) ou sobre a coluna **Detalhes** de uma das falhas para ver o código retornado pela Meta em **Código da Meta**:

- **Código `131042`:** indica pendência de pagamento na conta do WhatsApp Business na Meta. Atualize ou cadastre outra forma de pagamento no WhatsApp Manager; em alguns casos, pode ser preciso aguardar a Meta liberar o novo método antes de reenviar. Veja também [Requisitos para ter uma API oficial](/docs/canais/requisitos-para-se-ter-uma-api-oficial) e [Problemas ao conectar ou enviar pelo WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/problemas-comuns).

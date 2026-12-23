---
title: "Templates: status, sincronizar com a Meta, exclusão pendente e cabeçalho de mídia"
description: Regras dos templates e carrosséis do WhatsApp oficial na Kinbox, com todos os status, limites, mensagens de erro, notificações e sincronização com a Meta.
keywords: [status do template, rascunho, pendente, submetido, em recurso, sinalizado pela meta, exclusão pendente, permissão de exclusão pendente, recusado pausado ou desativado, código para suporte, detalhes para o suporte, erros da meta, último envio para a meta falhou, sincronizar meta, limite de caracteres, botões do template, copiar código, mídia do cabeçalho, necessário escolher um anexo, "131053", authentication não suportado, rascunho de template inválido, variáveis coladas, variáveis demais, carrossel limites, notificação de template]
publico: llm
tipo: referencia
fontes:
  - lacuna suporte-02-09
  - lacuna suporte-02-15
  - lacuna suporte-02-20
  - KIN-7664
  - KIN-7668
  - KIN-7670
  - KIN-7678
  - KIN-7679
  - kinboxapp/kinbox-web#846
  - kinboxapp/kinbox-api-v2#476
  - web:src/pages/settings/whatsappApi/sections/TemplatesListSection.tsx
  - web:src/pages/settings/whatsappApi/sections/TemplateBuilder.tsx
  - web:src/pages/settings/whatsappApi/sections/templateBuilder/TemplateInfoPanel.tsx
  - web:src/pages/settings/whatsappApi/sections/templateBuilder/TemplateContentPanel.tsx
  - web:src/pages/settings/whatsappApi/sections/templateBuilder/fields/StandardButtonsEditor.tsx
  - web:src/pages/settings/whatsappApi/hooks/domains/useWhatsappTemplates.ts
  - web:src/pages/settings/whatsappApi/helpers/templates.ts
  - web:src/pages/settings/whatsappApi/helpers/templateVariables.ts
  - web:src/pages/settings/whatsappApi/helpers/apiErrors.tsx
  - web:src/pages/settings/whatsappApi/sections/CarouselListSection.tsx
  - web:src/pages/settings/whatsappApi/sections/CarouselBuilder.tsx
  - web:src/pages/settings/whatsappApi/helpers/carousels.ts
  - web:src/pages/settings/whatsappApi/components/WhatsappMediaUploadField.tsx
  - api:src/modules/whatsapp-api/services/templates/whatsapp-templates.service.ts
  - api:src/modules/whatsapp-api/services/carousel/whatsapp-carousels.service.ts
  - api:src/modules/whatsapp-api/services/core/whatsapp-api-notifications.service.ts
  - api:src/modules/whatsapp-api/utils/meta-graph-error.mapper.ts
  - api:src/modules/whatsapp-api/utils/template-variables.ts
  - KIN-8295
  - kinboxapp/kinbox-web#1204
  - kinboxapp/kinbox-api-v2#808
  - KIN-8275
  - kinboxapp/kinbox-web#1190
  - kinboxapp/kinbox-api-v2#793
codigo:
  - web:src/pages/settings/whatsappApi/sections/TemplatesListSection.tsx
  - web:src/pages/settings/whatsappApi/sections/TemplateBuilder.tsx
  - web:src/pages/settings/whatsappApi/sections/templateBuilder/**
  - web:src/pages/settings/whatsappApi/hooks/domains/useWhatsappTemplates.ts
  - web:src/pages/settings/whatsappApi/helpers/templates.ts
  - web:src/pages/settings/whatsappApi/helpers/templateButtons.ts
  - web:src/pages/settings/whatsappApi/helpers/templateVariables.ts
  - web:src/pages/settings/whatsappApi/helpers/apiErrors.tsx
  - web:src/pages/settings/whatsappApi/sections/CarouselListSection.tsx
  - web:src/pages/settings/whatsappApi/sections/CarouselBuilder.tsx
  - web:src/pages/settings/whatsappApi/helpers/carousels.ts
  - web:src/pages/settings/whatsappApi/hooks/domains/useWhatsappCarousels.ts
  - web:src/components-old/header/NotificationDropItem.tsx
  - api:src/modules/whatsapp-api/services/templates/whatsapp-templates.service.ts
  - api:src/modules/whatsapp-api/dto/whatsapp-template-draft.zod.ts
  - api:src/modules/whatsapp-api/utils/meta-graph-error.mapper.ts
  - api:src/modules/whatsapp-api/utils/template-variables.ts
  - api:src/modules/whatsapp-api/services/carousel/**
  - api:src/modules/whatsapp-api/dto/whatsapp-carousel-draft.zod.ts
  - api:src/modules/whatsapp-api/services/core/whatsapp-api-notifications.service.ts
verificado_em: 2026-11-30
---

Regras e mensagens dos templates e carrosséis do WhatsApp oficial. Os passos estão em [Criar um template e enviar para aprovação](/docs/canais/criar-templates-dentro-do-kinbox), [Criar um carrossel](/docs/canais/criar-carrossel-dentro-do-kinbox) e [Meu template foi rejeitado, pausado ou desativado](/docs/canais/whatsapp/whatsapp-templates/template-rejeitado).

## Tabela completa de status do template

A coluna **Status** exibe o status informado pela Meta quando ele existe; caso contrário, exibe o status local da Kinbox.

| Status na tela | Significado | Bloqueia edição? |
| --- | --- | --- |
| **Rascunho** | Salvo apenas na Kinbox, ainda não enviado à Meta. | Não |
| **Submetido** | Enviado e em análise na Meta. | Sim |
| **Pendente** | Em análise na Meta. | Sim |
| **Aprovado** | Aprovado pela Meta e liberado para envio. | Não |
| **Rejeitado** | Recusado pela Meta; texto em vermelho com ícone de informação (tooltip com motivo e recomendação) e motivo logo abaixo. Os seis motivos conhecidos vêm traduzidos para pt-BR (se for `NONE` ou vazio, não aparece linha abaixo do status e o banner mostra `"A Meta não informou o motivo"`). | Não |
| **Pausado** | Pausado pela Meta por qualidade baixa; texto em laranja com ícone de informação (tooltip com motivo e recomendação). | Não |
| **Desativado** | Desativado pela Meta por qualidade baixa; texto em laranja com ícone de informação (tooltip com motivo e recomendação) e não pode mais ser enviado. | Não |
| **Em recurso** | Em análise de contestação na Meta (a Kinbox não tem botão para abrir recurso). | Sim |
| **Sinalizado pela Meta** | Sinalizado pela Meta (estado de análise). | Sim |
| **Exclusão pendente** | Exclusão em andamento na Meta. | Sim |
| **Credenciais pendentes** | Pendência técnica de credenciais do canal oficial. | Não |
| **Sincronizado** | Rótulo técnico raro de sincronização. | Não |
| **Desconhecido** | Rótulo técnico raro quando o estado não é reconhecido. | Não |

Na lista de **Templates** (apenas **WhatsApp oficial**; exige permissão **Gerenciar Canais** ou proprietário), o filtro **Recusado, pausado ou desativado** reúne os templates nesses três status. Um template cuja última edição falhou no envio mostra **Último envio falhou** na lista (o motivo aparece ao passar o mouse); quando há edição salva que ainda não foi enviada para a Meta, a lista mostra **Alterações não enviadas**.

Quando um template está em estado de análise (**Submetido**, **Pendente**, **Em recurso**, **Sinalizado pela Meta** ou **Exclusão pendente**), o editor exibe o aviso **Template em análise pela Meta** ("Este template está bloqueado até a Meta concluir a análise. Após um status final, você poderá editá-lo e enviá-lo novamente.") e não exibe os banners de status nem o banner do último erro. Você não pode editar o template enquanto ele estiver em análise.

### Banners de status e motivos traduzidos (apenas WhatsApp oficial)

- **Recusado (banner vermelho):** título **A Meta recusou este template**, descrição `"Motivo: {{reason}}."`, recomendação `"Ajuste o conteúdo e envie novamente para aprovação."`.
- **Pausado (banner laranja):** título **A Meta pausou este template**, descrição padrão sem motivo da Meta `"Pausa automática por baixa qualidade (muitos bloqueios ou denúncias dos contatos)."`, recomendação `"Revise o conteúdo e o público de envio. A Meta reativa o template automaticamente depois do período de pausa."`.
- **Desativado (banner vermelho):** título **A Meta desativou este template**, descrição `"O template foi desativado por baixa qualidade em {{date}} e não pode mais ser enviado."` (ou sem data: `"O template foi desativado por baixa qualidade e não pode mais ser enviado."`), recomendação `"Crie um novo template com o conteúdo revisado."`.
- **Origem dos motivos e idioma:** o motivo da pausa e da desativação (título, descrição e data) chega apenas pelos eventos automáticos da Meta; o **Sincronizar Meta** manual traz apenas o motivo da recusa. Texto livre enviado pela Meta em inglês (título/descrição da pausa e recomendação da recusa) só é exibido com a interface em inglês; em pt-BR aparece a frase padrão.
- **Motivos de recusa traduzidos:**

| Código da Meta | Texto em pt-BR |
| --- | --- |
| `ABUSIVE_CONTENT` | Conteúdo abusivo ou que viola as políticas da Meta |
| `INCORRECT_CATEGORY` | Categoria incorreta para o conteúdo do template |
| `INVALID_FORMAT` | Formato inválido (variáveis, formatação ou estrutura) |
| `PROMOTIONAL` | Conteúdo promocional em categoria que não permite |
| `SCAM` | Conteúdo identificado como golpe |
| `TAG_CONTENT_MISMATCH` | O conteúdo não corresponde à categoria/idioma informado |
| `NONE` ou vazio | A Meta não informou o motivo |

Qualquer outro texto de recusa passa como a Meta enviou.

## Sincronização e atualização de status com a Meta

- **Atualização automática por eventos da Meta**: mudanças de status, categoria e qualidade são aplicadas automaticamente pela Kinbox assim que a Meta notifica.
- **Reconsulta periódica**: a cada **15 minutos**, a Kinbox consulta na Meta os templates em análise enviados nos últimos **30 dias**.
- **Ao abrir a área**: abrir **WhatsApp API** ou a lista **Templates** dispara uma sincronização com a Meta.
- **Sincronizar Meta** (menu de três pontos acima da tabela, na aba **Templates** de **WhatsApp API**): sincroniza manualmente e traz inclusive templates criados direto na Meta, de qualquer status, categoria e idioma. Se um template foi apagado na Meta, pode sumir da lista depois da sincronização. Sem canal oficial com acesso válido, a sincronização é ignorada.
- **Mensagens da sincronização na tela**:
  - `"Sync de templates concluído: {{templates}} template(s) em {{channels}} canal(is)."`
  - `"Sync de templates parcial: ..."`
  - `"Sync de templates falhou em {{channels}} canal(is)."`

## Notificações no sino

Mudanças feitas pela Meta em templates (incluindo **Template + Flow** e **Template + Carrossel**) geram notificações no sino do cabeçalho para **todos os membros ativos** do workspace. Flows e carrosséis avulsos não geram notificações. Clicar na notificação leva ao template correspondente.

| Rótulo | Mensagem exibida | Quando dispara |
| --- | --- | --- |
| **Template aprovado:** | `"A Meta aprovou o template"` + nome | Template muda para aprovado (voltar de **Sinalizado pela Meta** para **Aprovado** não notifica como nova aprovação). |
| **Template recusado:** | `"A Meta recusou o template"` + nome (+ `" — "` + motivo traduzido) | Template muda para rejeitado. |
| **Template pausado:** | `"A Meta pausou por qualidade baixa o template"` + nome (+ `" — "` `"primeira pausa, por 3 horas"`, `"segunda pausa, por 6 horas"` ou `"pausa por limite de envios"`) | Template muda para pausado. |
| **Template desativado:** | `"A Meta desativou o template"` + nome (+ `" — em {{date}}"`) | Template muda para desativado. |
| **Qualidade do template:** | `"A qualidade caiu no template"` + nome | Qualidade cai para baixa/vermelha. A nota de qualidade não aparece na lista nem no editor, apenas nesta notificação. |
| **Categoria alterada:** | `"A Meta mudou a categoria do template"` + nome | Meta altera a categoria do template; a coluna **Categoria** é atualizada automaticamente. |

Reimportar um template que já estava em estado final não gera notificação.

## Limites de templates

| Item | Limite / regra |
| --- | --- |
| **Nome do template** | Até 512 caracteres; apenas `a-z`, `0-9` e `_` (sem espaços ou acentos). Mensagem de erro: `"use apenas minúsculas, números e underscore (sem espaços)"`. |
| **Corpo da mensagem** | 1 a 1024 caracteres. |
| **Cabeçalho de texto** | Até 60 caracteres; no máximo 1 variável; sem formatação (`*`, `_`, `~` ou crase), sem quebra de linha, sem emoji e sem `©`, `®` ou `™` (variáveis são ignoradas na checagem de formatação). Não convive com cabeçalho de mídia. |
| **Rodapé** | Até 60 caracteres. |
| **Botões** | Até 10 botões por template (acima de 3, aparecem em lista no WhatsApp). |
| **Texto do botão** | Até 25 caracteres. |
| **Amostra do código da oferta** | Até 15 caracteres; valor real sem chaves. |
| **Cabeçalho de imagem** | JPG ou PNG, até 5 MB. |
| **Cabeçalho de vídeo** | MP4, até 16 MB. |
| **Cabeçalho de documento** | PDF, até 100 MB. |

### Categorias e idiomas

- Categorias no editor: **Marketing** (padrão), **Utility**, **Authentication**. Na lista aparecem como **Marketing**, **Utility** e **Autenticação**.
- Idiomas no editor: **Português (Brasil)** (padrão), **English (US)** e **Español**.

## Regras de conteúdo, variáveis e mensagens exatas

Valem antes de enviar para templates **padrão** e **com Flow** (no carrossel, as regras de cabeçalho e corpo também se aplicam, exceto a de variáveis demais nos cards). Rascunhos gerados pelo Copiloto passam pela mesma validação.

- Apenas variáveis numéricas (`{{1}}`, `{{2}}`...) são aceitas. Digitar uma variável com nome (como `{{name}}`) no cabeçalho ou no corpo do template, no corpo do carrossel ou no título e na descrição de um card mostra `"Use somente variáveis numéricas, como {{1}} e {{2}}."` durante a digitação; com esse erro, o template não é salvo nem enviado para a Meta (nem pelo menu da lista).
- **Variável no início ou no fim:** bloqueada inclusive quando seguida ou precedida apenas por pontuação ou emoji (por exemplo, `Seu código é {{1}}.`).
- **Variáveis demais para o tamanho do texto:** regra da Kinbox (não é um limite publicado pela Meta) que exige pelo menos `2 palavras por variável + 1` de texto fixo no corpo do template (não vale para os cards do carrossel).
- No editor, os erros do corpo aparecem em vermelho abaixo do campo enquanto você digita; após tentar enviar, a lista completa de erros de validação aparece também no aviso.
- Mensagens exatas de validação:
  - `"O cabeçalho não pode ter formatação (*, _, ~ ou `)."`
  - `"O cabeçalho não pode ter quebra de linha."`
  - `"O cabeçalho não pode ter emoji."`
  - `"O cabeçalho não pode ter símbolos como ©, ® ou ™."`
  - `"As variáveis não podem estar no início ou no fim do corpo da mensagem."`
  - `"Coloque um texto entre as variáveis; elas não podem ficar uma ao lado da outra."`
  - `"O template tem variáveis demais para o tamanho do texto. Escreva mais texto ou use menos variáveis."`
  - `"Adicione texto de amostra para {{1}}."`
  - `"O cabeçalho pode ter no máximo uma variável."`
  - `"O cabeçalho pode ter no máximo 60 caracteres."`
  - `"O corpo pode ter no máximo 1024 caracteres."`
  - `"Use somente variáveis numéricas, como {{1}} e {{2}}."`

## Regras de botões e mensagens exatas

- Tipos criáveis em **Adicionar botão**: **Personalizado** (resposta rápida), **Acessar o site** (URL estática ou dinâmica) e **Copiar código da oferta**. Em workspaces com ligações em teste, também pode aparecer **Pedir permissão para ligar**.
- **Acessar o site**: com **Tipo de URL** = **Estático**, a URL não pode ter variável. Com **Tipo de URL** = **Dinâmico**, a **URL do site** precisa terminar com uma única variável (`{{1}}`, por exemplo `https://www.exemplo.com/{{1}}`), e o campo **Exemplo da variável** é obrigatório com só o valor que entra no lugar de `{{1}}` (por exemplo, `pedido-123`); se a pessoa colar a URL completa, a Kinbox guarda só o trecho final.
- Tipos **Ligar no WhatsApp** (com campo **Ativo por** de 7, 15 ou 30 dias) e **Ligar** (telefone) existem apenas para exibir templates importados que já possuíam esses botões; não aparecem em **Adicionar botão**.
- Mensagens exatas de validação:
  - `"Use no máximo um botão de copiar código da oferta."`
  - `"Use no máximo 2 botões de link (URL)."`
  - `"Use no máximo 1 botão de telefone."`
  - `"Os botões de resposta rápida devem ficar juntos, antes ou depois dos demais botões."`
  - `"Botão de copiar código da oferta exige categoria MARKETING."`
  - `"Botão {{index}}: o texto pode ter no máximo {{max}} caracteres."`
  - `"A amostra do código da oferta deve ser um valor real, como SAVE20, sem {{variável}}."`
  - `"Botão {{index}} (URL): para usar {{1}}, escolha o tipo de URL Dinâmico."`
  - `"Botão {{index}} (URL): a URL dinâmica precisa terminar com uma única variável {{1}}."`
  - `"Botão {{index}} (URL) precisa de um exemplo real para a variável {{1}}."`

## Cabeçalho de mídia e mensagens exatas

- Quando **Amostra de mídia · Opcional** está em **Imagem**, **Vídeo** ou **Documento**, o arquivo de exemplo é obrigatório para solicitar aprovação (mesmo que o rótulo mostre "Opcional").
- Ao editar um template que já foi para a Meta, a Kinbox reaproveita a mídia de exemplo salva na Meta. Se ela não estiver mais disponível, é preciso enviar o arquivo do cabeçalho de novo.
- Mensagens exatas:
  - `"Envie a mídia do cabeçalho antes de solicitar aprovação."`
  - `"Formato não permitido. Use JPG ou PNG."` / `"Imagem deve ter no máximo 5 MB."`
  - `"Formato não permitido. Use MP4."` / `"Vídeo deve ter no máximo 16 MB."`
  - `"Formato não permitido. Use PDF."` / `"Documento deve ter no máximo 100 MB."`

### Mídia ao enviar um template pela conversa

Apenas no **WhatsApp oficial**:

- Ao enviar um template com cabeçalho de imagem, vídeo ou documento pela janela **Enviar mensagem**, é obrigatório anexar o arquivo clicando em **Anexar**; sem anexo aparece `"Necessário escolher um anexo"`. Essa janela não valida formato nem tamanho antes do disparo — sem arquivo aceito pela Meta, a entrega falha na bolha da conversa com o motivo original da Meta (na API pública, o código `131053` é traduzido como `"A Meta não conseguiu processar a mídia. Confira o formato e o tamanho do arquivo."`).
- Em conversas de WhatsApp (oficial e por QR Code), imagens que não são JPEG são convertidas para JPEG pelo anexo da conversa (qualidade 0,85, fundo branco, até 1.600 px de largura). No canal oficial, imagem e vídeo vão para a Meta sem conferência prévia de tamanho na Kinbox. Para detalhes completos por tipo de arquivo, veja a FAQ "Quais formatos e tamanhos de imagem, vídeo e áudio o WhatsApp oficial aceita (erro de mídia)?".

## Mensagens de validação do editor

Resumo das validações locais do editor de templates do **WhatsApp oficial** (exige permissão **Gerenciar Canais** ou ser proprietário do workspace). Quando o rascunho tem conteúdo inválido (erro 400), a Kinbox responde `"Rascunho de template inválido"` ou `"Template inválido para submissão"` com a lista de erros, e a tela mostra o primeiro.

| Regra | Mensagem exata na tela |
| --- | --- |
| Limite de caracteres (corpo, cabeçalho, botão) | `"O corpo pode ter no máximo 1024 caracteres."`, `"O cabeçalho pode ter no máximo 60 caracteres."`, `"Botão {{index}}: o texto pode ter no máximo {{max}} caracteres."` (máximo 25 no botão; nome até 512; rodapé até 60) |
| Cabeçalho de texto com formatação ou excesso de variáveis | `"O cabeçalho não pode ter formatação (*, _, ~ ou `)."` (também recusa quebra de linha, emoji e `©`, `®`, `™`), `"O cabeçalho pode ter no máximo uma variável."` (o corpo não bloqueia formatação com asterisco) |
| Posição, espaçamento, proporção e amostra de variáveis | `"As variáveis não podem estar no início ou no fim do corpo da mensagem."`, `"Coloque um texto entre as variáveis; elas não podem ficar uma ao lado da outra."`, `"O template tem variáveis demais para o tamanho do texto. Escreva mais texto ou use menos variáveis."`, `"Adicione texto de amostra para {{variable}}."` |
| Variáveis com nome (`{{name}}`) | `"Use somente variáveis numéricas, como {{1}} e {{2}}."` (aparece durante a digitação no cabeçalho e no corpo e impede salvar ou enviar o template, inclusive pelo menu da lista; nos cards do carrossel aparece como `"Card 2: Use somente variáveis numéricas, como {{1}} e {{2}}."`) |
| Regras de botões (até 10 no total) | `"Use no máximo um botão de copiar código da oferta."`, `"Use no máximo 2 botões de link (URL)."`, `"Use no máximo 1 botão de telefone."`, `"Os botões de resposta rápida devem ficar juntos, antes ou depois dos demais botões."`, `"Botão de copiar código da oferta exige categoria MARKETING."`, `"Botão {{index}} (URL): para usar {{1}}, escolha o tipo de URL Dinâmico."`, `"Botão {{index}} (URL): a URL dinâmica precisa terminar com uma única variável {{1}}."`, `"Botão {{index}} (URL) precisa de um exemplo real para a variável {{1}}."` |
| Categoria **Authentication** no criador assistido | `"Templates de AUTHENTICATION ainda não são suportados pelo criador assistido. Use MARKETING ou UTILITY."` |
| Rascunho ou submissão com erro 400 | `"Rascunho de template inválido"` ou `"Template inválido para submissão"` (acompanhado do primeiro erro de validação) |

Para erros devolvidos pela Meta após o envio (como nome duplicado, limite de caracteres na Meta, formato de cabeçalho/rodapé ou acesso expirado), veja a tabela em **Erros da Meta (mensagens exatas e Detalhes para o suporte)** abaixo.

## Edição, envio e exclusão (mensagens exatas)

- **Edição de template que já foi para a Meta**: **Salvar** grava apenas na Kinbox, exibe **Alterações locais não enviadas** ("Estas alterações ainda não foram publicadas na Meta. Envie a atualização quando estiver pronto.") no editor e mostra **Alterações não enviadas** na lista de templates. O envio à Meta acontece somente ao clicar em **Enviar atualização para a Meta** (confirmação: `"Enviar as alterações de \"{{name}}\" para a Meta?"`; sucesso: `"Atualização enviada à Meta. Acompanhe a análise aqui."`), retornando o template para **Pendente**.
- **Salvar e submeter**:
  - `"Rascunho do template criado."`
  - `"Rascunho salvo."`
  - `"Template atualizado."`
  - `"Erro ao salvar template."`
  - `"Template enviado à Meta. Acompanhe a aprovação aqui."`
  - `"Falha ao submeter o template."`
  - `"Template em análise pela Meta. Aguarde a Meta concluir a análise para editar ou reenviar."`
  - `"Template inválido para submissão"`
  - `"Submissão ignorada pela Meta: {{reason}}."`
- **Exclusão**:
  - Confirmação: `"Tem certeza que deseja excluir o template {{name}}?"`; sucesso: `"Template excluído."`. Se o template já foi enviado à Meta, a exclusão apaga o modelo também na Meta e não pode ser desfeita.
  - **Exclusão pendente** (coluna **Status**): indica exclusão em andamento na Meta e bloqueia o template.
  - **Permissão de exclusão pendente** (aviso amarelo no topo da lista): indica que o canal oficial não tem permissão na Meta para excluir templates; a solução é reconectar o canal oficial pela janela da Meta.
  - Quando a Meta recusa a exclusão: `"A Meta negou a exclusão. Reconecte o canal WhatsApp e confira as permissões da WABA no Business Manager."`

## Erros da Meta (mensagens exatas e Detalhes para o suporte)

Válido apenas para o **WhatsApp oficial**. Quando a Meta recusa uma ação (salvar, enviar para aprovação, excluir ou enviar mídia de template, e também publicar, alterar status, sincronizar ou testar Data Exchange de Flow), a Kinbox exibe um único aviso com a mensagem em português e **Detalhes para o suporte** com o botão **copiar** (`"Detalhes para o suporte copiados."`) — nos avisos de erro, esse bloco aparece apenas em erros devolvidos pela Meta. O botão **copiar** copia um texto com o workspace, a data, o motivo, o código do erro e o erro original da Meta (com o código da Meta, quando houver). O aviso permanece na tela por 10 segundos quando traz lista de validação ou detalhes para o suporte (6 segundos sem detalhes).

No editor do template (exceto quando o template está em análise), um envio que falhou também fica salvo no banner **O último envio para a Meta falhou**, mostrando a mensagem no idioma atual da tela, a data (`"Em {{date}}"`) e **Detalhes para o suporte** com o botão **copiar**. O banner some assim que um envio posterior é concluído com sucesso, e na lista de templates esse erro aparece como **Último envio falhou** (com o motivo ao passar o mouse). Em Flows, não há banner nem coluna de motivo na tela — apenas o aviso de erro com a mensagem e **Detalhes para o suporte**.

Com a interface em pt-BR, o texto cru em inglês da Meta não é mostrado (apenas com a interface em inglês o detalhe original da Meta entra na mensagem).

| Situação | Código | Mensagem exata (pt-BR) |
| --- | --- | --- |
| Nome e idioma já existem na Meta | `META_TEMPLATE_DUPLICATE` | Já existe um template com este nome e idioma na Meta. Use outro nome ou outro idioma. |
| Template com esse nome está sendo excluído | `META_TEMPLATE_BEING_DELETED` | Um template com este nome e idioma está sendo excluído na Meta. Use outro nome ou aguarde a exclusão terminar. |
| Variável no início ou fim do corpo (recusa da Meta) | `META_TEMPLATE_VARIABLE_POSITION` | As variáveis não podem estar no início ou no fim do corpo da mensagem. Adicione um texto antes e depois delas. |
| Variáveis demais (recusa da Meta) | `META_TEMPLATE_TOO_MANY_VARIABLES` | O template tem variáveis demais para o tamanho do texto. Escreva mais texto ou use menos variáveis. |
| Campo passou do limite | `META_TEMPLATE_FIELD_TOO_LONG` | Um campo do template passou do limite de caracteres da Meta (corpo 1.024, cabeçalho 60, rodapé 60, botão 25). |
| Formato do cabeçalho | `META_TEMPLATE_HEADER_FORMAT` | A Meta não aceitou o formato do cabeçalho. Use texto simples, sem formatação nem emoji, e no máximo uma variável fora das pontas. |
| Formato do corpo | `META_TEMPLATE_BODY_FORMAT` | A Meta não aceitou o formato do corpo. Confira se as variáveis estão em ordem (`{{1}}`, `{{2}}`…) e se as chaves estão fechadas. |
| Rodapé | `META_TEMPLATE_FOOTER_FORMAT` | A Meta não aceitou o rodapé. Use texto simples, sem variáveis, com até 60 caracteres. |
| Outra recusa de conteúdo na criação/edição | `META_TEMPLATE_CONTENT_INVALID` | A Meta recusou o conteúdo do template. Revise o texto, as variáveis e a formatação. |
| Parâmetro inválido | `META_INVALID_PARAMETER` | A Meta recusou os dados enviados. |
| Dados inválidos genéricos | `META_GENERIC_USER_ERROR` | A Meta recusou a requisição por um problema nos dados enviados. Revise as informações e tente novamente. |
| Token expirado ou removido | `META_TOKEN_INVALID` | O acesso do Kinbox à conta da Meta expirou ou foi removido. Reconecte o canal do WhatsApp em Configurações > Canais. |
| Sem permissão | `META_PERMISSION_DENIED` | O Kinbox não tem permissão para esta ação na conta da Meta. Reconecte o canal do WhatsApp e conceda todas as permissões. |
| Limite de requisições | `META_RATE_LIMITED` | A Meta limitou as requisições deste número por alguns minutos. Tente novamente mais tarde. |
| Bloqueio por política | `META_POLICY_BLOCKED` | A Meta bloqueou temporariamente esta ação por violação de política. Verifique a qualidade da conta no WhatsApp Manager. |
| Meta instável / sem resposta | `META_UNAVAILABLE` | A Meta está instável no momento. Tente novamente em alguns minutos. (sem resposta a tempo: `"A Meta não respondeu a tempo. Tente novamente em alguns minutos."`) |
| Recurso não encontrado | `META_OBJECT_NOT_FOUND` | O recurso não foi encontrado na Meta ou o Kinbox não tem acesso a ele. |
| Erro desconhecido | `META_GRAPH_ERROR` | A Meta retornou um erro inesperado. Tente novamente. |
| Registro do número recusado | `META_PHONE_REGISTRATION_ERROR` | A Meta recusou o registro do número no WhatsApp. Confira o número e o PIN de verificação em duas etapas no WhatsApp Manager. |
| Mídia do cabeçalho recusada pela Meta | `META_MEDIA_UPLOAD_FAILED` | A Meta não aceitou o arquivo de mídia. Confira o formato e o tamanho do arquivo. |
| Canal sem acesso ao app no upload de mídia | `META_UPLOAD_APP_NOT_ACCESSIBLE` | Não foi possível enviar a mídia para a Meta: este canal não tem acesso ao app do Kinbox. Reconecte o canal do WhatsApp. |

Mensagens de fallback quando a resposta não traz texto próprio: `"Não foi possível salvar o template."`, `"Não foi possível enviar a mídia do cabeçalho para a Meta."`, `"Falha ao submeter o template."`, `"Erro ao salvar template."`, `"Não foi possível excluir o template."`, `"Não foi possível alterar o status do flow."`, `"Não foi possível publicar o Flow."`, `"Sync de {{label}} falhou."`, `"Falha ao testar Data Exchange."`.

## Template + Flow

- Não possui painel **Estrutura de botões**: o botão é configurado pelo campo **Texto do botão** (até 25 caracteres, valor sugerido `"Abrir flow"`).
- Mensagem de erro sem texto do botão: `"Informe o CTA do flow"`.

## Carrossel

- **Status locais**: **Válido**, **Incompleto**, **Vinculado a template**.
- **Categoria**: **Template + Carrossel** é sempre **Marketing** (campo travado).
- **Vínculo**: cada carrossel pode ser vinculado a apenas um template e ambos precisam usar o mesmo canal oficial.
- **Editar carrossel vinculado**: salvar um carrossel **Vinculado a template** devolve o template para rascunho local, mas a lista de templates pode continuar exibindo **Aprovado** (pois prioriza o status da Meta). Para enviar as alterações à Meta, abra o template no editor e clique em **Enviar atualização para a Meta**.
- **Trocar canal do carrossel**: desfaz o vínculo com o template e remove as mídias já enviadas para a Meta, exigindo novo upload.
- **Excluir carrossel**: exclui apenas o rascunho local (`"Carrossel excluído."`) e não altera o template nem a Meta.
- **Coluna Tipo**: exibe o texto fixo em inglês `"Media card carousel"`.
- **Variáveis no carrossel**: o corpo do carrossel segue as mesmas regras do template padrão (numéricas, amostra obrigatória, não podem estar no início nem no fim). Tanto no corpo quanto no título e na descrição de cada card, digitar uma variável com nome (como `{{name}}`) mostra `"Use somente variáveis numéricas, como {{1}} e {{2}}."` (nos cards, com o número do card, como `"Card 2: Use somente variáveis numéricas, como {{1}} e {{2}}."`). O carrossel ainda pode ser salvo como **Incompleto** com esse erro, mas não serve para criar o template.
- **Mídia dos cards**: imagem JPG ou PNG até 5 MB; vídeo MP4 até 16 MB; falha no envio exibe `"Não foi possível enviar a mídia."`.
- **Botões**: até 2 botões (**Resposta rápida** ou **Acessar site**), repetidos em tipo, ordem e texto em todos os cards. A URL do botão **Acessar site** não pode ter variável. O tipo **Ligar** (telefone) aparece apenas em carrosséis antigos que já o possuíam.
- **Mensagens exatas de validação do carrossel**:
  - `"Use somente variáveis numéricas, como {{1}} e {{2}}."`
  - `"Card {{index}}: Use somente variáveis numéricas, como {{1}} e {{2}}."`
  - `"Informe o nome do carrossel."`
  - `"Nome do carrossel: use no máximo {{max}} caracteres."` (máximo 512)
  - `"Informe o corpo da mensagem."`
  - `"Selecione o canal WhatsApp do carrossel."`
  - `"Carrossel precisa ter entre 2 e 10 cards."`
  - `"Use no máximo 2 botões por card."`
  - `"Botão {{index}}: informe o texto."`
  - `"Card {{index}}: informe a mídia."`
  - `"Card {{index}}: informe o título."`
  - `"Card {{index}}: título deve ter no máximo {{max}} caracteres."` (máximo 120)
  - `"Card {{index}}: descrição deve ter no máximo {{max}} caracteres."` (máximo 160)
  - `"Card {{index}}: informe a URL do botão {{button}}."`
  - `"Card {{index}}: a URL do botão {{button}} não pode ter variável no carrossel."`
- **Mensagens exatas ao vincular carrossel no template**:
  - `"Selecione um carrossel"`
  - `"Selecione um rascunho de carrossel."`
  - `"O template deve usar o mesmo canal do carrossel."`
  - `"O template e o carrossel precisam usar o mesmo canal WhatsApp."`
  - `"Este carrossel já está vinculado a outro template."`

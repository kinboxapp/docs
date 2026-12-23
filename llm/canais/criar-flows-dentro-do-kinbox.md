---
title: "WhatsApp Flows: regras e limites do editor"
description: Limites, status, mensagens de erro e regras de publicação, requisição e resposta dos WhatsApp Flows na Kinbox.
keywords: [flow inválido, limite de componentes, publicar flow erro, nome do flow duplicado, flow descontinuado, pendente credenciais, requisição flow, teste da requisição, importar json, exportar json, resposta do flow, flow token, imagem 1 mb, data exchange, bodyTemplate, custom_json, responseMapping, routeMode, conditions, variáveis json flow]
publico: llm
tipo: referencia
fontes:
  - KIN-7952
  - kinboxapp/kinbox-web#1027
  - kinboxapp/kinbox-api-v2#659
  - KIN-7985
  - lacuna 6b0e2ad27b8f44290f8937d7
  - web:src/pages/settings/whatsappApi/sections/FlowsSection.tsx
  - web:src/pages/settings/whatsappApi/sections/FlowCreateSection.tsx
  - web:src/pages/settings/whatsappApi/flow/WhatsappFlowEditor.tsx
  - web:src/pages/settings/whatsappApi/flow/WhatsappNodeForm.tsx
  - web:src/pages/settings/whatsappApi/flow/WhatsappDataExchangeModal.tsx
  - web:src/pages/settings/whatsappApi/hooks/domains/useWhatsappFlows.ts
  - web:src/pages/settings/whatsappApi/helpers/flowValidationRules.ts
  - web:src/pages/inbox/MessageContent.tsx
  - api:src/modules/whatsapp-api/dto/flows.dto.ts
  - api:src/modules/whatsapp-api/schemas/flow/whatsapp-flow-data-exchange-config.schema.ts
  - api:src/modules/whatsapp-api/services/flow/whatsapp-flow-data-exchange.service.ts
  - api:src/modules/whatsapp-api/services/flow/whatsapp-flow-publications.service.ts
  - api:src/modules/whatsapp-api/services/flow/whatsapp-flow-builder.service.ts
  - api-v0:server/controllers/WbaCloudController.js
  - KIN-8275
  - kinboxapp/kinbox-web#1190
  - kinboxapp/kinbox-api-v2#793
codigo:
  - web:src/pages/settings/whatsappApi/**
  - web:src/pages/inbox/MessageContent.tsx
  - api:src/modules/whatsapp-api/**
verificado_em: 2026-12-12
---

Regras, limites e mensagens dos WhatsApp Flows. Os passos estão em [Criar WhatsApp Flows (formulários no WhatsApp)](/docs/canais/criar-flows-dentro-do-kinbox).

## Estados (Status × Publicação Meta)

- **Status** (estado local na Kinbox): **Rascunho**, **Válido**, **Inválido**, **Publicado**, **Descontinuado**, **Pendente credenciais**, **Erro**.
  - Um Flow nasce **Rascunho**; ao salvar, passa para **Válido** ou **Inválido** conforme a validação automática (salvar com estrutura inválida não bloqueia a gravação; o bloqueio ocorre na publicação). Depois de publicado fica **Válido** na Kinbox e **Publicado** em **Publicação Meta**; ao descontinuar, ambos passam para **Descontinuado**.
  - Quando há mensagens de validação salvas para **Inválido** ou **Erro**, um ícone de informação vermelho aparece ao lado do rótulo na coluna **Status** e lista os motivos ao passar o mouse.
- **Publicação Meta**: **Não publicado**, **Rascunho**, **Publicado**, **Descontinuado**, **Limitado**, **Bloqueado**, **Pendente credenciais**, **Erro**. Mudanças remotas da Meta (como **Limitado** ou **Bloqueado**) são atualizadas automaticamente. Quando há motivo para mostrar em **Erro**, **Bloqueado** ou **Limitado**, um ícone de informação vermelho aparece ao lado do rótulo e exibe a lista de erros ao passar o mouse; sem erro salvo, exibe `"A Meta bloqueou o Flow. Veja a saúde do Flow no Gerenciador do WhatsApp."` em **Bloqueado** e `"A Meta limitou o envio do Flow. Veja a saúde do Flow no Gerenciador do WhatsApp."` em **Limitado**.
- **Lista de Flows**: filtros **Tudo**, **Ativos**, **Inativos** e **Publicados** (publicados na Meta); colunas **Nome**, **Canal** (clicar leva às configurações do canal), **Status**, **Publicação Meta** e **Última edição**; botão **Novo Flow**.
- **Menu de três pontos da linha** (varia com o estado): **Editar** (nome, categoria e canal; não aparece em Flow descontinuado), **Clonar** (sempre), **Publicar** (só com canal e ainda não publicado; sem canal aparece desabilitado), **Descontinuar** (só publicado), **Exportar JSON** (sempre) e **Excluir** (só não publicado e não descontinuado).
- **Ativos / Inativos**: Flows clonados nascem inativos e Flows descontinuados viram inativos; não há controle na tela para ativar ou desativar manualmente.
- **Descontinuado**: bloqueia edição, publicação e ativação (`"Flow descontinuado não pode ser editado, publicado ou ativado novamente."`). Restam apenas **Clonar** e **Exportar JSON**.
- **Excluir vs. Descontinuar**: apenas Flows não publicados podem ser excluídos (também apaga eventual rascunho na Meta e requisições salvas). Flows publicados precisam ser descontinuados (`"Flows publicados ou descontinuados não podem ser excluídos. Descontinue Flows publicados e mantenha o histórico sincronizado com a Meta."`); descontinuar rascunho pela API retorna `"Apenas Flows publicados na Meta podem ser descontinuados. Rascunhos devem ser excluídos."`.

## Componentes por grupo

| Grupo | Componentes e opções |
| --- | --- |
| **Enviar mensagem** | **Título grande**, **Título pequeno** (sem negrito ou itálico, aceitam emoji), **Legenda**, **Corpo** (negrito, itálico, tachado e emoji) e **Resposta da integração** (mostra um **Dado da integração** vindo de uma requisição da tela anterior). |
| **Mídia** | **Imagem**: **Enviar imagem** (JPG ou PNG até 1 MB) e **Altura** (padrão 180). |
| **Resposta em texto** | **Resposta curta**: **Formato** (Texto, Número, E-mail, Telefone, Senha, Código/senha curta), **Validação rápida**, **Mín. caracteres**/**Máx. caracteres** (menos em E-mail), **Regex** (Texto, Número, Senha, Código) e **Texto de ajuda**. **Parágrafo**: só **Texto de ajuda**. **Seletor de data**: **Data mínima**, **Data máxima**, **Texto de ajuda** e **Atualizar ao selecionar**. |
| **Seleção** | **Escolha única**, **Múltipla escolha**, **Lista suspensa**, **Aceitar** e **Chips**. **Origem das opções**: **Opções estáticas** (ID, Título, Descrição), **Dado da integração** ou **Faixa numérica** (não existe em Múltipla escolha). **Valor inicial fixo** e **Preencher com dado da integração**. **Mín. itens**/**Máx. itens** em Múltipla escolha e Chips. |
| **Uploads** | **Foto** (Origem: Câmera e galeria, Câmera ou Galeria; Tamanho máx. (KB); Mín./Máx. fotos) e **Documento** (Tamanho máx. (KB); Mín./Máx. docs; tipos de arquivo permitidos, ex. `application/pdf,image/png`). |
| **Avançado** | **Texto rico** (negrito, itálico, listas e links), **Link** (texto até 25; **Abrir URL** ou **Navegar** para outra tela) e **Lista de navegação**. |

- Campos que o contato preenche pedem **Nome técnico** e **Rótulo**; **Obrigatório** vem ligado. O **Nome técnico** é o que aparece em cada linha da **Resposta do Flow** na conversa.
- **Condições** em quase todos os componentes: **Visível quando** e **Habilitado quando**, com campo, operador (Igual, Diferente, Maior que, Menor que, Maior ou igual, Menor ou igual, Vazio, Preenchido, Contém, Quantidade igual/maior que/menor que) e valor.

## Limites do editor e da validação

| Item | Limite / regra |
| --- | --- |
| JSON do Flow | Até 10 MB |
| Componentes por tela | Até 50 |
| Botão de rodapé por tela | 1 (texto do botão até 35 caracteres; o campo deixa digitar mais, mas a publicação recusa) |
| Imagens por tela | Até 3 (JPG ou PNG até 1 MB; acima de 300 KB gera aviso de recomendação da Meta) |
| Links por tela | Até 2 (texto do link até 25 caracteres) |
| Componentes **Aceitar** por tela | Até 5 (rótulo até 120 caracteres) |
| Nome da tela | Até 80 caracteres (vazio exibe `tela_1`, `tela_2`...) |
| **Título grande** / **Título pequeno** | Até 80 caracteres (sem negrito ou itálico; aceita emoji) |
| **Corpo** | Até 4096 caracteres |
| **Legenda** | Até 409 caracteres |
| Rótulo: **Resposta curta**, **Parágrafo**, **Lista suspensa** | Até 20 caracteres |
| Rótulo: **Seletor de data** | Até 40 caracteres |
| Rótulo: **Escolha única**, **Múltipla escolha** | Até 30 caracteres |
| Rótulo: **Foto**, **Documento**, **Chips**, **Lista de navegação** | Até 80 caracteres |
| **Texto de ajuda** | Até 80 caracteres |
| Descrição de **Foto** / **Documento** | Até 300 caracteres |
| Opções: **Lista suspensa** / **Faixa numérica** | Até 200 opções (título da opção até 30; descrição até 300) |
| Opções: **Escolha única** / **Múltipla escolha** | Até 20 opções (título até 30; descrição até 30) |
| Opções: **Chips** | De 2 a 20 opções (título até 30; descrição até 300) |
| **Documento** | Mín. docs de 0 a 30; Máx. docs de 1 a 30; máx. maior ou igual ao mín. |
| **Mín. caracteres** / **Máx. caracteres** | Inteiros maiores ou iguais a 0; máx. maior ou igual ao mín. |
| Histórico de desfazer | Até 30 passos no editor |

Quando um texto contém variável dinâmica, a validação conta apenas o texto fixo e pode alertar que o valor preenchido pode ultrapassar o limite.

## Nome duplicado

- Não é permitido repetir o nome de outro Flow na mesma conta do WhatsApp oficial (a comparação ignora maiúsculas/minúsculas e espaços repetidos).
- Validado ao criar com canal, renomear, associar canal e publicar: `"Já existe um Flow com esse nome nessa conta WhatsApp Business."`
- Se não for possível identificar a conta do canal: `"Não foi possível identificar a conta WhatsApp Business desse canal."`

## Publicação e atualizações

- **Conflitos de nome na Meta**: se já existir um Flow remoto com o mesmo nome na conta, a Kinbox tenta reaproveitá-lo. Em caso de conflito, exibe:
  - `"Existe mais de um Flow remoto chamado \"{{flowName}}\" na WABA {{wabaId}}. Sincronize os Flows ou escolha um nome único antes de publicar."`
  - `"A Meta informou que já existe um Flow chamado \"{{flowName}}\", mas ele não apareceu na listagem da WABA {{wabaId}}. Sincronize os Flows ou escolha outro nome."`
- **Sem canal oficial**: `"Nenhum canal oficial disponível para publicar o Flow."`
- **Pendente credenciais**: quando o canal oficial não tem as credenciais da API oficial para publicar, publicar o Flow não gera erro de ação — o Flow fica salvo com o status **Pendente credenciais** e exibe o aviso amarelo `"Flow salvo, mas o canal não tem as credenciais da API oficial. Reconecte o canal para publicar."`. (O código `WHATSAPP_CHANNEL_CREDENTIALS_MISSING` — `"Este canal não tem as credenciais da API oficial. Reconecte o canal."` — ocorre ao excluir ou descontinuar Flow, enviar ou excluir template na Meta ou subir mídia sem credenciais.)
- **Categoria inválida**: `"Categoria de Flow inválida: {{category}}"`
- **Requisição na publicação**: se a publicação de um Flow com **Requisição** falhar com uma mensagem sobre endpoint, fale com o suporte.
- **Ícones do editor e painel Problemas do Flow**: ao lado de **Salvar** (dica `"Salvar alterações do builder"`), a barra superior tem três botões apenas com ícone (sem texto): **Salvar e validar o Flow** (salva e valida), **Salvar e publicar na Meta** (salva, cria a publicação se faltar e publica) e **Problemas do Flow** (abre/fecha o painel, exibe a contagem total de erros + avisos e fica vermelho quando há erro; como o aviso de validar/publicar conta apenas erros, o número no aviso pode ser menor que o número no ícone quando há avisos). O painel **Problemas do Flow** exibe `"{{errors}} erro(s), {{warnings}} aviso(s)"` (ou `"Nenhum problema encontrado."`), marca cada item como `"Recusado pela Meta"` ou `"Validação do Kinbox"` e traz `· Tela N` correspondente ao selo `#N` da tela no canvas. Abre sozinho após validar ou publicar apenas se houver pelo menos um erro. Clicar num item centraliza e abre a tela; se a tela já não existir no Flow, exibe `"Essa tela não existe mais no Flow. Valide de novo para atualizar a lista."`.
- **Flow publicado não recebe alterações posteriores**: depois de publicado, **Publicar** desaparece do menu e novas edições salvas no editor não são enviadas à Meta. Para alterar um Flow publicado, clique em **Clonar** (o clone nasce sem canal e inativo), abra **Editar** para associar o canal, faça as alterações e publique o clone para usá-lo no template.
- **Trocar canal em Editar**: trocar o canal de um Flow que já tinha canal cria uma cópia associada ao novo canal (`"Flow duplicado e associado ao canal."`). Em um Flow sem canal, apenas associa (`"Flow associado ao canal."`).
- **Sincronizar Meta**: `"Sync de flows concluído."` ou `"Sync de flows parcial: {{synced}} flow(s) sincronizado(s), {{failed}} com erro."`. Quando um canal falha ao sincronizar, o aviso lista `"{{canal}}: {{mensagem}}"` (ou a mensagem devolvida quando o canal não tem credenciais). Flows criados direto na Meta e sincronizados têm as telas reconstruídas no editor a partir do JSON.

## Requisição (chamada externa)

- **Métodos**: GET, POST (padrão), PUT e PATCH.
- **URL**: obrigatória (`"Informe a URL"`); aceita variáveis de dados e precisa estar acessível pela internet. URL inválida retorna `"URL externa de Data Exchange inválida."`.
- **Autenticação**: Nenhuma, Bearer, Basic ou Headers customizados. Novos cabeçalhos nascem marcados como **Segredo** (assim como Bearer e Basic), ficam cifrados e são exibidos como `********`.
- **Timeout (ms)**: de **1000** a **30000** ms (padrão **8000** ms; valores fora da faixa são ajustados para os limites).
- **Teste obrigatório**: **Testar** só funciona com o Flow já salvo (`"Salve o Flow antes de testar o Data Exchange."`). É obrigatório testar antes de salvar a configuração, e qualquer alteração exige um novo teste (`"Teste a chamada antes de salvar esta configuração."` / `"Teste a chamada para poder salvar."`). Sucesso: `"Chamada de teste executada."`; falha: `"Falha ao testar Data Exchange."`. Outros erros: `"Payload de teste precisa ser um JSON válido."`, `"Revise os campos obrigatórios antes de testar."`, `"JSON customizado inválido."`, `"Não foi possível identificar a integração. Feche e reabra a configuração."`, `"Salve o Flow antes de testar o Data Exchange."`.
- **Saídas e falha**: na requisição do **Botão** da tela (ação **Requisição**), ao escolher o primeiro campo da resposta a Kinbox liga a tela a uma tela de **Sucesso** e a uma de **Erro**: cria as que faltam e aproveita a tela que já estiver ligada nessas saídas. A tela de erro criada assim já mostra a mensagem de erro. Se a chamada falhar (resposta diferente de 2xx, tempo esgotado ou URL inválida), o Flow segue pela saída de erro com a mensagem do sistema externo ou `"Falha ao executar Data Exchange."`. Sem tela ligada na saída, o simulador avisa `"Nenhuma tela conectada para essa saída."`.
- **Atualizar ao selecionar**: disponível em campos de seleção (exceto **Aceitar**) e **Seletor de data**; envia todos os campos da tela (modo automático) ou campos customizados e atualiza a mesma tela sem criar saída no canvas. Sem requisição na tela, exibe `"Nenhuma integração criada nesta tela."`.

### Data Exchange: abas, variáveis, `bodyTemplate`, `responseMapping` e `routeMode`

- **Abas da janela Requisição**: **Requisição** (autenticação, timeout e headers), **Envio** (árvore **Dados da tela** à esquerda + prévia de **URL final** e **Body enviado** ou **Params enviados** no `GET`) e **Resposta** (payload de teste JSON, árvore **Resposta do endpoint**, lista **Dados disponíveis no Flow**, **Saídas da tela** e seção colapsável **Avançado**).
- **Modo de envio (`sendMode` e `bodyTemplate`)**:
  - Na tela, o modal usa sempre `custom_json`: uma requisição nova começa com `bodyTemplate` vazio (`{}`) e cada clique na árvore **Dados da tela** adiciona a chave correspondente (pelo último segmento do caminho, por exemplo selecionar `data.cep` gera `{ "cep": "${data.cep}" }`). Em `POST`, `PUT` e `PATCH`, o `bodyTemplate` vai no corpo JSON; em `GET`, vai como parâmetros na URL (**Params enviados**).
  - Via API interna de configuração também existe o modo `screen_payload`, que envia o objeto `{ flowToken, exchangeId, screen, data }` sem as chaves internas de controle.
- **Variáveis JSON (`${...}`)**:
  - **Na tela do Flow (Flow JSON):** `${form.<campo>}` lê o valor digitado pelo contato na tela atual (usado no payload de envio e em **Visível quando** / **Habilitado quando**); `${data.<campo>}` lê dados vindos da tela anterior ou do `responseMapping` (usado em texto de componentes, **Preencher com dado da integração** e `data-source` dinâmico).
  - **Na URL e no `bodyTemplate` da requisição externa:** aceita `${flowToken}`, `${exchangeId}`, `${screen}` e `${data.<campo>}`, com suporte a valor padrão usando `|`: `${data.cep|00000000}` (se o valor vier vazio, `null` ou indefinido, usa o fallback). Na URL, cada token aparece como chip editável (**Campo** e **Fallback**) e o valor substituído passa por `encodeURIComponent`; no `bodyTemplate`, o valor vai sem codificação de URL.
- **Mapeamento de resposta (`responseMapping`)**:
  - **Formato da resposta** (`responseMapping.mode` em **Avançado**): **Mapear resposta externa** (`mapped`, padrão no modal) ou **Contrato Kinbox** (`kinbox_contract`, espera `{ route, data, message }`).
  - No modo `mapped`, você clica nos campos da árvore **Resposta do endpoint** (ou usa JSONPath como `$.cliente.nome`) para criar itens `{ target, sourcePath }` — cada `target` fica disponível nas próximas telas como `${data.<target>}` (suporta chaves aninhadas com ponto). O campo opcional **Mensagem (opcional)** (`messagePath`, ex. `$.message`) vira `${data.message}`.
- **Decisão de saída (`responseMapping.routeMode` e `conditions`)**:
  - **Saída fixa** (`fixed`, padrão): envia sempre para a rota definida em **Saída fixa** (`fixedRoute`, padrão `success`).
  - **Campo da resposta** (`path`): lê o nome da rota no JSONPath de **Campo da saída** (`routePath`, padrão `$.route`, ex. `$.status`); se vazio, usa **Saída de fallback** (`fallbackRoute`, padrão `error`).
  - **Condições** (`conditions`): avalia as regras de **Condições de saída** em ordem — a primeira verdadeira define a rota; se nenhuma bater, usa **Saída de fallback**. Cada condição tem rota, JSONPath, operador e valor. Operadores aceitos: **igual** (`equals`), **diferente** (`not_equals`), **existe** (`exists`), **vazio** (`empty`), **verdadeiro** (`truthy`) e **contém** (`contains`, em texto ou lista).
  - Se a rota escolhida não existir em **Saídas da tela**, o Flow cai na saída `error` (quando configurada). Em **Atualizar ao selecionar**, a rota `success` permanece na mesma tela.
- **Limites e revalidação do teste**: `bodyTemplate` até **64 KB**, `responseMapping` até **32 KB**, payload e resultado de teste até **64 KB**, identificador da requisição e nome de rota até **80 caracteres** (`[A-Za-z0-9_.:-]`). Alterar apenas `responseMapping` ou **Saídas da tela** não exige clicar em **Testar** de novo — apenas mudanças na URL, método, headers, `bodyTemplate`, timeout ou payload de teste invalidam o teste anterior.

## Navegação e botão (casos de borda)

- A ordem das telas segue o caminho ligado a partir do card **Início**, não a posição visual no canvas.
- Uma tela ligada a outra navega para ela mesmo que a ação do botão esteja marcada como **Finalizar**. Uma tela sem ligação seguinte é tratada como tela final (encerra o Flow).
- Definir a ação como **Navegar** sem ligar a outra tela gera erro de validação (`"{{label}}.on-click-action.next.name é obrigatório."`).
- Texto padrão do botão quando não configurado: `"Continuar"` (com próxima tela), `"Enviar"` (tela final) ou `"Atualizar"` (com requisição).

## Importar e exportar JSON

- **Exportar JSON** (menu da linha na lista): copia o JSON completo do editor para a área de transferência (`"JSON copiado."`; não baixa arquivo).
- **Copiar Flow JSON** (barra do editor): copia apenas o JSON do Flow no formato da Meta (`"Flow JSON copiado."`).
- **Importar ou colar JSON** (arquivo `.json` ou colar texto, versão `7.3`): substitui o conteúdo atual do canvas e exige clicar em **Salvar** depois (`"Flow JSON importado. Clique em Salvar para persistir."`; com avisos: `"Flow JSON importado com {{count}} aviso(s). {{warning}}"`).
- Erros de importação: `"Cole um Flow JSON antes de importar."`, `"Não foi possível importar o Flow JSON."`, `"Verifique se o arquivo contém o JSON do flow com screens."`, `"Não foi possível ler o arquivo."`.

## Resposta do Flow na conversa

- A resposta do contato chega com o botão **Ver resposta** (na lista de conversas aparece como `"Resposta enviada"`).
- A janela **Resposta do Flow** exibe a data de resposta, o **Flow Token** (copiável) e cada campo com o **Nome técnico** e o valor preenchido (Sim/Não para aceite; itens de listas separados por vírgula).
- Em Flows de várias telas, confira no simulador quais campos chegam na resposta final.
- As respostas não preenchem campos do contato nem disparam bot ou cenário automaticamente; para enviar dados durante o preenchimento, use uma **Requisição**.

## Mensagens de erro e sucesso

- **Imagem**: arquivo acima de 5 MB exibe `"Imagem deve ter no máximo 5 MB."`; entre 1 MB e 5 MB exibe `"Imagem de Flow deve ter no máximo 1 MB."`. Na publicação: `"{{path}}: tipo de imagem não suportado. Use JPEG ou PNG."`, `"{{path}}: imagem excede o limite: {{actual}}/{{limit}} bytes."`, `"{{path}}: imagem com {{bytes}} bytes; a Meta recomenda até 300 KB para Flow Image."`.
- **Validação de campos no editor**: `"Configure nome e rótulo"`, `"Configure a seleção"`, `"Configure a lista"`, `"Configure os chips"`, `"Configure o link"`, `"Informe o texto"`, `"{{label}} deve ser um número inteiro maior ou igual a 0."`, `"Máx. caracteres deve ser maior ou igual ao mínimo."`, `"{{label}} deve ser um número inteiro entre {{min}} e {{max}}."`, `"Máx. docs deve ser maior ou igual ao Mín. docs."`, `"Informe o mínimo de documentos"`, `"Informe o máximo de documentos"`, `"{{label}} excede o limite: {{actual}}/{{limit}} caracteres."`.
- **Erros na publicação** (`"Flow inválido: ..."` na validação local; ou código `WHATSAPP_FLOW_META_VALIDATION_FAILED`, `"A Meta recusou o Flow. Corrija os erros listados e publique de novo."`, quando a Meta devolve erros de validação, listados no painel **Problemas do Flow**): `"{{path}} excede o limite: {{actual}}/{{limit}} itens."`, `"{{path}} precisa ter pelo menos {{limit}} itens; atual: {{actual}}."`, `"{{screenId}} é terminal e precisa de um Footer."`, `"Pelo menos uma tela precisa ser terminal."`, `"{{label}} precisa de name e label."`, `"{{label}}.data-source precisa ter opções ou ${data.campo}."`, `"{{label}}.on-click-action.next.name é obrigatório."`.
- **Toast único de erro (Flows e carrosséis)**: falhas nas ações exibem um único aviso em português com até 5 erros extras (seguidos de `"E mais {{count}} erro(s)."`), **Detalhes para o suporte** com o botão **copiar** (`"Detalhes para o suporte copiados."`) em erros devolvidos pela Meta (copia workspace, data, motivo, código do erro e erro original da Meta, com o código da Meta quando houver), e o link **Reconectar canal** (leva à lista de **Canais**) para códigos que exigem reconexão (`WHATSAPP_CHANNEL_CREDENTIALS_MISSING`, `WHATSAPP_TOKEN_INVALID`, `META_TOKEN_INVALID`, `META_PERMISSION_DENIED`, `META_UPLOAD_APP_NOT_ACCESSIBLE`, `WHATSAPP_TEMPLATE_DELETE_PERMISSION_REQUIRED`). Falha de rede: `"Sem contato com o servidor. Verifique sua conexão e tente de novo."`. Limite de solicitações: `"Limite de solicitações atingido.\nAguarde alguns instantes e tente novamente."`. Nome duplicado (`WHATSAPP_FLOW_NAME_ALREADY_EXISTS_FOR_WABA`) aparece no campo do formulário, sem toast. Se falhar ao carregar a lista de canais, exibe `"Não foi possível carregar os canais"` com o botão **Tentar novamente**; se falhar ao carregar templates, exibe alerta com **Tentar novamente**.
- **Ações da lista e do editor**: `"Flow salvo."`, `"Flow atualizado."`, `"Flow clonado."`, `"Flow excluído."`, `"Flow descontinuado."`, `"Flow publicado."`, `"Flow válido."`, `"Flow inválido: {{count}} problema(s). Veja a lista no painel."`, `"A Meta recusou o Flow: {{count}} problema(s). Veja a lista no painel."`, `"Nenhuma alteração para salvar."`, `"Não foi possível validar o Flow."`, `"Não foi possível salvar o Flow."`, `"Não foi possível criar o Flow."`, `"Não foi possível atualizar o Flow."`, `"Não foi possível excluir o Flow."`, `"Não foi possível descontinuar o Flow."`, `"Não foi possível clonar o Flow."`, `"Não foi possível associar o Flow ao canal."`, `"Não foi possível desassociar o Flow do canal."`, `"Não foi possível publicar o Flow."`, `"Não foi possível alterar o status do flow."`, `"A Meta não confirmou a descontinuação do Flow."` (`WHATSAPP_FLOW_META_DEPRECATE_FAILED`), `"A Meta não confirmou a exclusão do Flow."` (`WHATSAPP_FLOW_META_DELETE_FAILED`), `"A API não confirmou a exclusão do Flow."`, `"A API não confirmou a descontinuação do Flow."`, `"Flow não encontrado"`. (Carrossel: `"Carrossel salvo."`, `"Carrossel excluído."`, `"Não foi possível salvar o carrossel."`, `"Não foi possível excluir o carrossel."`, `"Não foi possível gerar o header_handle do card {{number}}."` — `CAROUSEL_MEDIA_UPLOAD_FAILED`.)

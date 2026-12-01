---
title: Limite de canais por plano, status da lista e erros de plano
description: Regras de limite de canais de WhatsApp, Instagram, Facebook, Telegram e e-mail por plano (incluindo o teste grátis, que aceita uma página do Facebook), todos os status da lista de canais e as mensagens de erro de plano.
keywords: [limite de canais, plano, whatsapp no plano, linhas de whatsapp, assinatura expirada, status do canal, exportar canais, facebook teste grátis, limite facebook, seu plano atual não permite adicionar o novo canal]
publico: llm
tipo: referencia
fontes:
  - KIN-7901
  - kinboxapp/kinbox-api-v0#161
  - web:src/pages/settings/channels/index.tsx
  - web:src/pages/settings/channels/AddChannel.tsx
  - web:src/pages/settings/roles/permissionSections.tsx
  - api-v0:server/controllers/NewPaymentController.js
  - api-v0:server/modules/accessRestriction/rules.js
  - api-v0:server/controllers/CallController.js
codigo:
  - web:src/pages/settings/channels/index.tsx
  - web:src/pages/settings/channels/AddChannel.tsx
  - web:src/pages/settings/channels/channels.def.tsx
  - web:src/pages/settings/channels/whatsapp/ForwardZapModal.tsx
  - web:src/pages/settings/roles/permissionSections.tsx
  - api-v0:server/controllers/NewPaymentController.js
  - api-v0:server/controllers/CallController.js
  - api-v0:server/routes/IntegrationsApiRoutes.js
  - api-v0:server/modules/accessRestriction/**
verificado_em: 2026-11-30
---

Detalhes de referência da página humana [Canais: conectar e gerenciar](/docs/canais/visao-geral).

## Limite de canais por plano e mensagens de erro

Criar canais de WhatsApp, Instagram, Facebook, Telegram e e-mail passa pela checagem do plano. **Recriar** um canal de WhatsApp não passa.

- **WhatsApp (assinatura atual)**: conta todos os canais de WhatsApp ativos do workspace, somando oficiais e por QR Code, contra a quantidade contratada de **WhatsApp** (cobrada por linha).
  - Acima do limite (inclusive ao criar um novo canal): `"Você precisa remover canais de Whatsapp para prosseguir com a contratação"`
  - Assinatura vencida há mais de 3 dias: `"Assinatura expirada"`
- **WhatsApp (assinatura antiga)**: mensagens de erro possíveis:
  - `"WhatsApp bloqueado para seu plano atual."`
  - `"Seu plano atual não permite adicionar ou modificar número de whatsapps."`
  - `"Seu plano atual não permite adicionar o novo canal"`
  - `"Sua assinatura expirou"`
- **Instagram** ([Conectar o Instagram](/docs/canais/instagram)): conta os canais de Instagram ativos contra as unidades de **Instagram Direct** do plano e não pode ser adicionado no período de teste grátis:
  - `"Você não pode adicionar canais de Instagram em plano trial"`
  - `"Você precisa remover canais de Instagram para prosseguir com a contratação"` (todas as unidades em uso)
- **SMS**: máximo de 1 por workspace (o cartão fica desativado quando o workspace já possui um).
- **Facebook, Telegram e E-mail**: sem limite de quantidade na assinatura paga atual. A partir do quarto dia depois do vencimento da assinatura (ou sem assinatura ativa), a conexão é recusada com `"Sua assinatura expirou"`. No teste grátis, o workspace pode ter até 1 página do Facebook, 1 canal de Telegram e 3 canais de e-mail ativos; acima disso, `"Seu plano atual não permite adicionar o novo canal"`. Na assinatura antiga paga: até 50 páginas do Facebook, 10 canais de Telegram e 10 de e-mail. Veja [Conectar o Facebook Messenger](/docs/canais/facebook/conectar). No e-mail, os três tipos de conexão (**Por encaminhamento**, **IMAP/SMTP** e **Outlook**) entram na mesma contagem; veja [Conectar o e-mail: qual opção escolher](/docs/canais/e-mail/visao-geral).
- **Widget e Customizado**: não passam pela checagem de quantidade do plano (sem limite de widgets em nenhum plano). O cartão **Widget** não aparece para membros com a restrição `"Não pode gerenciar widget."` Veja [Instalar o chat no seu site](/docs/canais/widget).

## Todos os status da lista de canais

No layout novo, os textos aparecem com Inicial Maiúscula em cada palavra por CSS (por exemplo, "Necessário Reiniciar Canal").

| Situação | Rótulo na tela | Dica (tooltip) |
| --- | --- | --- |
| Conectado | **Conectado** (no layout novo, selo verde de check) | "Seu canal está conectado e funcionando." |
| Desconectado | **Desconectado** | "Seu canal está desconectado. Verifique sua conexão de internet." |
| Criando | **Criando...** | "Estamos criando seu canal, esse processo poderá demorar até 10 minutos." |
| Reiniciando | **Reiniciando...** | "Estamos reiniciando seu canal, esse processo poderá demorar até 5 minutos." |
| Precisa ler QR | **Necessário ler QR-Code** | "Leia o QRCode com seu celular na página do canal para conectar." |
| Precisa reiniciar | **Necessário reiniciar canal** | 'Vá no seu canal, clique em "ações" e em Reiniciar canal.' |
| Precisa recriar | **Recomendado recriar canal** | 'Canal desatualizado. Vá no seu canal, clique em "ações" e em Recriar canal. Será necessário ler o QRCode novamente.' |
| Necessário relogar (outros canais) | **Necessário relogar** | "Necessário reenviar suas credenciais." |
| Credenciais inválidas (outros canais) | **Credenciais inválidos** (assim, no masculino) | Sem dica |
| Código inválido (outros canais) | **Código inválido** | Sem dica |
| Código requerido (outros canais) | **Código requerido** | Sem dica |
| Outros estados sem rótulo | Código cru em vermelho: `starting`, `connecting`, `pending_review`, `error` | Sem dica |

## Alertas extras na linha do canal

- **Número bloqueado**: ícone vermelho com a dica `"Seu canal foi possivelmente bloqueado pelo WhatsApp"`.
- **Migração em andamento**: ícone de carregamento com a dica `"Em transferência de conversas"`.
- **Aquecedor**: selo **Aquecendo** (`"Canal em aquecimento."`), visível apenas em workspaces com recursos em teste.
- **Clássica antiga**: canal **Clássica** criado ou recriado pela última vez antes de 09/01/2023 (ou sem data de **Última vez recriado**) exibe **Recomendado recriar canal** com a dica `'Canal desatualizado. Recomendado recriar. Vá no seu canal, clique em "ações" e em Recriar canal. Será necessário ler o QRCode novamente.'`

## Filtro e exportação da lista

- O filtro **Status** = **Desconectado** retorna todos os canais que não estão conectados (inclui status como **Necessário ler QR-Code**, **Necessário reiniciar canal**, `starting`, `connecting`, `error`, entre outros).
- A exportação da lista inclui as colunas: ID, Nome, Descrição, Tipo, Telefone, Identificador, Conectado (Sim/Não) e os campos personalizados de canal.

## Excluir e criar novamente com o mesmo número

- **Excluir** um canal de WhatsApp apenas desliga o canal (fica inativo e não apaga as conversas). Na conexão **Express**, a exclusão também remove o canal dos bots que o usavam.
- Excluir um canal **Clássica** não tira o canal dos bots que o usavam (diferente da **Express**): o vínculo com o bot pode permanecer após a exclusão.
- Conectar de novo o **mesmo número** no mesmo workspace pode reaproveitar o canal excluído: mantém o mesmo ID e traz as conversas antigas de volta.
  - **Express**: reaproveita o canal de WhatsApp excluído com o número, seja ele **Clássica**, **Express** ou oficial (o canal passa a ser **Express**).
  - **Clássica**: reaproveita um canal por QR Code excluído com o número; não reaproveita canal oficial.
  - WhatsApp oficial (janela da Meta): reaproveita o canal do workspace com o mesmo identificador da Meta ou o mesmo número; só cria um canal novo se não achar nenhum.
- Excluir um canal **Express** cuja criação não terminou (status cru `pending_review` ou `error`) pode falhar com um erro: nesse caso, falar com o suporte com o ID do canal.

## Migrar conversas: como funciona e o que fica de fora

- **Migrar conversas** (lista) / **Migrar** (painel do canal) move, uma a uma, as conversas do canal de origem para o canal escolhido em **Migrar para:** (só canais de WhatsApp ativos do workspace, oficiais ou por QR Code).
- Se o contato **já existe no canal de destino**, as conversas e o histórico de mensagens do canal de origem são juntados no contato do destino (reconhecendo também o mesmo número brasileiro com e sem o 9º dígito). O contato de origem fica sem conversa vinculada para que novas mensagens no canal antigo não reabram a conversa migrada; a data da última mensagem do contato no destino não muda (a ordem na lista continua seguindo a última mensagem do canal de destino).
- **Conversa aberta na origem:** quando o contato já existe no destino e ainda tem uma conversa aberta no canal de origem, ele é pulado **sem aviso na tela** e permanece no canal de origem. Encerre a conversa e rode **Migrar conversas** novamente para completar (rodar de novo é seguro e não duplica nem perde mensagens). Contatos que ainda não existem no destino são movidos inteiros mesmo com conversa aberta.
- **Contato sem número de telefone:** contatos que o WhatsApp identifica apenas por um código interno mantêm essa identificação na migração, mas, em migração para um canal **Express**, podem aparecer como contato novo se escreverem de novo depois.
- **Migrações antigas:** contatos já duplicados por migrações anteriores não são corrigidos automaticamente. Confira o histórico nos dois canais antes de excluir o canal de origem.
- Enquanto migra, a linha do canal de origem mostra o ícone "Em transferência de conversas". Pode levar algumas horas.
- Só um processo de migração por canal de origem por vez: um segundo pedido recebe "Já existe um processo de transferência de conversas para este canal em andamento".
- As conversas migradas parecem ter sido sempre do canal de destino.
- Destino **oficial**: a migração zera a data da última mensagem do contato, então a janela de 24 horas fica fechada até o contato escrever de novo (só template até lá). Conversas de grupo não continuam como grupo no destino oficial: o identificador do grupo vira um número que não existe. Em destino por QR Code, grupos continuam como grupos.

## Permissões que afetam canais

| Permissão ou restrição (seção **Canais**) | Efeito |
| --- | --- |
| **Gerenciar Canais** | "Ver, adicionar, editar e excluir canais." Sem ela, a tela de canais não abre. O dono do workspace sempre pode. |
| **Somente pode dar manutenção simples em canais** | "Membro pode apenas desconectar, reiniciar, sincronizar histórico e recriar o canal." Some o **Novo canal** e o **Excluir**; **Migrar**/**Migrar conversas** fica desativado nos canais por QR Code (no oficial, **Migrar conversas** continua liberado); as opções do canal ficam desativadas; salvar mostra "Você não tem permissão para editar o canal". |
| **Somente pode ver canais na lista se estiver no grupo do canal** | O membro só vê os canais com **Restringir visibilidade** ligado para um grupo de membros dele. **Migrar** e **Salvar** ficam desativados. |
| **Não pode ver notificações de canal** | Esconde a faixa **Telefone desconectado** da lista de conversas. |
| **Não pode gerenciar widget.** | Esconde os canais de widget, o cartão **Widget** e a tela do widget. Veja [Instalar o chat no seu site](/docs/canais/widget). |

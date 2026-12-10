---
title: "Conexão Clássica: sincronizar histórico, atualizar e recriar"
description: Regras da conexão Clássica do WhatsApp por QR Code na Kinbox, com sincronizar histórico, atualizar canal, recriar e migrar para a Express.
keywords: [clássica, multidevice, sincronizar histórico, atualizar canal, atualização disponível, recriar, recomendado recriar canal, campanha clássica]
publico: llm
tipo: referencia
fontes:
  - KIN-8020
  - kinboxapp/kinbox-api-v0#194
  - kinboxapp/kinbox-api-v0#220
  - KIN-7568
  - kinboxapp/kinbox-web#944
  - kinboxapp/kinbox-api-v0#150
  - web:src/pages/settings/channels/whatsapp/RecreateWhatsAppConfirm.tsx
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/SyncZapHistoryModal.tsx
  - web:src/pages/settings/channels/whatsapp/ChannelVersionUpdate.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - api-v0:server/controllers/IntegrationsController.js
  - api-v0:server/controllers/WppController.js
  - api-v0:server/controllers
codigo:
  - web:src/pages/settings/channels/whatsapp/RecreateWhatsAppConfirm.tsx
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/AddWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/ChannelVersionUpdate.tsx
  - web:src/pages/settings/channels/whatsapp/SyncZapHistoryModal.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - api-v0:server/controllers/IntegrationsController.js
  - api-v0:server/controllers/WppController.js
  - api-v0:server/controllers/**
verificado_em: 2026-12-09
---

Detalhes de referência sobre a conexão **Clássica** e sobre **Sincronizar histórico** nas conexões **Express** e **Clássica**, complementares à página humana [Migrar da conexão Clássica para a Express](/docs/canais/whatsapp/whatsapp-app/migracao-tipo-classico-para-alternativo).

## Sincronizar histórico (Express e Clássica)

- **Onde fica:** disponível no WhatsApp por QR Code (**Express** e **Clássica**; não existe no WhatsApp oficial) em três lugares, sempre com o rótulo **Sincronizar histórico**:
  - menu de três pontos do canal na lista (**Configurações** → **Chat** → **Canais**);
  - bloco **Ações** na tela do canal;
  - menu de três pontos no cabeçalho da conversa na **Caixa de entrada**.
- **Permissões e status:** no canal inteiro, exige a permissão **Gerenciar Canais** (continua liberado com a restrição **Somente pode dar manutenção simples em canais**) e o canal com status **Conectado**. Dentro da conversa, o item fica desativado para quem tem a restrição **Não pode sincronizar histórico** e, na **Express**, não exige canal conectado.
- **Janela do canal inteiro:**
  - Texto: `"Sincroniza seu histórico de conversas do Whatsapp com o Kinbox. Esse processo pode levar vários minutos."`
  - **Quantidade de conversas** ("Mais recentes"): `10`, `200`, `500` (padrão), `1000`, `2000`, `5000` ou `10000`.
  - **Quantidade de mensagens por conversa:** `20` (padrão na **Clássica**), `40` e, apenas na **Express**, `50` (padrão na **Express**).
  - Ao clicar em **Sincronizar**, exibe `"Sincronizando conversas... 0%"` e fecha a janela.
- **Na Express (regras e limites):**
  - Importa apenas as mensagens recentes que o celular enviou ao conectar (até **50 por conversa**); não busca mensagens mais antigas e conversas sem atividade recente podem vir vazias.
  - Aguarde alguns minutos depois de conectar antes de sincronizar. Canais conectados antes desse recurso precisam ser reconectados para ter histórico disponível.
  - Mídia (imagem, vídeo, áudio, documento e figurinha) não é baixada: aparece como um texto avisando que a mídia está indisponível. Entram texto, resposta de botão/lista, legenda de mídia, contato e localização; não entram reações, edições, mensagens apagadas/notificações, newsletters e mensagens aguardando.
  - No canal inteiro, escolhe até a **Quantidade de conversas** selecionada (começando pelas que o celular lista primeiro) e pula conversas que já existem na Kinbox (inclusive reconhecendo o mesmo número com e sem o 9º dígito), contatos sem número de telefone, canais/newsletters, status e grupos não liberados em **Permitir Grupos de WhatsApp** — as conversas puladas por já existirem contam dentro do limite escolhido. Entre as conversas importadas na mesma rodada na **Express**, a de mensagem mais recente fica à frente das mais antigas em **Abertos**, com a última mensagem na prévia (a posição em relação a conversas que já estavam em **Abertos** depende da última mensagem de cada uma; conversas importadas antes dessa mudança não são reordenadas). Depois que uma rodada termina, rodar o canal inteiro novamente é seguro (conversas existentes são puladas), e falha em uma conversa não interrompe as demais.
  - **Uma sincronização por vez por canal (só na Express):** cada canal **Express** executa apenas uma sincronização do canal inteiro por vez (outro canal do mesmo workspace pode sincronizar ao mesmo tempo). Um novo clique enquanto há uma rodada em andamento exibe o aviso vermelho de erro e mantém a janela **Sincronizar histórico** aberta. A trava é liberada ao terminar a rodada (quando o aviso de progresso some e aparece `"Conversas sincronizadas."`) ou se a sincronização falhar antes de começar; se algo travar sem andamento, tente de novo depois de alguns minutos. A trava não vale para **Sincronizar histórico** dentro de uma conversa nem para a conexão **Clássica**.
  - Dentro da conversa, a confirmação mostra `"O histórico da sua conversa será sincronizado com o Kinbox. Deseja continuar?"` seguida de `"Serão importadas só as mensagens que o celular enviou ao conectar (até 50, sem mídia)."`, e ao confirmar mostra `"Sincronizando mensagens... 0%"`. Busca pelo número (tentando também a variação com ou sem 9º dígito), descarta mensagens já existentes na conversa (comparando pela própria conversa) e grava apenas as novas no atendimento atual, preservando horário original e remetente.
  - Avisos de erro possíveis na **Express**: `"Conecte o canal para sincronizar o histórico"`, `"Já existe uma sincronização de histórico em andamento neste canal. Aguarde terminar para sincronizar de novo."` (sempre em português; mantém a janela **Sincronizar histórico** aberta), `"Nenhuma conversa para sincronizar"`, `"Não há histórico do pareamento para esta conversa"` (quando o celular não enviou histórico para aquela conversa ao conectar), `"Não há mensagens novas para sincronizar"`, `"Canal não encontrado"`.
- **Na Clássica:** aceita `20` (padrão) ou `40` mensagens por conversa, exige canal **Conectado** e pode não trazer todo o histórico.

## Atualizar canal (somente Clássica)

- Ao lado do **Status**, a tela exibe **Atualizado** (`"Canal na versão mais recente"`) ou **Atualização disponível** (`"Existe uma versão mais nova do canal disponível"`).
- Quando há atualização, aparece no topo o alerta `"Nova versão do canal disponível."` com o texto `"Atualize para receber as melhorias e correções mais recentes do WhatsApp."` e o botão **Atualizar canal**.
- A confirmação **Atualizar canal?** exibe: `"O canal ficará indisponível por alguns instantes durante a atualização. Talvez seja necessário ler o QR Code novamente para reconectar."` e `"Recomendamos fazer isso fora do horário de pico de atendimento."`, com os botões **Atualizar agora** e **Cancelar**.
- A ação recria o canal mantendo a conexão **Clássica**. Canais **Express** não possuem atualização de versão.

## Recriar na Clássica e migração para Express

- A janela **Por favor, confirme** mostra o texto: `"Tem certeza que deseja recriar esse canal? Esse processo demora até 10 minutos, seu canal ficará indisponível durante esse tempo e você deverá ler o QRCode novamente no final do processo."`
- Só em canais **Clássica** com **Versão** = **Multidevice** a janela traz o seletor **Tipo de conexão** (**Express** marcado por padrão, **Clássica** como opção). Canal com **Versão antiga** não vê o seletor: não dá para passar para a **Express** pelo **Recriar**; orientar a falar com o suporte.
  - **Migrando para Express**: converte o mesmo registro do canal (mesmo ID, conversas e configurações). O ambiente antigo só é desligado depois que a **Express** foi criada. Se a criação falhar, o canal pode ficar como estava ou com o status cru `pending_review`: conferir o status e, se aparecer `pending_review`, falar com o suporte com o ID do canal. Se o selo **v5** não aparecer e a **Versão** continuar **Multidevice**, a troca não aconteceu: tentar de novo ou falar com o suporte. Em seguida, o canal fica **Desconectado** até pedir o novo QR Code.
  - **Recriando como Clássica**: o canal entra em **Criando...** (até 10 minutos) e pede leitura de QR Code novamente.
- Na troca para **Express**, o número salvo no canal precisa ter de 10 a 15 dígitos (com DDI); senão, a troca falha com `"Número inválido"` e o canal continua **Clássica**. Orientar a falar com o suporte.
- Canal **Clássica** sem data de **Última vez recriado** também cai nas verificações por data: mostra **Recomendado recriar canal** e não pode ser usado em campanhas até ser recriado.
- Se o canal ainda estiver em criação ao tentar recriar, exibe: `"Este canal ainda se encontra em processamento. Por favor tente novamente em instantes."`
- **Recriar** não consome uma linha nova do plano.
- Em canais **Express**, **Recriar** apenas reinicia a conexão do número (equivalente a **Reiniciar canal**), não exibe o seletor **Tipo de conexão** e não atualiza a data de **Última vez recriado**.
- "Alternativa" / "Alternativo" era o nome antigo da conexão **Express**.

## Recomendado recriar canal e `recreate_required`

- Canais **Clássica** criados ou recriados pela última vez antes de 09/01/2023 (data de **Última vez recriado**) exibem **Recomendado recriar canal** na lista.
- Quando o canal exige recriação (`recreate_required`), tentar **Reiniciar canal** exibe `"Necessário recriar o canal para reiniciar"` (na tela do canal) ou `"Necessário recriar o canal e ler o QRcode para reiniciar"` (na lista de canais).

## Campanhas com Clássica antiga

- Canais **Clássica** com **Versão** **Multidevice** criados ou recriados pela última vez até 27/01/2024 (data de **Última vez recriado**), ou sem essa data, não podem ser usados em campanhas; a tela exibe `"Necessário recriar esse canal para usar as campanhas."`
- Campanhas com vários canais de QR Code exigem que todos sejam do mesmo tipo (todos **Express** ou todos **Clássica** com **Versão** **Multidevice**).

## Voltar da Express para a Clássica

- Não existe pelo **Recriar** (o seletor não aparece em canais **Express**).
- Contorno que o código permite: excluir o canal e criar de novo com o mesmo número escolhendo **Clássica** em **Opções avançadas**. O canal volta com o mesmo ID e as conversas, mas:
  - excluir um canal **Express** tira o canal de todos os bots; é preciso ligar o canal aos bots de novo;
  - o número fica sem enviar e receber pela Kinbox até ler o QR Code (até 10 minutos de **Criando...** na **Clássica**).
- A Kinbox recomenda a **Express**; não sugerir o contorno sem a pessoa pedir.

---
title: "Mensagens no QR Code: avisos exatos, tipos descartados e respostas a mensagens antigas"
description: Lista detalhada do que o WhatsApp por QR Code (Express) envia, recebe, transforma em texto ou ignora, com os avisos exatos que aparecem na conversa.
keywords: [aviso na conversa, mensagem não pode ser exibida, cobrança pix, enquete, produto do catálogo, status, resposta a status, story, newsletter, arquivo grande, 16 mb, 100 mb, 250 mb, sincronizar histórico, histórico express, uma sincronização por vez, bloquear contato, foto do contato, encaminhar mensagem, mensagem antiga]
publico: llm
tipo: referencia
fontes:
  - KIN-8012
  - kinboxapp/kinbox-api-v0#219
  - KIN-8078
  - kinboxapp/kinbox-api-v0#225
  - KIN-8020
  - kinboxapp/kinbox-api-v0#194
  - kinboxapp/kinbox-api-v0#220
  - KIN-7721
  - kinboxapp/kinbox-api-v0#184
  - kinboxapp/kinbox-api-v0#129
  - KIN-7568
  - kinboxapp/kinbox-web#944
  - kinboxapp/kinbox-api-v0#150
  - api-v0:server/controllers/WppController.js
  - api-v0:server/modules
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/SyncZapHistoryModal.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - motor-qr:apps/docs/resources/limitations.mdx
codigo:
  - api-v0:server/controllers/WppController.js
  - api-v0:server/modules/**
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/SyncZapHistoryModal.tsx
  - web:src/pages/inbox/ChatHeader/index.tsx
  - motor-qr:apps/docs/resources/limitations.mdx
  - motor-qr:apps/engine/internal/wa/**
verificado_em: 2026-12-12
---

Detalhes completos de referência da página humana [O que funciona e o que não funciona no WhatsApp por QR Code](/docs/canais/whatsapp/whatsapp-app/o-que-funciona). Escopo: conexão **Express**.

## Envio (Express)

| Tipo de mensagem | Suportado | Limite / comportamento |
| --- | --- | --- |
| Texto | Sim | — |
| Imagem | Sim | Aceita legenda. Até 16 MB (limite do motor do WhatsApp por QR Code). |
| Vídeo | Sim | Aceita legenda. Até 16 MB (limite do motor do WhatsApp por QR Code). |
| Áudio | Sim | Enviado como mensagem de voz. Até 16 MB (limite do motor do WhatsApp por QR Code). Não aceita legenda: o texto vai em mensagem separada logo depois do áudio. |
| Documento | Sim | Aceita legenda. Até 100 MB (limite do motor do WhatsApp por QR Code). |
| Figurinha (sticker) | Sim | Até 16 MB. Na conexão **Express**, encaminhar uma figurinha também a envia como figurinha (imagens `.webp` sem legenda saem como figurinha; com legenda, como imagem). |
| Contato | Sim | — |
| Reação | Sim | — |
| Responder citando mensagem | Sim | Sempre é enviada; se a mensagem original for antiga e não estiver mais em cache, a citação pode ir sem o conteúdo. |
| Menção com `@` em grupos | Sim | — |
| Menus do bot | Como texto | As opções são enviadas como texto, uma por linha (não como botões interativos). |
| Template (aprovado pela Meta) | Não | Recusado pela Kinbox; a mensagem fica com erro. |
| Botões, listas, menus interativos, localização | Não | Recusado pela Kinbox; a mensagem fica com erro. |

- Com o canal desconectado ou bloqueado, o envio é recusado na hora; a mensagem fica com erro e não é reenviada sozinha quando o canal reconecta.

Os limites de 16 MB e 100 MB são do motor do WhatsApp por QR Code no envio. Não há limite próprio da Kinbox conferido no código do envio; o que vale para o anexo na tela da conversa não foi auditado.

## Recebimento (Express): avisos exatos e tipos descartados

| O que o contato envia | O que aparece na Kinbox |
| --- | --- |
| Texto, imagem, vídeo, áudio, documento, figurinha | A mensagem com a mídia (arquivos de até 250 MB na conexão **Express**; o download tem prazo de até 5 minutos). |
| Arquivo maior que 250 MB | A mensagem entra na conversa sem o arquivo, com o aviso `"O cliente enviou um arquivo maior que 250 MB (nome, tamanho), que o Kinbox não consegue receber. Veja o arquivo no WhatsApp do celular ou peça que ele envie por outro meio."` (nome e tamanho aparecem quando disponíveis), mantendo a legenda logo depois do aviso. |
| Mídia sem link disponível | Um texto avisando que a mídia não está disponível. |
| Localização, contato (um ou vários), pedido do catálogo | A mensagem com o conteúdo. |
| Resposta a botão ou lista | O texto da resposta. |
| Enquete | Texto `"Enquete: ..."` com as opções. |
| Produto do catálogo | Texto `"Produto do catálogo: ..."` com descrição, valor e link. |
| Cobrança PIX com dados | Texto `"Chave PIX"` com favorecido, chave, valor e PIX copia e cola. |
| Cobrança PIX sem dados | `"O cliente enviou uma cobrança PIX que não pode ser exibida neste canal. Solicite o envio da chave PIX como texto ou do QR Code como imagem."` |
| Outro conteúdo interativo sem texto | `"O cliente enviou um conteúdo interativo que não pode ser exibido neste canal. Solicite o reenvio das informações como texto ou imagem."` |
| Mensagem que o WhatsApp só mostra no celular | `"O WhatsApp não mostra esta mensagem em aparelhos conectados. Veja o conteúdo no celular."` |
| Mensagem agendada no WhatsApp | `"Mensagem agendada no WhatsApp. O conteúdo só aparece no celular até a hora do envio."` |
| Outro tipo não suportado | `"Esta mensagem não pode ser exibida neste canal. Veja o conteúdo no WhatsApp do celular."` |
| Mensagem editada | A mensagem é atualizada na Kinbox e marcada como editada, preservando o texto anterior. |
| "Apagar para todos" | A mensagem fica marcada como apagada na Kinbox. |
| Reação | Aparece vinculada à mensagem reagida. |
| Status (stories) dos contatos, canais (newsletters), avisos do WhatsApp (inclusive chamadas), cabeçalho de álbum | Ignorados; não entram na Kinbox. |
| Resposta a um status (story) (só na conexão **Express**) | A resposta chega na conversa com a citação do status acima do texto: `"Status: {legenda}"` (foto/vídeo com legenda), `"Status: {texto}"` (status de texto) ou `"Status"` (sem legenda nem texto), junto com a foto ou o vídeo do status (copiado para a Kinbox, permanecendo na conversa mesmo depois de o status expirar; limite de 250 MB). Se a mídia não puder ser baixada ou ultrapassar o limite, a citação traz apenas `"Status"` ou o texto e a resposta chega normalmente. Clicar na citação do status não navega para outra mensagem (diferente da resposta a uma mensagem comum). Os status em si continuam ignorados. |

## Tiques, grupos, leitura e celular

- **Confirmação de entrega e leitura (tiques)**: funciona em conversas individuais; conversas de grupo ficam sem tiques.
- **Grupos**: ignorados por padrão até serem marcados em **Permitir Grupos de WhatsApp** (a lista vem vazia se o canal estiver desconectado). O contato da conversa é o grupo (sem telefone) e quem escreveu aparece na mensagem.
- **Menções em grupo**: quando o WhatsApp oculta o número de um participante, a mensagem mostra só "Participante". Na lista para mencionar, se houver mais de um participante sem número, cada um aparece como "Participante (últimos 4 dígitos do identificador)".
- **Auto-leitura desligada**: a Kinbox não marca automaticamente as mensagens como lidas no celular.
- **Mensagens enviadas pelo celular**: entram na conversa da Kinbox, exceto em conversas em que o WhatsApp informa apenas o identificador de privacidade do contato (sem número), que são descartadas.
- **Notificações no celular**: na conexão **Express**, a Kinbox mantém o número online no WhatsApp para mostrar se o contato está online; por esse motivo, o celular costuma parar de receber notificações do WhatsApp.

## Ações na Caixa de entrada (Express)

- **Bloquear e desbloquear contato (só na Express):** em **Mais ações** → **Bloquear** (ou **Desbloquear**, desativado com a restrição **Não pode bloquear conversa**), a Kinbox pede confirmação (`"Tem certeza que deseja bloquear essa conversa? Seu ambiente não receberá novas mensagens dessa conversa."` / `"Tem certeza que deseja desbloquear essa conversa? Seu ambiente voltará a receber novas mensagens dessa conversa."`) e envia o bloqueio ou desbloqueio também ao WhatsApp do número do canal. O contato só fica marcado com o ícone **Bloqueado** (ou liberado) na Kinbox se o WhatsApp confirmar — no sucesso, exibe `"Você bloqueou essa conversa."` ou `"Você desbloqueou essa conversa."`, e novas mensagens desse contato nesse canal são descartadas pela Kinbox. Se o WhatsApp falhar por qualquer motivo, o estado na Kinbox não muda e aparece o aviso vermelho `"Não foi possível bloquear o contato no WhatsApp. Confira se o canal está conectado."` (ou `"Não foi possível desbloquear o contato no WhatsApp. Confira se o canal está conectado."`). Na conexão **Clássica**, a Kinbox marca o contato sem confirmar o bloqueio no WhatsApp e não exibe esse aviso.
- **Foto do contato (só na Express):** o avatar do contato (e de grupos) na lista de conversas, no cabeçalho e na janela **Encaminhar para...** é preenchido automaticamente quando o contato envia mensagem em uma conversa nova, quando reabre uma conversa estando ainda sem foto, ou quando um membro inicia conversa pela Kinbox em conversa nova ou com o contato ainda sem foto. Mensagens em conversa já aberta não buscam a foto novamente, e trocas de foto feitas depois pelo contato não são atualizadas automaticamente (não há atualização em massa). Se o contato não tiver foto, ocultar a foto nas configurações de privacidade do WhatsApp ou ocorrer falha na busca, ficam as iniciais sem aviso de erro; uma nova tentativa só ocorre em outra conversa nova ou reaberta estando sem foto. (Na **Clássica**, a busca ocorre apenas ao abrir conversa nova.)
- **Encaminhar mensagem (só na Express):** pelo menu da mensagem → **Encaminhar** → janela **Encaminhar para...** → escolha da conversa → confirmação (`"Deseja encaminhar a mensagem para {{name}}?"`, botão **Encaminhar**), a Kinbox envia a cópia, exibe `"Mensagem encaminhada para {{name}}."` e abre a conversa de destino. Na conexão **Express**, a cópia mostra o selo **Encaminhada** tanto na Kinbox quanto no WhatsApp do destinatário (inclusive em texto enviado junto de áudio; não se aplica a reações), figurinhas encaminhadas saem como figurinha (imagens `.webp` sem legenda saem como figurinha; com legenda, como imagem), e encaminhar novamente uma mensagem já encaminhada funciona normalmente. Diferente da **Clássica**, a **Express** não exige atualizar o canal para encaminhar (`"Atualize o canal para poder utilizar esse recurso"` é apenas da **Clássica**). Erros possíveis: canal de destino inativo (`"O canal dessa conversa não está mais ativo."`), mensagem inexistente ou de outro workspace (`"Mensagem não encontrada"`), canal de destino desconectado ou bloqueado (a cópia aparece na conversa com erro de envio, sem reenvio automático); se a gravação da cópia falhar, ela não fica como enviada e o erro aparece na tela. (Em **Sincronizar histórico**, figurinhas importadas do histórico continuam aparecendo como mídia indisponível.)
- **Ordem das mensagens (mensagem antiga atrasada, na Express):** se chegar uma mensagem do contato mais antiga que a última mensagem do contato já registrada na conversa, a Kinbox grava a mensagem na conversa correta sem abrir nova sessão e sem reabrir conversa já resolvida, sem aviso de erro (regra já existente na **Clássica** e no WhatsApp oficial, que agora também vale na **Express**; mensagens novas reabrem a conversa normalmente). Em todos os canais, mensagens com mais de 12 horas de atraso também não reabrem conversa resolvida.

## Sincronizar histórico (Express)

- **Onde fica:** **Sincronizar histórico** aparece na lista de canais (**Configurações** → **Chat** → **Canais**), no bloco **Ações** da tela do canal (ambos exigem **Gerenciar Canais** e status **Conectado**) e no menu de três pontos no cabeçalho da conversa (desativado com a restrição **Não pode sincronizar histórico**; não existe no WhatsApp oficial).
- **O que entra:** apenas as mensagens recentes que o celular enviou ao conectar, até **50 mensagens por conversa** (opções 20, 40 ou 50, padrão 50 no canal inteiro). Entram texto, resposta de botão/lista, legenda de mídia, contato e localização; não entram reações, edições, mensagens apagadas/notificações, newsletters e mensagens aguardando.
- **Mídia:** imagem, vídeo, áudio, documento e figurinha não são baixados e entram como um texto avisando que a mídia está indisponível.
- **Canal inteiro × uma conversa:** no canal inteiro, a Kinbox seleciona até a **Quantidade de conversas** escolhida (começando pelas que o celular lista primeiro) e pula conversas que já existem na Kinbox (inclusive com e sem o 9º dígito), contatos sem número, newsletters, status e grupos não liberados em **Permitir Grupos de WhatsApp** — as conversas puladas por já existirem contam dentro do limite escolhido, então pode entrar menos do que o número selecionado. Para completar uma conversa já existente, use **Sincronizar histórico** dentro da conversa (descarta mensagens já presentes e grava apenas as novas).
- **Uma por vez por canal (só na Express):** cada canal **Express** executa apenas **uma** sincronização do canal inteiro por vez (outro canal do mesmo workspace pode sincronizar ao mesmo tempo). Um novo clique enquanto há uma rodada em andamento exibe o aviso vermelho `"Já existe uma sincronização de histórico em andamento neste canal. Aguarde terminar para sincronizar de novo."` (sempre em português) e mantém a janela aberta. A verificação de canal conectado acontece antes (canal desconectado continua mostrando `"Conecte o canal para sincronizar o histórico"`). A trava é liberada ao terminar a rodada (mesmo que alguma conversa falhe; o aviso de progresso some e aparece `"Conversas sincronizadas."`) ou se a sincronização falhar antes de começar; se algo travar sem andamento, tente de novo depois de alguns minutos. A trava não vale para **Sincronizar histórico** dentro de uma conversa (dá para sincronizar uma conversa enquanto o canal inteiro sincroniza e vice-versa) nem para a conexão **Clássica**.
- **Pré-requisitos de conexão:** aguarde alguns minutos depois de conectar antes de sincronizar; canais conectados antes desse recurso precisam ser reconectados. Conversas sem atividade recente podem vir vazias.
- **Ordem na lista (só na Express):** ao sincronizar o canal inteiro, a Kinbox seleciona até a **Quantidade de conversas** escolhida (começando pelas que o celular lista primeiro) e grava essas conversas da mais antiga para a mais recente pela data da última mensagem (conversas sem data são gravadas primeiro). Entre as conversas importadas na mesma rodada, a de mensagem mais recente fica à frente das mais antigas em **Abertos**, e a prévia de cada conversa mostra a última mensagem dela (a posição em relação a conversas que já estavam em **Abertos** depende da última mensagem de cada uma). Conversas importadas antes dessa mudança não são reordenadas.

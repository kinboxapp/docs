---
title: "Problemas comuns nas conversas: mensagens, áudio, envio e mídia"
description: Diagnóstico de mensagens que só aparecem ao atualizar a página, problemas ao gravar, enviar ou ouvir áudio e falhas no envio de mensagens por canal.
keywords: [mensagens só aparecem depois de atualizar, mensagem não aparece, f5, atualizar a página, limpar cache, aba anônima, nova versão disponível, ícone de exclamação no cabeçalho, áudio não grava, microfone bloqueado, erro ao gravar áudio, áudio não toca, baixar áudio, tipo de gravação, mensagem demora para enviar, triângulo vermelho, ícone de erro na mensagem, copiar erro, tentando reenviar, mensagem não suportada, modelo de áudio, áudio chega mudo, tentativa 4, falso erro sem id]
publico: llm
tipo: solucao-de-problema
fontes:
  - KIN-8078
  - kinboxapp/kinbox-api-v0#225
  - KIN-8001
  - kinboxapp/kinbox-web#999
  - lacuna suporte-04-01
  - lacuna suporte-04-02
  - lacuna suporte-04-07
  - lacuna suporte-04-08
  - lacuna suporte-04-13
  - lacuna suporte-04-33
  - web:src/pages/inbox/Message.tsx
  - web:src/pages/inbox/MessageDrop.tsx
  - web:src/components/base/mic/inline/RecordAudio.tsx
  - web:src/components/base/audio/WhatsAppAudioPlayer.tsx
  - web:src/components-old/header/index.tsx
  - api-v0:server/controllers/WbaCloudController.js
codigo:
  - web:src/pages/inbox/Message.tsx
  - web:src/pages/inbox/MessageDrop.tsx
  - web:src/pages/inbox/ChatTextEditorPure.tsx
  - web:src/components/base/mic/**
  - web:src/components/base/audio/**
  - web:src/lib/audio/recordedAudioFile.ts
  - web:src/components-old/header/index.tsx
  - web:src/components/feedback/ReloadPrompt.tsx
  - web:src/components-old/inbox/RecordAudioModal/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/chat/**
  - api-v0:server/modules/audioConverter.js
  - api-v0:server/modules/fileManipulation/**
verificado_em: 2026-12-11
---

Referência complementar de [Não consigo responder ou ver uma conversa](/docs/conversas/problemas-comuns).

## Sintoma

Mensagens só aparecem depois de atualizar a página ou somem da tela, o áudio não grava, chega mudo ou não toca, ou o envio demora e a mensagem fica marcada com triângulo vermelho.

## Causas e soluções

### Mensagens que só aparecem ao recarregar

- **Perda da conexão em tempo real:** aparece um ícone de exclamação (círculo) no cabeçalho com a dica "Desconectado do sistema de notificação do servidor. Verifique sua conexão ou aguarde um momento enquanto tentamos reestabelecer o contato. Por enquanto você não receberá notificações, mas pode atualizar a página para ver informações atualizadas.". Não existe banner de texto "Reconectando" nem "Sem conexão". A Kinbox tenta reconectar automaticamente.
- **Atualização da plataforma:** aparece o aviso "Nova versão disponível" com o texto "Clique aqui para atualizar a página e usar a nova versão." (ou "Clique aqui para atualizar a página e usar a nova versão disponível.") ou, na barra lateral, o item **Atualizar versão** (vira **Atualizando...** ao clicar; dica "Nova versão disponível. Clique para atualizar a página."). A Kinbox verifica se há versão nova a cada 5 minutos.
- **Inatividade:** aparece "Você foi desconectado por inatividade." com o botão **Reconectar**, que reconecta e recarrega os dados.
- **O que costuma resolver:** atualizar a página (`F5` ou `Ctrl+F5`), limpar o cache do navegador (`Ctrl+Shift+Del`, período "todo o período", marcando imagens e arquivos em cache), testar em aba anônima, usar o Google Chrome e sair e entrar novamente na Kinbox.
- Se as mensagens do WhatsApp nunca chegam na Kinbox, veja [As conversas não chegam para mim ou para a equipe](/docs/atendimento/problemas-comuns).

### Gravar e enviar áudio

- **Canais com gravação:** o botão **Áudio** aparece em WhatsApp, Instagram, Facebook, Widget e Telegram (fica vermelho enquanto grava); não aparece em e-mail e SMS.
- **Barra de gravação:** abre no próprio editor (não é janela), com **Gravar áudio**, **Carregando...** (enquanto solicita o microfone), **Parar** (com cronômetro), **Excluir** (lixeira), **Enviar áudio** (`Enter` envia, `Esc` fecha) e **Configurações de áudio** (engrenagem, só durante a gravação). Dá para ouvir antes de enviar. **Enviar áudio** só aparece durante a gravação ou quando o áudio está pronto (se não aparece, a barra está em **Carregando...** ou em erro).
- **Microfone bloqueado ou ausente:** com microfone bloqueado, aparece "Acesso ao microfone foi bloqueado. Por favor, ajuste as configurações do seu navegador para continuar." e a barra não abre. Sem microfone conectado ao computador, a barra também não abre e nenhum aviso aparece.
- **Erro ao gravar:** o aviso **Erro ao gravar áudio!** aparece na barra quando o microfone está em uso por outro aplicativo, o gravador não inicia ou o áudio não fica pronto depois de **Parar**/**Enviar áudio**; nesse caso, só resta **Excluir**.
- **Configurações de gravação:** **Configurações de áudio** fecha a barra e abre **Configurações de gravação** ("Caso tenha problemas com a gravação de áudio tente mudar para um outro tipo abaixo e tente novamente."), com **Tipo de gravação** e **Salvar** (salvo apenas naquele navegador; só vale a partir da próxima gravação):

| Opção | Formato | Observação |
| --- | --- | --- |
| **Tipo A** (padrão) | Ogg Opus | Usado sempre no WhatsApp oficial. |
| **Tipo B** | MP3 | Ignorado no WhatsApp oficial (continua Ogg Opus). |
| **Tipo C** | Formato nativo do navegador | Ignorado no WhatsApp oficial (continua Ogg Opus). |

- **Permissões antes de gravar:** a Kinbox valida o papel antes de abrir a barra e pode exibir "Você não possui permissão para enviar essa mensagem.", "Você não pode enviar mensagens para esse canal" ou "Você não pode enviar mensagens esse horário".
- **Falha no envio:** o aviso de erro aparece e a gravação permanece na barra para tentar novamente.
- **Duração e formato:** não há limite de duração no navegador (o limite de arquivo anexado na Kinbox é de 100 MB). No Instagram e no Messenger, o áudio é convertido para MP4/AAC antes do envio.
- **O que costuma resolver:** atualizar com `Ctrl+F5`, usar o Google Chrome, sair e entrar de novo ou testar em outro computador ou canal.

### Áudio que chega mudo ou não suportado e áudio recebido que não toca

- **Áudio enviado que chega mudo ou como não suportado:** não existe configuração de modelo ou parâmetro de áudio nas configurações do canal. O único ajuste para quem grava no navegador é **Tipo de gravação** (**Tipo A**, **Tipo B**, **Tipo C**), e no WhatsApp oficial vale sempre Ogg Opus.
  - **Formato e conversão na gravação:** o áudio gravado na conversa sobe com a extensão do formato real (`.ogg`, `.mp3`, `.webm`, `.m4a`, `.wav`; tipo desconhecido continua `.ogg`). Áudios que não são Ogg — como os gravados no navegador do celular e nos tipos de gravação **Tipo B** e **Tipo C** — são convertidos para Ogg Opus antes do envio, em qualquer workspace (áudio Ogg gravado no computador com **Tipo A** não passa por conversão). Se o áudio ainda chegar mudo, as demais causas abaixo continuam valendo.
  - **WhatsApp oficial:** aceita áudios nos formatos `aac`, `mp4`, `mpeg`, `amr` e `ogg`, até 16 MB; sai como mensagem de voz apenas em `ogg`, `oga` ou `opus` (MP3 sai como arquivo de áudio).
  - **WhatsApp por QR Code (Express):** sai como mensagem de voz; legenda em áudio não é suportada, então o texto vai em mensagem separada, depois do áudio.
  - **WhatsApp por QR Code (Clássica):** o áudio sai marcado como gravado.
  - **Instagram e Messenger:** convertido para MP4/AAC, até 25 MB.
  - Causas e testes possíveis: versão desatualizada do WhatsApp no celular do contato; trocar o **Tipo de gravação** (fora do WhatsApp oficial) e regravar.
- **Áudio recebido que não toca:**
  - Quando o player não reproduz, mostra "Não foi possível reproduzir este áudio." e o link **Baixar áudio** (enquanto o áudio não está pronto, o botão de tocar fica desativado).
  - **Baixar áudio** também fica no menu de três pontos de qualquer áudio (exibe "Baixando áudio...").
  - No Safari, áudios `.ogg` e `.opus` usam um player alternativo. Áudios do Facebook gravados no Android recebem correção automática; no Instagram não há tratamento especial.
  - Na conexão **Express**, a Kinbox recebe arquivos de até 250 MB por mídia; acima disso, a mensagem entra na conversa com o aviso `"O cliente enviou um arquivo maior que 250 MB (nome, tamanho), que o Kinbox não consegue receber. Veja o arquivo no WhatsApp do celular ou peça que ele envie por outro meio."` (com nome e tamanho quando disponíveis) e mantém a legenda.
  - O que costuma resolver: atualizar a página (`Ctrl+F5`), abrir no Google Chrome, sair e entrar, baixar o áudio para ouvir em outro aplicativo (especialmente no Facebook) ou pedir ao contato que reenvie o áudio.

### Falha de envio

- **Indicadores de entrega (só WhatsApp):** enviada (check em círculo, "Enviada para o contato em {{date}}"), recebida (duplo check, "Recebida pelo contato em {{date}}") e lida ("Conversa lida pelo contato por último em {{date}}"). Notas privadas não mostram ícone de erro.
- **Triângulo vermelho:** passar o mouse exibe o motivo (ou "Erro ao enviar mensagem" quando não há detalhe). Clicar no triângulo copia o texto e exibe "Erro copiado." (também em menu da mensagem → **Copiar erro**). Não existe botão **Reenviar**: mande a mensagem novamente.
- **Erros antes de chegar ao canal:** "Erro de conexão. Sem contato com servidor" ou "Erro inesperado no servidor (Erro `<código>`)". Com anexos, aparece "Erro ao subir arquivos" ou "Erro ao enviar" abaixo deles, e os arquivos continuam no editor para tentar de novo.
- **Falso erro sem ID:** quando uma mensagem volta sem identificador nem descrição de erro, a interface não exibe triângulo vermelho nem **Copiar erro** (a mensagem pode ficar sem tiques de entrega).
- **A Kinbox não envia mensagens "por fora":** só sai para o contato o que aparece na conversa.

| Canal | Comportamento quando o envio falha |
| --- | --- |
| **WhatsApp por QR Code (Clássica)** | Com o canal conectado e mensagem de até 4 horas, o ícone pode virar um relógio com "Tentando reenviar... (Tentativa n/4)" (até 4 tentativas) antes de ficar com o triângulo vermelho. |
| **WhatsApp oficial** | Fica direto com o triângulo vermelho, sem novas tentativas. O motivo mostrado na dica vem da Meta (em geral em inglês). |
| **WhatsApp por QR Code (Express)** | Fica direto com o triângulo vermelho, sem novas tentativas. |
| **Instagram e Messenger** | Fica direto com o triângulo vermelho, sem novas tentativas. |

- **O que costuma resolver:** atualizar a página (`F5`), limpar o cache, usar o Google Chrome (ou limpar o cache no Safari) e conferir a conexão de internet.

## Ainda não resolveu?

Se o problema continuar, fale com o suporte informando o nome do contato, o canal, o aviso exato que apareceu na tela e o horário do ocorrido.

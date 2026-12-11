---
title: "Copiloto Chat: sessões, histórico de 90 dias, ditado por voz, aprovações, tela atual e saldo"
description: Regras detalhadas da gaveta do Copiloto no topo da tela — renovação de 4 horas e virada do dia, retenção do histórico, limites e avisos do ditado por voz, cartões de confirmação, contexto de tela, FONTES e cobrança.
keywords: [copiloto chat, pergunte ao copiloto, sessão expirou, 4 horas, virada do dia, histórico de sessões, 90 dias, ditado por voz, 3 minutos, 10 mb, confirmar ação, ação destrutiva, envio externo, fluxo executável, vendo tela atual, fontes copiloto, saldo insuficiente, uso do copilot chat, privacidade entre clientes]
publico: llm
tipo: referencia
fontes:
  - KIN-8076
  - kinboxapp/kinbox-api-v2#676
  - kinboxapp/kinbox-web#1042
  - KIN-5598
  - kinboxapp/kinbox-api-v0#216
  - kinboxapp/kinbox-api-v2#684
codigo:
  - web:src/components/copilot/**
  - api:src/modules/copilot/**
verificado_em: 2026-12-11
---

Detalhes de referência de [Conversar com o Copiloto no topo da tela](/docs/copiloto/copiloto-chat). Este recurso é a gaveta **Copiloto** aberta pelo botão no topo direito da tela — diferente do menu de estrelas no editor da conversa (**Comandos de chat**, em [Usar o copiloto na conversa](/docs/copiloto/usar-o-copiloto-de-ia)).

## Acesso, permissões e estados da gaveta

- **Disponibilidade:** o botão no canto superior direito (dica **Pergunte ao Copiloto**) aparece em todos os workspaces e planos (fica oculto apenas no app de agente). Qualquer membro logado pode abrir e conversar, sem exigir permissão específica (a permissão **Copiloto** no papel serve para configurar funções do copiloto em **Configurações** → **Automação** → **Copiloto**, não para abrir a gaveta).
- **Permissões nas ações:** cada ação executada respeita as permissões e restrições do papel do membro, dentro do escopo de leitura, escrita e envio — nunca com escopo administrativo interno, financeiro ou de parceiro.
- **Estados exibidos no cabeçalho da gaveta:** **Pronto para ajudar**, **Pronto!**, **Respondendo...**, **Consultando...**, **Lendo informações...**, **Analisando...**, **Aguardando sua confirmação**, **Saldo insuficiente** e **Algo deu errado**.
- **Campo de mensagem:** texto sugerido conforme a tela (`"Pergunte ao copilot…"`, `"Pergunte algo ou peça uma ação nesta conversa..."`, `"... neste negócio..."`, `"Pergunte algo sobre este contato..."`, `"Descreva o que deseja criar ou ajustar..."`), com **Anexar arquivo**, **Ditar por voz**, **Enviar mensagem** e **Parar geração**.

## Sessão contínua, 4 horas e virada do dia

- **Escopo:** sessão única e contínua por membro enquanto navega pela Kinbox.
- **Renovação:** uma sessão nova começa após **4 horas sem atividade** ou na **virada do dia** (dia calendário no fuso horário de Brasília, `America/Sao_Paulo`, para todos os workspaces, mesmo com outro fuso configurado). A sessão anterior vai para o histórico.
- **Avisos na tela:** `"Sessões renovam após 4h sem atividade ou na virada do dia"`. Tentar enviar mensagem numa sessão vencida exibe `"Esta sessão expirou por inatividade ou virada do dia. Inicie uma nova conversa para continuar."`.
- **Nova conversa:** botão sempre visível no cabeçalho da gaveta, desativado quando a sessão já está vazia fora do painel de histórico ou enquanto carrega. Limpa a tela imediatamente e foca no campo de mensagem.

## Histórico de sessões (cerca de 90 dias)

- **Painel Histórico:** busca em `"Buscar nas sessões..."`, grupos **Hoje**, **Ontem**, **Últimos 7 dias** e **Anteriores**, selo **Atual** e, em telas de cliente, filtro **Todas** / **Deste negócio** / **Deste contato** / **Deste cliente**.
- **Visibilidade e quantidade:** lista apenas as sessões do próprio membro no workspace atual, no máximo **40 sessões** por vez.
- **Retenção:** as mensagens ficam guardadas por **cerca de 90 dias** (a tela não exibe data de expiração).
- **Retomar sessão:** reativa a sessão escolhida por mais **4 horas**.
- **Mensagens do histórico:** vazio **Nenhuma sessão anterior** (`"Suas conversas com o Copiloto aparecerão aqui."`); falha ao carregar **Não foi possível carregar o histórico** (`"Verifique sua conexão e tente novamente."`, botão **Tentar novamente**); falha ao retomar `"Não foi possível retomar esta sessão."`.

## Ditado por voz: limites e avisos

- **Comportamento:** grava áudio no idioma padrão português (`pt`) e insere o texto transcrito na posição do cursor no campo de mensagem, **sem enviar automaticamente**, para revisão (palavras parecidas podem ser trocadas na transcrição). Controles durante o uso: cronômetro, **Cancelar gravação (Esc)**, **Finalizar e transcrever**, **Transcrevendo áudio...** e **Cancelar transcrição (Esc)**.
- **Limites:** duração mínima de **600 ms**; duração máxima de **3 minutos (180 s)** com destaque visual nos últimos 15 s; tamanho máximo de **10 MB**.
- **Cobrança:** proporcional ao tempo de áudio gravado, exigindo saldo na carteira; o débito é lançado como **Uso do copilot (chat)**.
- **Avisos exibidos acima do campo** (fecham sozinhos em 6 s; botão **Fechar aviso**):
  - `"Permissão de microfone negada. Libere o acesso nas configurações do navegador."`
  - `"Nenhum microfone encontrado neste dispositivo."`
  - `"Não foi possível acessar o microfone. Verifique se outro aplicativo está usando-o."`
  - `"Seu navegador não suporta gravação de áudio neste ambiente."`
  - `"Áudio muito curto. Fale um pouco mais antes de finalizar."`
  - `"Limite de 3 minutos atingido. Transcrevendo áudio..."`
  - `"Não foi possível identificar fala no áudio. Tente novamente."`
  - `"Saldo insuficiente para transcrever o áudio."`
  - `"O áudio gravado excede o limite de 10 MB."`
  - `"Sua sessão expirou. Faça login novamente."`
  - `"Não foi possível transcrever o áudio. Tente novamente."`
  - `"Erro de conexão ao transcrever o áudio. Tente novamente."`

## Aprovações de escrita, formulários e Auditoria

- **Confirmação:** ações de escrita pedem confirmação em cartão **Confirmar ação** (**Alvo:**, **Alterações**, **Recusar**, **Aprovar**) ou no formulário guiado **Detalhes necessários** (**Cancelar**, **Continuar** — ações de baixo risco preenchidas pelo próprio formulário guiado podem ser confirmadas pelo próprio envio do formulário).
- **Prazo e quantidade:** cada confirmação vale por **30 minutos**. No máximo **5 ações de escrita comuns** podem ser propostas de uma vez; ações destrutivas ou de envio externo são propostas apenas **1 por vez**.
- **Selos e alerta de alvo diferente:**
  - **Ação destrutiva** para ações destrutivas;
  - **Envio externo** para mensagens, disparos, convites e templates;
  - **Fluxo executável** para bot ou automação ativa (rascunhos desativados não exibem esse selo);
  - Alvo diferente da tela aberta: `"Esta ação afeta {{target}}, diferente da tela aberta atual."` (ou `"Esta ação envolve múltiplos atendimentos ({{target}}). Revise antes de confirmar."`), com botão **Abrir {{target}}** e botão **Confirmar em {{target}}**.
- **Estados do cartão:** **Aprovado**, **Recusado**, `"Carregando prévia verificada..."`, `"Esta confirmação expirou ou não está mais disponível. Peça novamente ao Copiloto."`, `"Prévia indisponível — tente novamente"`, `"Ação cancelada ao continuar a conversa."` e `"Erro ao executar ação."`.
- **Auditoria:** toda escrita executada fica registrada em **Configurações** → **Auditoria** (ações do Copiloto, retenção padrão de **90 dias**).

## Privacidade entre clientes, tela atual e FONTES

- **Privacidade entre clientes:** ao trocar de atendimento, as mensagens anteriores sobre o cliente anterior ficam ocultas na conversa para evitar mistura entre atendimentos; se o membro pedir os dados do cliente anterior novamente, o Copiloto consulta de novo.
- **Tela aberta:** o chip **Vendo:** mostra a tela atual, com **Omitir esta tela na próxima mensagem**, aviso **Tela atual omitida para a próxima mensagem** e **Incluir**. A rota é enviada sem parâmetros extras e normalizada (aceita até 6 segmentos e 200 caracteres; rotas fora disso são ignoradas).
- **FONTES:** cartões com o rótulo **Fontes** (exibido em maiúsculas como **FONTES**) aparecem somente quando a resposta consulta a Central de Ajuda, com **no máximo 3 links** `https://` sem repetição. **Não aparecem em skins white-label (Mola/Port)**.

## Cobrança e Relatórios → Saldo

- Respostas do chat e ditado por voz exigem saldo na carteira do workspace.
- O consumo aparece em **Relatórios** → **Saldo** (exige **Gerenciar relatórios**; atalho **Ver relatório de uso** no histórico de recargas), na categoria **Copiloto**, lançado como **Uso do copilot (chat)**.

## Teste de conexão de canais

- O Copiloto testa até **10 canais** ativos de WhatsApp (**Express**, **Clássica** e **WhatsApp oficial**), Instagram e Facebook que o membro pode ver, apenas em modo diagnóstico (não reinicia nem reconecta). Detalhes completos na FAQ "Como testar se meu canal está conectado?".

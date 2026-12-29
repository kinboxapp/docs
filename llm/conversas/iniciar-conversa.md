---
title: "Iniciar conversa: canais aceitos, limite de números e erros"
description: Regras do Enviar mensagem (chat ativo) da Kinbox, com canais aceitos, restrições de chat ativo, limite de números no WhatsApp por QR Code, template no oficial e mensagens de erro.
keywords: [chat ativo, mensagem ativa, enviar mensagem, limite de números, mais de 10 números, apenas receptivo, em atendimento, campos obrigatórios no chat ativo, não é possível enviar mensagem para esse número, número inválido, número não cadastrado no whatsapp, 13 dígitos, nota pro time, enviar nota]
publico: llm
tipo: referencia
fontes:
  - KIN-8346
  - kinboxapp/kinbox-web#1256
  - lacuna suporte-04-53
  - web:src/components-old/inbox/NewMessageModal/index.tsx
  - web:src/components-old/inbox/NewMessageModal/NewMessageTemplate.tsx
  - web:src/pages/inbox/Conversations/index.tsx
  - api-v0:server/controllers/CallController.js
  - api-v0:server/controllers/**
codigo:
  - web:src/components-old/inbox/NewMessageModal/**
  - web:src/pages/inbox/Conversations/index.tsx
  - web:src/pages/settings/workspace/index.tsx
  - web:src/pages/settings/channels/whatsapp/EditWhatsApp.tsx
  - api-v0:server/controllers/CallController.js
  - api-v0:server/auxiliary/Utils.js
verificado_em: 2026-12-29
---

Referência complementar de [Iniciar uma conversa com um contato](/docs/conversas/iniciar-conversa).

## Canais aceitos e excluídos

- **Aceitos:** **WhatsApp** (oficial e por QR Code), **SMS** e **E-mail**.
- **Excluídos:** Instagram, Facebook, Telegram, Widget e demais canais não aparecem no campo **Canal**.
- **SMS:** cada mensagem consome **Créditos de SMS** (não o saldo da carteira). O SMS é só texto: a janela não mostra **Anexar** nem **Gravar Áudio** para canal de SMS.
- **Apenas Receptivo:** canais marcados com **Apenas Receptivo** ("Com essa opção marcada, o canal não pode enviar mensagem ativa e nem ser usado em campanhas.") não aparecem na lista **Canal**. Se uma requisição tentar usar esse canal pela API, retorna: "Esse canal não tem permissão para chat ativo".

## Permissões e restrições

- **Iniciar chat ativo:** sem ela, o botão **Enviar mensagem** não aparece na lista de conversas.
- **Enviar notas privadas:** exigida para usar **Nota pro time** na janela **Enviar mensagem**; sem ela, bloqueia com "Você não possui permissão para enviar notas.". A nota segue também a restrição de horário do papel que vale para mensagens.
- **Limitar canais que pode responder:** exibe no campo **Canal** apenas os canais permitidos para o papel.
- **Limitar horário que pode responder:** fora do horário permitido, bloqueia com "Você não pode enviar mensagens esse horário".
- **Restrições de chat ativo** (verificadas número a número):
  - **Somente pode iniciar chat ativo com conversa não atribuída a outro membro.** — se o número já tem conversa aberta nesse canal atribuída a outra pessoa (ex.: Mariana já atende `+55 11 90000-0001` nesse WhatsApp), bloqueia com "{número} - Em atendimento" (ou, em alguns casos, com "Você não tem permissão para realizar chat ativo para conversas em atendimento").
  - **Somente pode iniciar chat ativo com conversa não atribuída.** — bloqueia se o número já tem conversa aberta nesse canal atribuída a qualquer pessoa, inclusive o próprio membro (ex.: você mesmo já tem conversa aberta com `+55 11 90000-0001`), com "{número} - Em atendimento".
  - **Somente pode iniciar chat ativo com contato sem conversa atribuída.** — bloqueia se o contato já tem conversa aberta atribuída a outro membro em **qualquer** canal (ex.: Carlos está em atendimento com outra pessoa em outro canal), com "{número} - Em atendimento com {nome}".

## Vários números (separados por vírgula)

- **WhatsApp por QR Code:**
  - **1 a 3 números:** envia diretamente.
  - **4 a 10 números sem a permissão Campanhas:** bloqueado com "Você não tem permissão para enviar mensagem ativa para mais de um número ao mesmo tempo. Necessário a permissão de Gerenciar campanhas.".
  - **4 a 10 números com a permissão Campanhas:** exibe confirmação **Tem certeza?** com o texto "Enviar a mesma mensagem para muitos números em um curto intervalo de tempo pode gerar bloqueio do seu número pelo WhatsApp, tem certeza que deseja continuar?" (botão **Sim**).
  - **Mais de 10 números:** bloqueado com "Proibido. Para enviar para mais de 10 números crie uma campanha.".
- O limite de 3/10 números e a exigência de **Campanhas** valem só para o WhatsApp por QR Code. Para enviar a mesma mensagem a muitos contatos em qualquer canal, o caminho é **Campanhas**.

## WhatsApp oficial e campos obrigatórios

- **WhatsApp oficial:** substitui o texto livre por **Modelo de mensagem** ("Escolha um modelo de mensagem"), com **Cabeçalho**, **Corpo**, **Botões**, **Anexo** e **Pré-visualização**.
- **Campos obrigatórios no chat ativo** (**Configurações** → **Ambiente** → **Geral**, "Ao fazer chat ativo é obrigatório preencher os campos selecionados"): os campos selecionados aparecem na janela **Enviar mensagem** como obrigatórios.

## Nota pro time

- Com **Nota pro time** ligada na janela **Enviar mensagem**, o conteúdo fica como nota interna na conversa e não vai para o contato; o botão muda de **Enviar** para **Enviar nota**.
- Vale para texto, anexos e áudio. Mencionar um membro com `@` envia a notificação a ele.
- Exige a permissão **Enviar notas privadas** no papel e segue a mesma restrição de horário que vale para mensagens.
- No WhatsApp oficial, essa janela só envia template: ao trocar para um canal oficial, **Nota pro time** é desligada e o áudio e os anexos são descartados.

## Comportamento após envio

- Sem conversa aberta com o contato naquele canal: cria uma sessão nova **atribuída a quem enviou**, sem grupo e sem bot.
- Com conversa aberta naquele canal: a mensagem entra na última sessão não resolvida existente.
- Se algum número falhar, a janela não fecha e lista os números com erro.

## Avisos e mensagens exatas

- **Rótulos da janela:** botão **Enviar mensagem** (lápis no topo da lista) abre a janela **Enviar mensagem** com **Canal**, **Contato** (**Nome do contato (Opcional)**), **Número** (placeholder "Número com DDD" e seletor de país) e botão **Enviar** (sucesso genérico: "Mensagem enviada.").
- **Formatação do número:** a Kinbox coloca o código do país (`+55` por padrão) antes de enviar; números de WhatsApp precisam ter entre 10 e 13 dígitos (sem DDD, o número não é reconhecido).
- **Falhas ao enviar:** quando algum número falha, a janela continua aberta mostrando `"Os seguintes números tiveram erros ao enviar. Verifique se os números estão corretos:"` seguida de uma linha `<número> - <motivo> ❌` para cada falha (por exemplo, `+55 11 90000-0001 - Número não cadastrado no whatsapp`).

| Situação | Mensagem exata |
| --- | --- |
| Envio para contato selecionado | "Mensagem enviada para {{name}}." + "Clique aqui" "para ir para a conversa." |
| Envio para número digitado | "Mensagem enviada para o número {número}" |
| Envio para e-mail | "Mensagem enviada para o e-mail {email}" |
| Nota registrada para contato escolhido | "Nota registrada na conversa." |
| Nota registrada para número ou e-mail | "Nota registrada na conversa com" seguido do número ou e-mail |
| Tentativa de enviar nota sem a permissão **Enviar notas privadas** | "Você não possui permissão para enviar notas." |
| Cabeçalho da lista de falhas | "Os seguintes números tiveram erros ao enviar. Verifique se os números estão corretos:" |
| Número com menos de 10 ou mais de 13 dígitos | "Número de telefone inválido" |
| Número sem WhatsApp (ou sem DDD) | "Número não cadastrado no whatsapp" |
| Falha ao validar ou enviar para o número | "Não é possível enviar mensagem para esse número" |
| Erro ao consultar o número no canal | "Falha ao consultar número" |
| Fora do horário permitido | "Você não pode enviar mensagens esse horário" |
| Canal **Apenas Receptivo** (sem permissão para ativo) | "Esse canal não tem permissão para chat ativo" |
| Número em atendimento com restrição de chat ativo | "{número} - Em atendimento" / "{número} - Em atendimento com {nome}" / "Você não tem permissão para realizar chat ativo para conversas em atendimento" |
| QR Code com 4 a 10 números sem **Campanhas** | "Você não tem permissão para enviar mensagem ativa para mais de um número ao mesmo tempo. Necessário a permissão de Gerenciar campanhas." |
| QR Code com mais de 10 números | "Proibido. Para enviar para mais de 10 números crie uma campanha." |

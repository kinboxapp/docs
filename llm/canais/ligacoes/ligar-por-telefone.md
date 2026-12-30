---
title: "VoIP: saldo mínimo, transcrição, número com nono dígito e erros"
description: Regras da ligação por telefone (VoIP) na Kinbox, com o saldo mínimo, como a cobrança e a transcrição funcionam, como o número é ajustado, o SIP reserva e as mensagens de erro.
keywords: [voip, saldo mínimo voip, você precisa ter mais saldo na carteira para fazer chamadas, seu saldo acabou a chamada será encerrada, não foi possível registrar a cobrança da ligação, você não tem permissão para fazer chamadas voip, nono dígito, número de telefone não informado, número inexistente ou inválido, ocupado ou recusado pelo contato, permita o acesso ao microfone para ligar, iniciando chamada, transcrever, não foi possível transcrever a chamada, esta ligação já está sendo transcrita, esta ligação não tem gravação, sip reserva, falha conexão voz]
publico: llm
tipo: referencia
fontes:
  - KIN-8356
  - kinboxapp/kinbox-api-v2#895
  - KIN-7896
  - kinboxapp/kinbox-web#989
  - kinboxapp/kinbox-api-v2#633
  - web:src/components/whatsappCall/CallContactButton.tsx
  - web:src/components-old/chat/side/DetailsTitle.tsx
  - web:src/pages/settings/channels/voip/VoipCall.tsx
  - web:src/pages/settings/channels/voip/CallModal.tsx
  - web:src/pages/settings/channels/voip/VoipCallDetailsDrawer.tsx
  - api:src/modules/voip/voip.service.ts
  - web:src/pages/settings/channels/voip/voip.helper.ts
  - api:src/modules/copilot/copilot.service.ts
  - lacuna suporte-06-16
codigo:
  - web:src/components/whatsappCall/CallContactButton.tsx
  - web:src/components-old/chat/side/DetailsTitle.tsx
  - web:src/lib/voip.ts
  - web:src/pages/settings/channels/voip/**
  - web:src/pages/settings/voip/**
  - web:src/pages/inbox/MessageVoipCall.tsx
  - api:src/modules/voip/**
  - api:src/modules/copilot/copilot.service.ts
verificado_em: 2026-12-29
---

Detalhes de referência da página [Ligar para um contato por telefone (VoIP)](/docs/canais/ligacoes/ligar-por-telefone).

## Quem pode e onde o botão aparece

- **Ligar por VoIP:** exige ser proprietário do workspace ou ter a permissão **Pode ligar para o contato** ([Referência de permissões](/docs/administracao/referencia-de-permissoes)). Não exige plano de ligações.
- **Configurar VoIP:** a tela **Configurações** → **Chat** → **Voip** exige **Gerenciar Canais** ou proprietário, e os ajustes valem para o workspace inteiro (veja [Configurações de VoIP: gravação, resumo por IA e SIP reserva](/docs/canais/ligacoes/configuracoes-voip)).
- **Navegador:** as ligações são feitas na Kinbox pelo navegador, usando o microfone do computador.
- **Não recebe ligações:** o VoIP da Kinbox apenas faz ligações para o telefone do contato e não recebe ligações telefônicas (veja [Ligações na Kinbox: WhatsApp oficial e telefone](/docs/canais/ligacoes/visao-geral)).
- **Comportamento do botão de telefone na conversa:**
  - Aparece no painel do contato quando o contato tem telefone cadastrado **ou** quando a conversa é de canal de WhatsApp oficial com o recurso de ligações liberado.
  - Em conversa de **WhatsApp oficial com o recurso liberado**, o botão abre um menu com **Ligar pelo WhatsApp** e **Ligar por telefone (VoIP)**. O menu só aparece quando o contato tem telefone no cadastro e o membro tem a permissão **Pode ligar para o contato**; sem isso, o botão vai direto para a ligação pelo WhatsApp ou mostra o motivo.
  - Nas **demais conversas** (qualquer canal, desde que o contato tenha telefone no cadastro), clicar no botão inicia a ligação VoIP diretamente, sem menu.
  - Sem a permissão **Pode ligar para o contato** e sem ligação pelo WhatsApp possível naquela conversa, o botão fica desativado com a dica `"Você não tem permissão para fazer chamadas de voz."`.
- A ligação VoIP independe do canal da conversa (usa o telefone cadastrado no contato) e permite apenas uma ligação por vez (`"Encerre a ligação atual antes de iniciar outra"`).

## Saldo mínimo e cobrança

- **Saldo mínimo para iniciar:** é preciso ter pelo menos **R$ 0,60** de [saldo na carteira](/docs/conceitos/saldo-e-creditos) para iniciar uma ligação VoIP. Abaixo disso, aparece `"Você precisa ter mais saldo na carteira para fazer chamadas."`.
- **Encerramento por saldo baixo:** durante a ligação, se o saldo da carteira estiver em **R$ 0,50 ou menos** no momento de uma cobrança, a ligação é encerrada (com o aviso `"Seu saldo acabou. A chamada será encerrada."` e a cobrança daquele minuto).
- **Cobrança:** cobrada por minuto, a partir do atendimento do contato. Ligações não atendidas não são cobradas. Na carteira e no relatório de saldo, o lançamento aparece como `"Voip"`. Para recarregar, veja [Adicionar saldo e créditos de SMS](/docs/assinatura/adicionar-saldo).
- **Regra por minuto:** na ligação por telefone (VoIP), a cobrança começa no atendimento com o primeiro minuto (mínimo de 60 s) e segue com um débito a cada minuto, sem diferença por destino nem por quantidade de membros. A contagem de minutos não soma um minuto a mais, e o mesmo minuto da ligação não é cobrado duas vezes.
- **Falha momentânea na cobrança:** na ligação por telefone (VoIP), uma falha de rede ou instabilidade temporária ao cobrar um minuto não encerra a ligação; a Kinbox tenta cobrar novamente após **2 segundos** e **5 segundos**.
- **Quando a ligação é encerrada por cobrança:** na ligação por telefone (VoIP), a ligação só é encerrada por cobrança em dois casos: quando o saldo da carteira acaba (`"Seu saldo acabou. A chamada será encerrada."`) ou após **3 minutos seguidos** sem conseguir registrar a cobrança (`"Não foi possível registrar a cobrança da ligação. A chamada será encerrada."`).
- **Áudio gravado:** a Kinbox não toca áudio gravado na ligação por telefone; a conversa é ao vivo, pelo microfone do navegador.

## Formatação do número e nono dígito

- Antes de iniciar a ligação, a Kinbox limpa o telefone do cadastro do contato removendo símbolos, o prefixo internacional `"00"` e zeros à esquerda.
- Em números do Brasil (com código `55` ou com DDD seguido de 8 ou 9 dígitos), quando o número local tem 8 dígitos e começa com `6`, `7`, `8` ou `9`, a Kinbox insere o nono dígito (`9`) automaticamente.
- Outros formatos recebem apenas o prefixo `+`.
- Se o telefone estiver vazio, a tentativa falha com `"Número de telefone não informado"`.

## Mensagens de erro

| Mensagem | Quando aparece |
| --- | --- |
| `"Você não tem permissão para fazer chamadas voip."` | Tentativa de ligar sem a permissão **Pode ligar para o contato**. |
| `"Você não tem permissão para fazer chamadas de voz."` (dica no botão desativado) | Sem a permissão **Pode ligar para o contato** e sem ligação pelo WhatsApp disponível na conversa. |
| `"Você precisa ter mais saldo na carteira para fazer chamadas."` | Saldo na carteira abaixo de **R$ 0,60** ao tentar iniciar. |
| `"Encerre a ligação atual antes de iniciar outra"` | Já existe outra ligação (VoIP ou WhatsApp) em andamento. |
| `"Seu saldo acabou. A chamada será encerrada."` | Na ligação por telefone (VoIP), saldo na carteira chegou a **R$ 0,50 ou menos** durante a ligação. |
| `"Não foi possível registrar a cobrança da ligação. A chamada será encerrada."` | Na ligação por telefone (VoIP), 3 minutos seguidos sem conseguir registrar a cobrança durante a ligação. |
| `"Saldo insuficiente."` | Saldo insuficiente durante ligação com **Usar SIP reserva** ativado. |
| `"Falha conexão voz"` | Falha na conexão de voz com **Usar SIP reserva** ativado. |
| `"Número de telefone não informado"` | Contato sem telefone informado ao tentar iniciar a ligação. |
| `"Contato sem telefone."` | Na ligação por telefone (VoIP), falha ao iniciar porque o contato não tem telefone cadastrado. A janela fecha sozinha após cerca de 3 segundos. |
| `"Permita o acesso ao microfone para ligar."` | Na ligação por telefone (VoIP), microfone bloqueado ou ausente no navegador ao iniciar a ligação. A janela fecha sozinha após cerca de 3 segundos. |
| `"Não foi possível conectar ao serviço de ligações. Tente de novo."` | Na ligação por telefone (VoIP), outra falha de conexão ao iniciar a ligação. A janela fecha sozinha após cerca de 3 segundos. |
| `"Ocupado ou recusado pelo contato."` | Na ligação por telefone (VoIP), linha ocupada ou ligação recusada pelo contato. Aparece no lugar de `"Ligação encerrada"` e a janela fecha sozinha após cerca de 3 segundos. |
| `"O contato recusou a ligação."` | Na ligação por telefone (VoIP), o contato recusou a ligação. Aparece no lugar de `"Ligação encerrada"` e a janela fecha sozinha após cerca de 3 segundos. |
| `"Telefone desligado, fora de área ou sem resposta."` | Na ligação por telefone (VoIP), o telefone do contato está desligado, fora de área ou não respondeu. Aparece no lugar de `"Ligação encerrada"` e a janela fecha sozinha após cerca de 3 segundos. |
| `"Número inexistente ou inválido."` | Na ligação por telefone (VoIP), o número discado não existe ou é inválido. Aparece no lugar de `"Ligação encerrada"` e a janela fecha sozinha após cerca de 3 segundos. |
| `"A operadora bloqueou a ligação."` | Na ligação por telefone (VoIP), a operadora bloqueou a ligação. Aparece no lugar de `"Ligação encerrada"` e a janela fecha sozinha após cerca de 3 segundos. |
| `"Serviço de ligações indisponível. Avise o suporte."` | Na ligação por telefone (VoIP), o serviço de ligações está indisponível. Aparece no lugar de `"Ligação encerrada"` e a janela fecha sozinha após cerca de 3 segundos. |
| `"A operadora não completou a ligação. Tente de novo."` | Na ligação por telefone (VoIP), a operadora não completou a ligação. Aparece no lugar de `"Ligação encerrada"` e a janela fecha sozinha após cerca de 3 segundos. |
| `"Não foi possível completar a ligação (<código>)."` | Na ligação por telefone (VoIP), outro motivo impediu a ligação de completar, exibindo o número da falha entre parênteses. Aparece no lugar de `"Ligação encerrada"` e a janela fecha sozinha após cerca de 3 segundos. |
| `"Saldo insuficiente"` | Saldo da carteira de **R$ 0,20 ou menos** ao clicar em **Transcrever**. |
| `"Esta ligação já está sendo transcrita. Aguarde alguns instantes."` | Clique em **Transcrever** enquanto outra transcrição da mesma ligação já está em andamento (não inicia outra nem cobra de novo). |
| `"Esta ligação não tem gravação"` | Tentativa de transcrever uma ligação sem gravação. |
| `"Não foi possível transcrever a chamada"` | Erro ao processar a transcrição da gravação. |
| `"Não há gravação disponível"` / `"Verifique se a gravação está habilitada no canal de voip."` | Abertura do painel **Ligação de voz** de uma ligação sem áudio gravado. |

## Transcrição e resumo

- A transcrição no VoIP é **manual**: abra a mensagem **Ligação de voz** na conversa e clique em **Transcrever** (disponível quando a ligação foi gravada).
- A transcrição é feita em **português** e gera a **Transcrição** (falas separadas por pessoa com horário; clicar em uma fala leva o áudio até aquele ponto) e o **Resumo** com sentimento (**Positivo**, **Negativo** ou **Neutro**).
- **Custo e saldo mínimo:** a transcrição gasta saldo da carteira por minuto de áudio arredondado para cima (lançamento `"Transcrição de chamada de voz"`) e o resumo também gasta saldo da carteira (lançamento `"Resumo da transcrição de chamada de voz"`). É necessário ter saldo **acima de R$ 0,20** na carteira para iniciar a transcrição.
- **Cobrança única da transcrição:** cada ligação tem a transcrição cobrada uma única vez. Se a ligação já foi transcrita, **Transcrever** devolve a transcrição existente sem nova cobrança; se outra transcrição da mesma ligação estiver em andamento, exibe `"Esta ligação já está sendo transcrita. Aguarde alguns instantes."` sem iniciar outra nem cobrar de novo; se a transcrição falhar, não há cobrança e é possível tentar de novo.
- **Personalizar resumo:** as instruções em **Configurações** → **Chat** → **Voip** → **Personalizar resumo** → **Instruções para a IA** (até 10.000 caracteres) valem para o resumo gerado pelo botão **Transcrever**. Alterar **Instruções para a IA** não muda resumos já gerados, e a transcrição automática das ligações do WhatsApp oficial usa o resumo padrão.
- As gravações podem ser baixadas em **Baixar áudio** (no painel **Ligação de voz**) ou em **Relatórios** → **Ligações** ([Relatório de ligações](/docs/relatorios/ligacoes)), para quem tem a permissão **Gerenciar relatórios** (**Baixar** / **Ver**, filtro `"Telefone (VoIP)"`), com o nome de arquivo `ligacao-voip-<id>.<extensão>`.

## SIP reserva

- Enquanto a opção **Usar SIP reserva** (**Configurações** → **Chat** → **Voip**) estiver ligada, todas as ligações VoIP do workspace saem pela rota reserva, sem gravação. Ligue só quando o VoIP estiver fora do ar e desligue depois.
- Na rota reserva, **a gravação não é feita** (mesmo com **Gravar chamadas** ligado) e os avisos de erro passam a ser `"Saldo insuficiente."` e `"Falha conexão voz"`.

## Registro na conversa e estados

- Na janela da ligação por telefone (VoIP), enquanto conecta antes de discar aparece `"Iniciando chamada…"` (desligar nesse momento cancela sem discar o número), depois `"Chamando <número>…"` e, ao encerrar sem motivo especial, `"Ligação encerrada"`. Quando a ligação não completa ou falha ao iniciar, a janela exibe o motivo e fecha sozinha após cerca de **3 segundos**.
- Cada ligação VoIP cria a mensagem **Ligação de voz** na conversa aberta (não enviada ao contato), com os estados: `"Chamando..."`, `"Em andamento"`, duração da ligação concluída, `"Não atendeu"` ou `"Ligação falhou"`.
- Se uma ligação permanecer em `"Chamando..."` por mais de **10 minutos** sem atualização, a mensagem passa automaticamente a mostrar `"Não atendeu"`.

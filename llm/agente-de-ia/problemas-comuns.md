---
title: "Diagnóstico do agente: saldo, canal com outro agente, gerenciado pelo parceiro, agente em uso"
description: Matriz de diagnóstico do agente de IA da Kinbox, com causa, como confirmar, mensagem exata e o que fazer para cada sintoma.
keywords: [diagnóstico agente, agente não responde, saldo insuficiente, mover canal de agente, também atendido pelo bot, gerenciado pelo parceiro, agente em uso, execução do agente, houve falha durante a execução, logs não encontrados, resposta errada, agente inventa, agente inventa informação, resposta muito longa, instruções conflitantes, agente encerra a conversa sozinho, agente passa tudo para humano, condição de saída, avaliar antes de responder, follow-up não disparou, follow-up pulado, erro do modelo, houve um erro ao processar a mensagem]
publico: llm
tipo: solucao-de-problema
fontes:
  - web:src/pages/agents/components/AgentStatusTag.tsx
  - web:src/pages/agents/components/connections/ConnectionPicker.tsx
  - web:src/pages/agents/useRemoveAgent.tsx
  - api:src/modules/agents/agent.runner.ts
  - api-v0:server/modules/chat/chatBotHandler.js
  - web:src/pages/inbox/AgentExecution/AgentExecutionDrawer.tsx
  - lacuna suporte-06-01
  - lacuna suporte-06-10
  - lacuna suporte-06-11
  - lacuna suporte-06-13
codigo:
  - web:src/pages/agents/components/AgentStatusTag.tsx
  - web:src/pages/agents/components/connections/**
  - web:src/pages/agents/useRemoveAgent.tsx
  - api:src/modules/agents/agent.runner.ts
  - api:src/modules/agents/agents.service.ts
  - api:src/modules/agents/agent-bot.service.ts
  - api:src/modules/agents/flow/**
  - web:src/pages/agents/flow/drawers/**
  - api-v0:server/modules/chat/chatBotHandler.js
  - api-v0:server/modules/chat/botFlowV2.js
  - web:src/pages/inbox/AgentExecution/**
verificado_em: 2026-11-26
---

Matriz de diagnóstico complementar de [O agente não responde ou responde errado](/docs/agente-de-ia/problemas-comuns).

## Matriz de diagnóstico

| Se acontece... | Causa | Como confirmar / mensagem exata | O que fazer |
| --- | --- | --- | --- |
| Agente não responde e status está **Sem canais** | Nenhum canal conectado | Cartão **Canais conectados** vazio; interruptor não aparece | Conectar pelo menos um canal no agente. |
| Agente não responde e status está **Pausado** | Interruptor desligado | Dica `"Agente pausado nos canais conectados"` | Ligar o interruptor **Atendendo nos canais conectados**. |
| Agente parou de responder (no canal ou no teste) | Saldo em **R$ 1,00 ou menos** | No teste: **Saldo Insuficiente** / `"O agente não respondeu porque o saldo acabou. Faça uma recarga para continuar."` (em agente gerenciado pelo parceiro, pode ser o saldo da carteira do parceiro) | Conferir em **Configurações** → **Assinatura**, na seção **Carteira** (permissão **Assinatura**), e recarregar (ou acionar o parceiro). |
| Agente não responde num canal que antes atendia | Canal foi movido para outro agente de texto (cada canal tem um único agente de texto para as mensagens; no WhatsApp oficial com ligações, um agente de voz à parte atende as ligações) | Canal sumiu de **Canais conectados**; em **Conectar canal** mostra `"Em uso pelo agente {{name}}"`; mover abre **Mover canal de agente**, que avisa de qual agente de texto o canal vai sair | Escolher qual agente deve atender o canal e mover se necessário. |
| Agente conectado e ligado, mas outro fluxo responde no canal | Outro bot ativo está acima na lista de bots | Em **Conectar canal** aparece `"Também atendido pelo bot {{name}}"`; na lista de **Bot**, o bot com etiqueta **Agente de IA** está abaixo de outro bot ativo para o mesmo canal | Subir o bot do agente na lista de bots ou desativar o outro bot. |
| Mensagem nova do contato não chama o agente | Sessão já estava aberta ou foi reaberta (ou mensagem veio do celular do número) | Conversa sem mensagem de início do agente | Esperado: o agente só entra quando o contato abre uma sessão nova. |
| Agente não responde em grupo de WhatsApp | Bot do agente não atende grupos | Conversa é de grupo | Esperado: agente de IA não responde em grupos de WhatsApp. |
| Agente parou no meio da sessão após resposta ou transferência | Um membro respondeu na conversa (nota interna não conta) ou o agente usou **Transferir para humano**, **Mover para grupo** ou **Transferir** (para **Membro** ou **Grupo**) | Mensagem comum de membro ou mensagem de transferência na conversa | Esperado: o agente desliga nessa sessão e só volta numa sessão nova. |
| Agente executa ações, mas não envia mensagens ao contato | **Modo silencioso** ligado | Selo **Silencioso** (`"Não envia mensagens"`) no topo do chat de teste | Desligar **Modo silencioso** em **Abrir configuração** → **Comportamento** e clicar em **Salvar**. |
| Agente não lembra conversas anteriores do contato | **Usar apenas mensagens da sessão atual** ligado | Opção ligada em **Configurações** → **Comportamento** | Desligar a opção se o histórico anterior for necessário. |
| Agente demora para responder | **Agrupar mensagens em sequência** com tempo alto (até 300 s; cada nova mensagem reinicia a espera) | Valor configurado em **Configurações** → **Comportamento** | Reduzir o tempo ou ajustar para `0`. |
| Agente ignora informação que está no conhecimento | Conhecimento ainda em processamento (ícone girando) ou com erro | Ícone girando ou item riscado com selo `"Error"` e dica `"Ocorreu um erro ao treinar o conhecimento"` | Esperar terminar; em caso de erro, remover no **X**, revisar arquivo/URL/legenda e adicionar novamente. |
| Arquivo recusado ao subir no conhecimento | Acima de 5 MB ou formato fora de `.pdf`, `.txt`, `.docx` (inclusive `.md`) | `"O tamanho do arquivo é maior que o permitido. O Máximo é 5MB."` / `"O arquivo não é suportado."` | Reduzir o arquivo ou salvar `.md` como `.txt`. |
| Agente responde sem usar ação do Google Calendar ou HubSpot | Conexão do app está expirada ou pendente | No campo **Conexão** da ferramenta aparece `"(expirada)"` ou `"(pendente)"`; as ações são ignoradas em silêncio sem aviso | Reconectar a conta em **Conexão** (permitir pop-ups; erros possíveis: `"Permita popups para autenticar"`, `"Falha na conexão"`, `"Tempo esgotado para autenticar"`). |
| Ferramenta HTTP aparece sem nome no agente e não roda | A ferramenta HTTP foi excluída do workspace | Item sem nome no cartão **Ferramentas**; agente ignora em silêncio | Retirar o item do agente e cadastrar novamente se necessário. |
| Blocos ou ferramentas do Kinbox Agenda bloqueados | Kinbox Agenda não está ativo no workspace | Aviso `"Adicione o Agenda ao seu plano"` e botão **Liberar potencial agora** | Pedir ao proprietário para entrar na Kinbox uma vez; se continuar, falar com o suporte da Kinbox (veja [Kinbox Agenda: visão geral](/docs/agenda/kinbox-agenda)). |
| Agente não transfere quando deveria | Ferramenta **Transferir para humano** não adicionada ou **Condição** vaga | Verificar cartão **Ferramentas** e painel **Inspeção** | Adicionar a ferramenta e detalhar a **Condição**. |
| Fluxograma não publica | Bloco incompleto, ciclo sem espera ou regra de saída violada | `"Resolva os problemas de todas as etapas antes de publicar"`, `"Não é possível publicar: existe um loop infinito no fluxo."` e demais mensagens de publicação | Corrigir os blocos/setas indicados (ver [Ações do fluxograma](/docs/agente-de-ia/acoes-do-fluxograma)). |
| Fluxograma parou com erro no meio da execução | Mesmo bloco rodou mais de 3 vezes na mesma rodada, ou bloco falhou sem seta **Erro** | Painel **Execução do agente** / **Inspeção** com erro | Revisar laços e adicionar seta **Erro** ou bloco **Erro não tratado** (lembrando que **Requisição HTTP** com falha segue pela saída normal). |
| Não consegue excluir o agente | Outro bot ou outro agente referencia este agente | Janela **Agente em uso** (`"Tire o agente destes fluxos antes de excluir:"`) ou erro da API `"Este agente é usado em: {{nomes}}. Tire o agente desses fluxos antes de excluir."` (o bot gerenciado do próprio agente não bloqueia) | Remover o agente dos bots (bloco **Agente de IA**) e dos fluxogramas (**Executar outro agente** / **Subagente**) listados e tentar novamente. |
| Não vê o fluxograma, os cartões de edição nem **Inspecionar** na conversa | Agente é **Gerenciado pelo parceiro** (ou é **Agente de voz**, no caso do fluxograma/ferramentas) | Selo **Gerenciado pelo parceiro** ou **Voz** na lista | Em agente gerenciado pelo parceiro, o cliente só pode testar; falar com o parceiro. |
| Erro ao conectar canal no agente | A conexão não foi concluída | Mudança é desfeita e nenhum canal fica conectado | Repetir ou acionar o suporte informando nome do agente e do canal. |
| **Executar bot** ou **Resolver conversa** não fazem nada no teste | Ignorados na simulação | Aviso na **Inspeção**: `"Esta ferramenta não é executada na simulação. Para testar use um canal real nas conexões do agente."` | Testar conectando o agente a um canal real de teste. |
| Ajustes do bloco **Avançado** na simulação não mudam o comportamento | O bloco **Avançado** não muda a resposta do agente no teste | Gaveta **Ajustes da simulação** → **Avançado** | Na simulação, use **Campos da conversa** e **Campos de contato**. |
| Teste criou evento ou chamou sistema real | Google Calendar, HubSpot e ferramenta HTTP / **Requisição HTTP** rodam de verdade no teste (o **Agendar follow-up** dispara só dentro da simulação) | Eventos/chamadas reais durante teste no editor | Testar com dados descartáveis; criar/reagendar/cancelar do **Kinbox Agenda** (ferramentas e fluxograma) são simulados. |
| **Inspecionar** sumiu da conversa | Logs expiraram após 60 dias | Mensagem de início do agente sem botão **Inspecionar** | Esperado: histórico de execução fica disponível por 60 dias. |
| **Agente de voz** não atende ligações | Recurso em teste não liberado, número em coexistência, sem plano de **Ligações WhatsApp** ou saldo em **R$ 0,50 ou menos** sem franquia | `"Ligações do WhatsApp ainda não estão liberadas para este workspace"`, `"Em coexistência com o app WhatsApp Business: {{channels}}. A Meta não oferece ligações nesse modo."`, `"Para usar as ligações, o ambiente precisa assinar um dos planos de Ligações WhatsApp."` | Conferir os requisitos em [Agente de voz para as ligações do WhatsApp (Beta)](/docs/agente-de-ia/agente-de-voz). |
| Agente parou com erro do modelo | O modelo de IA falhou mesmo após tentativas automáticas | Mensagem de sistema na conversa `"Houve um erro ao processar a mensagem pelo Agente de IA"` e registro `"Houve falha durante a execução."` | Trocar o **Modelo** nas configurações do agente (veja a seção **Falha do modelo de IA**). |
| Follow-up não disparou | Fluxo saiu do bloco, bot foi interrompido, follow-up foi removido ou há **Agendar follow-up** pendente (somente follow-ups do fluxograma) | Mensagem de retomada não enviada após o prazo | Conferir as causas na seção **O follow-up do fluxograma não disparou, foi pulado ou veio depois da resposta**. |
| Agente respondeu depois que a equipe respondeu pelo celular | Em canais de **WhatsApp por QR Code**, mensagens enviadas pelo aparelho entram como **Celular** e não desligam o bot do agente | Mensagem com remetente **Celular** seguida de nova resposta do agente | Colocar um bloco **Decisão** com a condição **Tags** antes do bloco **Agente de IA** no bot e aplicar a tag nas conversas atendidas pelo celular. |

## Respostas erradas, inventadas ou longas demais

As causas mais comuns de o agente errar, inventar informações ou mandar textos longos demais são:

- **Instruções que se contradizem:** duas regras dizem coisas opostas ou regras de horário e agenda nas **Instruções** diferem das regras reais da empresa.
- **Informação ausente ou regra vaga:** o agente precisa de um dado que não está nas **Instruções** nem no **Conhecimento** (por exemplo, quais convênios a empresa atende), ou a orientação ficou aberta demais.
- **Conhecimento ainda indisponível:** o agente consulta apenas itens prontos; item com ícone girando (em processamento) ou riscado com selo **Error** não entra na resposta.

Como corrigir:

- Reescreva as **Instruções** com regras claras e inclua explicitamente o que o agente **não** deve fazer ou prometer (regras do que não fazer).
- Acrescente a informação que falta nas **Instruções** ou no **Conhecimento**.
- Para encurtar respostas longas demais, peça mensagens curtas e uma pergunta por vez diretamente nas **Instruções**. A Kinbox não tem campo de tamanho máximo de resposta nas configurações do agente. Instruções muito extensas e muitas mensagens na memória também aumentam o consumo de saldo.
- Abra o botão **Inspecionar** na mensagem de início do agente na conversa ou no chat de teste (disponível por 60 dias) para ver o que o agente consultou e como decidiu.

Veja [Criar um agente de IA](/docs/agente-de-ia/criando-seu-agente-de-ia) e [Testar o agente antes de ativar](/docs/agente-de-ia/testar).

## O agente encerra, transfere ou não segue o fluxo

| Se acontece... | Causa | O que fazer |
| --- | --- | --- |
| Agente encerra logo após a primeira resposta | Bloco **Subagente** ou **Coletar dados** sem nenhuma seta **Condição LLM**, saindo direto pela **Transição direta** ligada a **Encerrar agente** ou ao fim (sem **Condição LLM**, o fluxo vai direto pela **Transição direta**, sem a IA decidir) | Adicionar setas **Condição LLM** para controlar quando sair do bloco ou alterar o destino da **Transição direta**. |
| Agente transfere ou muda de bloco fora de hora | **Condição** da seta **Condição LLM** ou da ferramenta **Transferir para humano** escrita de forma vaga | Reescrever a **Condição** descrevendo uma situação concreta com verbo de ação. |
| Bloco responde quando deveria sair antes, ou ignora a condição depois de responder | **Avaliar antes de responder** (disponível apenas em **Condição LLM** ou **Condição lógica** saindo de **Subagente** ou **Coletar dados**): ligado, avalia antes da resposta e, se verdadeira, pula o bloco sem chamar o modelo (e não volta a avaliar depois da resposta); desligado (padrão), o bloco responde primeiro e a condição é avaliada sobre a conversa e a resposta | Marcar **Avaliar antes de responder** quando quiser sair direto antes de o bloco responder, ou deixar desmarcado para avaliar após a resposta. |
| Agente não sai do bloco mesmo quando a condição parece verdadeira | Há dado **Obrigatório** pendente em **Subagente** ou **Coletar dados**; enquanto faltar um dado obrigatório, as condições de saída (**Condição LLM** e **Condição lógica**) ficam bloqueadas e o agente continua pedindo o dado | Conferir os campos marcados como **Obrigatório** (em **Coletar dados**, todos os campos contam para liberar a saída) e desmarcar **Obrigatório** nos dados opcionais. |
| Contato para de responder e a conversa fica parada no bloco | Não há seta **Sem resposta** no bloco (em **Subagente**, **Coletar dados** ou **Aguardar mensagem do cliente**, ela só dispara depois de todos os follow-ups do bloco) | Adicionar uma seta **Sem resposta** configurando **Duração**, **Unidade** e, se necessário, **Repetir** (**Número máximo de tentativas** de 1 a 10), **Escalonar** e **Considerar horários**. |
| Agente sai do fluxo antes de concluir o que falta | Uma regra nas **Instruções** manda encerrar ou passar adiante assim que os campos forem preenchidos | Remover esse comando das **Instruções** e deixar a saída sob controle das setas do fluxograma (a ordem de avaliação é **Condição lógica**, depois **Condição LLM**, depois **Transição direta**). |

Exemplos de redação para o campo **Condição** (em setas **Condição LLM** e na ferramenta **Transferir para humano**):

- **Vago:** `"cliente interessado"` → **Claro:** `"Quando o cliente demonstrar interesse em contratar"`.
- **Vago:** `"quer atendimento humano"` → **Claro:** `"Quando o cliente pedir para falar com uma pessoa"`.
- **Claro (exemplo da tela):** `"Quando o cliente confirmar que quer agendar uma reunião"`.

## O follow-up do fluxograma não disparou, foi pulado ou veio depois da resposta

As regras abaixo valem apenas para follow-ups configurados no fluxograma (**Subagente**, **Coletar dados**, **Aguardar mensagem do cliente** e **Setar follow-ups**). Agendamentos feitos pela ferramenta **Agendar follow-up** seguem regras próprias.

- **O fluxo saiu do bloco:** o follow-up do fluxograma só é enviado se a conversa continuar no mesmo bloco que o agendou. Se o fluxo terminou, avançou para outro bloco ou o contato respondeu antes, o envio é descartado.
- **O bot foi interrompido na conversa:** se um membro respondeu pela Kinbox, a conversa foi resolvida ou houve transferência que desliga o agente, o follow-up não é enviado e os demais temporizadores são cancelados.
- **Follow-up removido depois de agendado:** se você removeu o follow-up do desenho do fluxograma após ele ter sido agendado, ele não é enviado.
- **Ferramenta Agendar follow-up pendente:** quando há um agendamento pendente da ferramenta **Agendar follow-up** num bloco de espera, os follow-ups por tempo daquele bloco ficam suspensos até a hora combinada.
- **Prazo da seta Sem resposta e horários:** a seta **Sem resposta** soma o tempo de todos os follow-ups do bloco e só dispara depois deles. Com **Considerar horários**, se o prazo acabar fora do horário escolhido, o disparo é reagendado para o próximo horário válido. Os follow-ups em si não têm **Considerar horários** (somente **Delay** e a seta **Sem resposta** têm essa opção).

Veja detalhes em [Ações do fluxograma](/docs/agente-de-ia/acoes-do-fluxograma). Se o contato respondeu antes do envio ou o follow-up foi pulado sem se encaixar em nenhuma dessas causas, fale com o suporte informando o nome do agente, o canal e o horário da conversa.

## Falha do modelo de IA

Quando o modelo de IA falha, o agente tenta de novo automaticamente em alguns erros temporários (como falta de resposta no prazo, resposta vazia ou imagem que não baixou a tempo) antes de desistir.

Se a falha persistir, a execução termina pela saída **Erro**:

- A conversa exibe uma mensagem de sistema para a equipe: `"Houve um erro ao processar a mensagem pelo Agente de IA"`.
- O painel **Execução do agente** registra `"Houve falha durante a execução."`.
- **Agente no bloco Agente de IA de um bot:** se a saída **Erro** estiver ligada, o fluxo segue por ela; sem a saída **Erro** ligada, o bot fica parado no bloco esperando a próxima mensagem do contato.
- **Agente conectado direto a um canal:** o bot criado ao conectar o agente a um canal não liga a saída **Erro**. O contato fica sem resposta nessa rodada, e a próxima mensagem enviada por ele dispara uma nova tentativa.
- Os tokens já consumidos antes da falha são cobrados do saldo da carteira.

Para trocar de modelo, abra o agente e vá em **Abrir configuração** → bloco **LLM** → campo **Modelo** e clique em **Salvar**. Nos blocos **Subagente** e **Coletar dados** do fluxograma, você também pode escolher um **Modelo LLM** próprio (padrão: `Usar modelo padrão do agente`). Os cifrões (**$**, **$$** e **$$$**) na lista comparam o custo relativo entre os modelos da própria lista e não indicam qualidade nem disponibilidade.

Veja também [O agente não responde ou responde errado](/docs/agente-de-ia/problemas-comuns).

## Estados do painel Execução do agente

Na conversa, passar o mouse sobre a mensagem de sistema de início do agente mostra **Inspecionar** (`"Ver o passo a passo desta execução"`), disponível por **60 dias** (oculto em agentes **Gerenciado pelo parceiro**). As ferramentas acionadas aparecem em **Ferramentas do agente**.

Estados exibidos no painel **Execução do agente**:
- `"Executando..."`
- `"Atendimento processado com sucesso."`
- `"Houve falha durante a execução."`
- `"Sem resposta nesta rodada"`
- `"Nenhuma ação registrada nesta rodada."`
- `"Logs não encontrados"`

## Agente gerenciado pelo parceiro e saldo

Em um agente marcado como **Gerenciado pelo parceiro**, os gastos podem sair da carteira do parceiro em vez da carteira do workspace do cliente. Se a carteira debitada atingir **R$ 1,00 ou menos**, o agente deixa de responder mesmo que o workspace do cliente tenha saldo positivo. O saldo do parceiro não é exibido ao cliente.

## Permissões

- **Agentes de IA** (seção **Gerenciamento do Ambiente**): necessária para ver o item **Agentes de IA** no menu e para criar, editar e excluir agentes. O proprietário do workspace tem todas as permissões.
- **Base de conhecimento**: necessária para criar, renomear e excluir conhecimentos do agente. Quem tem só **Agentes de IA** consegue ligar e tirar conhecimentos que já existem, mas o envio de um conhecimento novo não é concluído.
- **Gerenciar Canais**: necessária para abrir **Gerenciar canais** a partir do seletor, para acessar a aba **Ligações** do canal oficial e para conectar, trocar ou desconectar o WhatsApp oficial de um agente de voz (inclusive pelo cartão **Canais conectados** do editor).

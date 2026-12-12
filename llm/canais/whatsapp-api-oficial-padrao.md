---
title: "Cadastro do WhatsApp oficial pela janela da Meta: etapas, mensagens e erros"
description: O que a Kinbox faz em cada etapa da conexão do WhatsApp oficial, as mensagens que aparecem e o que cada erro quer dizer.
keywords: [erro ao conectar canal de whatsapp, erro ao criar canal, erro ao obter dados do número, erro ao obter access token, conectando canal de whatsapp, cadastro incorporado, embedded signup, reconectar número, limite do plano]
publico: llm
tipo: referencia
fontes:
  - KIN-7952
  - kinboxapp/kinbox-web#1027
  - kinboxapp/kinbox-api-v2#659
  - web:src/pages/settings/channels/whatsapp/embed/AddWhatsappEmbedded.tsx
  - web:src/pages/settings/channels/AddChannelWhatsApp.tsx
  - web:src/pages/settings/whatsappApi/WhatsappApiContent.tsx
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
codigo:
  - web:src/pages/settings/channels/AddChannel.tsx
  - web:src/pages/settings/channels/AddChannelWhatsApp.tsx
  - web:src/pages/settings/channels/whatsapp/embed/**
  - web:src/pages/settings/channels/whatsappCloud/**
  - web:src/lib/whatsappEmbeddedSignup.ts
  - api:src/modules/whatsapp-api/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
  - api-v0:server/routes/IntegrationsApiRoutes.js
  - api-v0:server/controllers/NewPaymentController.js
verificado_em: 2026-12-12
---

Referência complementar à página humana [Conectar o WhatsApp oficial](/docs/canais/whatsapp-api-oficial-padrao).

## Etapas executadas pela Kinbox após a janela da Meta

Quando você conclui o cadastro na janela da Meta, a aba da Kinbox recebe os identificadores da empresa, da conta do WhatsApp Business e do número escolhidos, e executa quatro etapas no servidor:

1. Troca o código devolvido pela Meta pelo acesso da empresa.
2. Liga o recebimento de mensagens da conta do WhatsApp Business na Kinbox.
3. No modo padrão (sem coexistência), registra o número na API da Meta. No modo de coexistência, pula essa etapa de registro.
4. Lê os dados do número na Meta para preencher **Descrição** (nome verificado) e **Número** (telefone exibido).

Se ocorrer uma falha depois da etapa 1, a Kinbox tenta desligar o recebimento de mensagens da conta do WhatsApp Business inteira (não só do número). Se a mesma conta tem outros números conectados na Kinbox e eles estavam funcionando, falar com o suporte antes de repetir a conexão, e testar se esses outros números continuam recebendo.

## Permissões pedidas na janela da Meta

A janela da Meta solicita três permissões para a Kinbox:

- Gerenciar a conta do WhatsApp Business.
- Enviar mensagens pelo WhatsApp Business.
- Acessar a empresa (portfólio) na Meta.

## Mensagens da tela e o que significam

| Mensagem exibida | Significado |
| --- | --- |
| `"Conectando canal de WhatsApp..."` | A Kinbox está concluindo as etapas da conexão no servidor. A aba não deve ser fechada. |
| `"Canal de WhatsApp conectado."` | Conexão concluída. O canal nasce com status **Conectado** e a tela volta para a lista de canais. |
| `"Erro ao conectar canal de WhatsApp."` | A criação do canal falhou. Aparece como fallback quando não há mensagem específica; quando há detalhe, exibe a mensagem devolvida (com o código entre parênteses, como `(CODE)`, quando houver). |
| `"A conexão com a Meta foi cancelada na etapa de {{step}}. Clique em conectar para tentar de novo."` / `"A conexão com a Meta foi cancelada antes de terminar. Clique em conectar para tentar de novo."` | A janela da Meta foi fechada antes de concluir (etapas: `"cadastro do número"`, `"verificação do número"` ou `"escolha da conta comercial"`). Toast amarelo em **Canais** e mensagem na tela no onboarding. |
| `"A Meta não concluiu a conexão: {{message}}"` / `"A Meta não concluiu a conexão do número."` | A Meta reportou erro durante o fluxo de conexão; traz `"Código para suporte: erro {{id}} · sessão {{id}}"` quando a Meta informa esses identificadores. |
| `"Não foi possível abrir o login da Meta. Desative bloqueadores de anúncio ou pop-up e tente de novo."` | Bloqueador de anúncio ou pop-up impediu a abertura da janela de login da Meta. |
| `"Erro ao criar canal"` | Falha ao criar o registro do canal na Kinbox. |
| `"Erro ao obter dados do número"` | A Kinbox não conseguiu ler o nome verificado ou o telefone do número na Meta. |
| `"Erro ao obter access token"` | Falha ao trocar o retorno da janela da Meta pelo acesso da empresa. |
| `"Você precisa remover canais de Whatsapp para prosseguir com a contratação"` | O workspace atingiu o limite de canais de WhatsApp ativos do plano (oficiais e por QR Code entram na mesma contagem). |
| Outro texto de erro | Erro devolvido diretamente pela Meta e repassado pela Kinbox sem tradução. |

## Regras de borda do cadastro

- **Fechar a janela da Meta antes do fim:** nenhum canal é criado e a Kinbox exibe o aviso de cancelamento (`"A conexão com a Meta foi cancelada na etapa de {{step}}. Clique em conectar para tentar de novo."` ou `"A conexão com a Meta foi cancelada antes de terminar. Clique em conectar para tentar de novo."`; aviso amarelo em **Canais** e mensagem na tela no onboarding). Clique em **Conectar WhatsApp** novamente para recomeçar.
- **Reconectar um número que o workspace já teve:** a Kinbox encontra e reaproveita o canal anterior (mantendo o mesmo ID e as conversas), inclusive se o canal foi excluído antes. A checagem de limite do plano continua sendo aplicada: se o plano já estiver no limite, tentar reconectar um número cujo canal ainda está ativo é recusado. O que orientar: liberar um canal de WhatsApp no plano (ou ampliar o limite) ou falar com o suporte. Excluir o canal para liberar o limite funciona (o canal volta reativado, com o mesmo ID e as conversas), mas a exclusão desliga o recebimento de mensagens da conta do WhatsApp Business inteira: antes, conferir se a mesma conta tem outros números conectados na Kinbox. Não sugerir excluir como caminho padrão.
- **Canais antigos cadastrados à mão:** canais conectados pela janela da Meta não exibem campos técnicos no painel. Apenas canais antigos cadastrados manualmente mostram os campos **ID da conta comercial do WhatsApp**, **Identificação do número de telefone**, **Token** e **Webhook** na aba **Geral**.
- **Painel do canal:** se houver erro de preenchimento numa aba que não está aberta, o painel volta sozinho para a aba **Geral**.

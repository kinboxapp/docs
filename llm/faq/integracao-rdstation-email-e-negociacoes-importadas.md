---
title: Por que só alguns leads chegam ao RD Station e por que negociações importadas viram contatos duplicados?
description: No RD Station Marketing o envio é manual e usa o e-mail padrão do contato; na importação de negociações por CSV só há criação e linhas sem telefone ou e-mail válidos criam contatos novos.
keywords: [rd station marketing não envia contato, contato não vai para rd station, e-mail rd station, atualizar contato rd station, add oportunidade rd station crm, negociações importadas duplicadas, reverter importação negociações, reimportar csv kinbox]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-10-22
  - web:src/components-old/chat/side/integrationApps/RDStationMarketingApp/index.tsx
  - web:src/components-old/chat/side/integrationApps/RDStationApp/index.tsx
  - api:src/modules/deal-imports/deal-imports.consumer.ts
  - api:src/modules/contacts/contacts.repository.ts
  - web:src/pages/crm/deals/ImportDeals/ImportDealDetails.tsx
codigo:
  - web:src/components-old/chat/side/integrationApps/RDStationMarketingApp/**
  - web:src/components-old/chat/side/integrationApps/RDStationApp/**
  - api:src/modules/deal-imports/**
verificado_em: 2026-12-01
---

## Pergunta

Por que apenas alguns contatos chegam ao RD Station Marketing ao adicionar e-mail e por que negociações importadas por CSV viram contatos duplicados?

## Resposta

No RD Station Marketing o contato só é enviado quando alguém aciona o envio — pelo botão **Add contato**, por **Ações** → **Atualizar contato** ou pela ação do bot **Cria ou atualiza contato no RDMarketing** — e a integração usa sempre o campo de e-mail padrão do contato, não um campo personalizado (veja [Integrar com o RD Station Marketing](/docs/integracoes/rdstation-marketing)).

**E-mail e mensagens no RD Station Marketing:**

- Adicionar ou trocar o e-mail no contato da Kinbox não cria o contato sozinho no RD Station Marketing: o quadro procura esse e-mail lá e, se ele ainda não existir, exibe **Add contato** para você clicar e criar.
- **Ações** → **Atualizar contato** não altera o e-mail no RD Station Marketing; se o e-mail atual do contato na Kinbox não existir na RD, a ação falha com `"Erro ao atualizar contato"`.
- Mensagens do quadro: sem e-mail preenchido, exibe `"Necessário setar o e-mail para criar contato no RD Marketing."`; quando a RD recusa o e-mail, mostra o texto devolvido pela RD; no sucesso, exibe `"Contato salvo"`; em falha ao enviar conversão, exibe `"Erro ao enviar como conversão"`.

**RD Station CRM:**

- O botão **Add oportunidade** cria contato, empresa e negociação a cada clique, sem busca prévia (veja [Integrar com o RD Station CRM](/docs/integracoes/rdstation-crm)).

**Negociações importadas por CSV e contatos duplicados:**

- A importação de negociações por CSV apenas cria negociações e nunca atualiza registros existentes (veja [Importar negociações](/docs/crm/importar-negociacoes)). Para não duplicar quando o contato já tem negócio aberto, marque **Não criar negócio se já existir contato com negócio**.
- O contato de cada linha é procurado por telefone ou e-mail; linhas sem telefone nem e-mail válidos (ou com telefone só com DDI) criam um contato novo, gerando duplicados. Contatos que já existem recebem apenas os campos que estavam vazios (telefone e e-mail não são alterados); sem nome, a Kinbox usa o nome da negociação ou `"Contato Importado"`.
- Para corrigir uma importação feita com dados errados, abra **Histórico**, selecione a importação e clique em **Reverter importação** → **Reverter** (exclui as negociações daquela importação, com o aviso `"Importação revertida e itens criados excluídos"`, mas os contatos criados permanecem). Corrija o arquivo em UTF-8, evite caracteres especiais e importe novamente.

## Variações

- contato não é criado na rd ao adicionar e-mail
- reimportar negociações sem duplicar
- importei do rd para o kinbox e duplicou
- só alguns leads chegam no rd marketing
- erro ao atualizar contato no rd station marketing
- como reverter importação de negociações csv

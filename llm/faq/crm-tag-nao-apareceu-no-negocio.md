---
title: Por que a tag da conversa não apareceu no negócio?
description: Causas pelas quais uma tag adicionada em uma conversa não foi copiada para o negócio pela regra Espelhar tags da conversa no negócio.
keywords: [tag não apareceu no negócio, tag da conversa no negócio, copiar tag para o negócio, espelhar tags, regra espelhar tags, tag no crm, tag no ticket]
publico: llm
tipo: faq
fontes:
  - KIN-7748
  - kinboxapp/kinbox-web#936
  - kinboxapp/kinbox-api-v0#149
  - web:src/pages/settings/pipelines/EditPipelineRules.tsx
  - api:src/modules/deals/deals.service.ts
  - api-v0:server/modules/mirrorConversationTagsToDeals.js
  - api-v0:server/controllers/LabelController.js
  - api-v0:server/controllers/CallController.js
codigo:
  - web:src/pages/settings/pipelines/EditPipelineRules.tsx
  - api:src/modules/deals/deals.service.ts
  - api-v0:server/modules/mirrorConversationTagsToDeals.js
  - api-v0:server/controllers/LabelController.js
verificado_em: 2026-11-30
---

## Pergunta

Por que a tag da conversa não apareceu no negócio?

## Resposta

A tag da conversa só é copiada para o negócio quando o funil tem a regra **Espelhar tags da conversa no negócio.** (no **Funil Operacional**, **Espelhar tags da conversa no ticket.**) ligada, a tag é adicionada depois de ligar a regra e o negócio está aberto.

Confira as causas mais comuns:

- **Regra desligada naquele funil:** a regra começa desligada e vale por funil. Quem tem a permissão **Funis** (ou é o proprietário) precisa ativá-la em **Configurações** → **CRM** → **Funis**, no funil onde o negócio está (se o negócio estiver em outro funil sem a regra, não recebe).
- **Negócio encerrado:** a regra só copia para negócios **abertos**. Negócios ganhos ou perdidos (e tickets resolvidos ou não resolvidos) não recebem a tag.
- **Tag antiga:** só tags **novas**, adicionadas depois de ligar a regra e depois de o negócio existir, são copiadas. Tags que já estavam na conversa antes disso não são copiadas.
- **Conversa sem vínculo ou mais de 5 negócios abertos:** o negócio precisa estar ligado à conversa, e a regra copia para no máximo **5** negócios abertos por conversa e funil.
- **Processamento em fila:** a cópia não é instantânea; aguarde um instante e atualize a tela do negócio.
- **Origem não coberta:** tags copiadas ao reabrir conversa com "manter tags", cópia de tags entre conversas e contato recém-criado na ação **Criar conversa** de cenários não são espelhadas.
- **Falha momentânea no espelho:** se ocorrer um erro ao copiar para o negócio, a tag continua na conversa e nenhum aviso aparece na tela.

Remover uma tag da conversa também não a remove do negócio: a cópia funciona apenas ao adicionar tags. Veja mais em [Motivos de perda, campos obrigatórios e regras do funil](/docs/crm/motivos-de-perda-e-regras).

## Variações

- coloquei tag na conversa e não foi para o negócio
- por que a etiqueta da conversa não copia para o card do funil
- como copiar tags da conversa para o negócio no crm
- tag adicionada na conversa não aparece no ticket
- espelhar tags da conversa no negócio não funcionou
- removi a tag da conversa e ela continuou no negócio

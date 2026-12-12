---
title: Por que a tag da conversa não apareceu no negócio?
description: Causas pelas quais uma tag adicionada ou removida em uma conversa não foi espelhada no negócio pela regra Espelhar tags da conversa no negócio.
keywords: [tag não apareceu no negócio, tag da conversa no negócio, copiar tag para o negócio, espelhar tags, regra espelhar tags, tag no crm, tag no ticket, tirei tag da conversa e continua no negócio, remover tag da conversa]
publico: llm
tipo: faq
fontes:
  - KIN-8080
  - kinboxapp/kinbox-api-v0#223
  - kinboxapp/kinbox-api-v2#701
  - kinboxapp/kinbox-web#1092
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
verificado_em: 2026-12-12
---

## Pergunta

Por que a tag da conversa não apareceu ou não saiu do negócio?

## Resposta

A regra **Espelhar tags da conversa no negócio.** (no **Funil Operacional**, **Espelhar tags da conversa no ticket.**) espelha tanto a **adição** quanto a **remoção** de tags da conversa nos negócios **abertos** ligados à conversa no funil em que a regra está ligada, apenas para alterações feitas depois de ligar a regra.

### A tag adicionada na conversa não apareceu no negócio

- **Regra desligada naquele funil:** a regra começa desligada e vale por funil. Quem tem a permissão **Funis** (ou é o proprietário) precisa ativá-la em **Configurações** → **CRM** → **Funis**, no funil onde o negócio está (se o negócio estiver em outro funil sem a regra, não recebe).
- **Negócio encerrado:** a regra só atua em negócios **abertos**. Negócios ganhos ou perdidos (e tickets resolvidos ou não resolvidos) não mudam.
- **Tag antiga:** só tags **novas**, adicionadas depois de ligar a regra e depois de o negócio existir, são copiadas. Tags que já estavam na conversa antes disso não são copiadas.
- **Conversa sem vínculo ou mais de 5 negócios abertos:** o negócio precisa estar ligado à conversa, e a adição tem teto de **5** negócios abertos por conversa e funil.
- **Atualização em segundo plano:** a cópia não é instantânea e a tela do negócio não atualiza sozinha; aguarde um instante e recarregue a página do negócio.
- **Origem não coberta:** tags copiadas ao reabrir conversa com "manter tags", cópia de tags entre conversas e contato recém-criado na ação **Criar conversa** de cenários não são espelhadas.
- **Falha momentânea no espelho:** se ocorrer um erro ao copiar para o negócio, a tag continua na conversa e nenhum aviso aparece na tela.

### Tirei a tag da conversa e ela continua no negócio

Com a regra **Espelhar tags da conversa no negócio.** ligada no funil, tirar uma tag da conversa também a remove dos negócios **abertos** ligados à conversa nesse funil (até **50** negócios abertos, inclusive se a tag tiver sido colocada à mão no negócio), registrando `alterou as tags` no histórico. Se ela continuar aparecendo, confira:

- **Tela sem recarregar:** a tela do negócio não atualiza sozinha; aguarde um instante e recarregue a página para ver a tag sair e a linha no histórico.
- **Regra desligada ou negócio encerrado:** a remoção só espelha se a regra já estava ligada nesse funil no momento da remoção e só em negócios **abertos** (negócios ganhos ou perdidos, e tickets resolvidos ou não resolvidos, não mudam).
- **Permissão bloqueou a remoção na conversa:** se o papel tiver **Não pode remover tags** ou **Não pode remover tags específicas**, a tag não sai da conversa e nada é espelhado.
- **Ação fora do espelho:** excluir a tag do workspace (**Configurações** → **Tags**) ou excluir a conversa não remove a tag do negócio. O espelho cobre remoção feita pela tela da conversa, bot (remover tags específicas ou todas), agente de IA, MCP e API pública.
- **Tag não estava na conversa ou falha momentânea:** só espelha se a tag realmente estava na conversa; se ocorrer um erro ao espelhar, a remoção na conversa permanece sem aviso na tela.

Veja mais em [Motivos de perda, campos obrigatórios e regras do funil](/docs/crm/motivos-de-perda-e-regras).

## Variações

- coloquei tag na conversa e não foi para o negócio
- por que a etiqueta da conversa não copia para o card do funil
- como copiar tags da conversa para o negócio no crm
- tag adicionada na conversa não aparece no ticket
- espelhar tags da conversa no negócio não funcionou
- removi a tag da conversa e ela continuou no negócio
- tirei a tag da conversa e ela continua no negócio

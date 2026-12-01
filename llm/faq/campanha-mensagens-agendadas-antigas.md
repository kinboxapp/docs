---
title: Onde ficaram as mensagens agendadas "Individual" e "Por API"?
description: As abas Individual e Por API só existem no layout antigo da tela de campanhas; no layout atual os agendamentos ficam na conversa.
keywords: [onde foram parar as mensagens agendadas, sumiu a aba individual das campanhas, cadê a aba por api das campanhas, onde vejo as mensagens agendadas antigas, listar mensagens agendadas mensais, cancelar mensagem agendada recorrente, repetido mensalmente, campanhas individuais, voltar ao design antigo]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-09-38
  - web:src/pages/campaigns/index2.tsx
  - web:src/routes/routes.ts
  - web:src/routes/crm.routes.ts
codigo:
  - web:src/pages/campaigns/index2.tsx
  - web:src/routes/routes.ts
  - web:src/routes/crm.routes.ts
verificado_em: 2026-11-26
---

## Pergunta

Onde ficaram as mensagens agendadas "Individual" e "Por API"?

## Resposta

As abas **Individual** e **Por API** só existem no layout antigo da tela de campanhas (**CRM** → **Campanhas**) e não aparecem no item **Campanhas** do layout atual.

No layout atual, para abrir o layout antigo, clique na sua foto de perfil (no canto superior direito) e escolha **Voltar ao design antigo** (se o botão aparecer; ele leva para `go.kinbox.com.br`). O layout antigo também aparece em telas de celular (menos de 768 px) e em algumas versões de marca branca. Nele, acesse **CRM** → **Campanhas** → **Individual** (ou **Por API**); essas abas exigem as permissões **Campanhas** e **Agendamentos** juntas.

Na aba **Individual**, use o filtro **Recorrência** e selecione **Repetido mensalmente** para listar mensagens agendadas recorrentes (itens recorrentes exibem um ícone de repetição). Para cancelar um agendamento, abra o menu da linha e clique em **Excluir** (a tela pede confirmação: "Tem certeza que deseja excluir esse agendamento? Essa operação não poderá ser desfeita."). No mesmo menu também existe a opção **Editar**.

No layout atual, os agendamentos de um contato ficam na própria conversa, pelo selo **Mensagem Agendada** ou em **Ver Informações** → **Agendamentos**. Veja como usar em [Agendar uma mensagem](/docs/conversas/agendar-mensagem).

## Variações

- cadê a aba individual nas campanhas
- sumiu a aba por api da tela de campanhas
- onde vejo as mensagens agendadas na kinbox
- não acho a lista de agendamentos em campanhas
- como ver a fila de mensagens enviadas pela api
- onde foi parar a tela de mensagens agendadas individuais
- como listar e cancelar mensagens agendadas mensais
- cancelar mensagem agendada recorrente na kinbox

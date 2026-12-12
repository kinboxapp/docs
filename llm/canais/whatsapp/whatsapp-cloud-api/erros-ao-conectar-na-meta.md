---
title: Erros ao conectar o WhatsApp oficial na janela da Meta
description: O que fazer quando a janela da Meta impede a conexão do WhatsApp oficial por portfólio não qualificado, restrição do usuário, código em loop ou erro de verificação.
keywords: [erro ao conectar canal de whatsapp, portfólio empresarial não qualificado, bm não qualificado, business manager não qualificado, restrição de usuário meta, código em loop, bloqueio de 24 horas meta, e-mail de verificação meta, pop-up bloqueado, janela da meta, erro ao obter access token, erro ao obter dados do número]
publico: llm
tipo: solucao-de-problema
fontes:
  - KIN-7952
  - kinboxapp/kinbox-web#1027
  - kinboxapp/kinbox-api-v2#659
  - lacuna suporte-02-18
  - lacuna suporte-02-34
  - web:src/pages/settings/channels/whatsapp/embed/AddWhatsappEmbedded.tsx
codigo:
  - web:src/pages/settings/channels/whatsappCloud/**
  - web:src/pages/settings/channels/whatsapp/embed/**
  - web:src/lib/whatsappEmbeddedSignup.ts
  - api:src/modules/whatsapp-api/**
  - api-v0:server/controllers/WbaCloudController.js
  - api-v0:server/modules/meta/CloudApiClient.js
verificado_em: 2026-12-12
---

Orientações para erros exibidos na janela da Meta durante a conexão de um canal de **WhatsApp oficial** (exige ser proprietário do workspace ou ter a permissão **Gerenciar Canais**, sem a restrição **Somente pode dar manutenção simples em canais**). Para o passo a passo completo, veja [Conectar o WhatsApp oficial](/docs/canais/whatsapp-api-oficial-padrao) ou [Usar o mesmo número no app WhatsApp Business e na Kinbox (coexistência)](/docs/canais/whatsapp-api-oficial-coexistente).

> **Atenção:** os avisos e bloqueios abaixo vêm da janela da Meta, não da Kinbox. As telas, critérios e exigências da Meta podem mudar a qualquer momento, e as tentativas abaixo não garantem a liberação da conta ou do número.

## Sintoma

Ao conectar ou reconectar um canal de WhatsApp oficial pelo botão **Conectar WhatsApp** (em **Configurações** → **Chat** → **Canais** → **Novo canal** → **WhatsApp** → **API Oficial**), a janela da Meta bloqueia o avanço, devolve um erro (`"A Meta não concluiu a conexão: {{message}}"` ou `"A Meta não concluiu a conexão do número."`, com `"Código para suporte: erro {{id}} · sessão {{id}}"` quando disponíveis) ou a Kinbox mostra `"Erro ao conectar canal de WhatsApp."` — acompanhada, quando há detalhe, da mensagem devolvida (com o código entre parênteses, como `(CODE)`) ou de textos como `"Erro ao criar canal"`, `"Erro ao obter dados do número"` ou `"Erro ao obter access token"`. A janela da Meta também pode ser bloqueada por pop-up ou fechada antes de concluir.

## Causas e soluções

<AccordionGroup>
  <Accordion title="Portfólio empresarial não qualificado">
    No WhatsApp oficial, esse aviso aparece dentro da janela da Meta quando ela não aprova o portfólio empresarial (antes Business Manager) selecionado — geralmente por uma restrição no portfólio ou na conta de anúncios vinculada. Segundo orientação de suporte, resolva a restrição diretamente na Meta ou tente conectar usando outro portfólio empresarial.
  </Accordion>

  <Accordion title="Restrição no usuário do Facebook">
    No WhatsApp oficial, a conta pessoal do Facebook usada na janela da Meta pode estar com restrição para concluir a conexão. Segundo orientação de suporte, convide outra pessoa na seção **Pessoas** do portfólio empresarial na Meta e faça a conexão com a conta dessa pessoa.
  </Accordion>

  <Accordion title="Código pedido em loop ou bloqueio de 24 horas">
    No WhatsApp oficial, a janela da Meta pode pedir o código repetidamente ou aplicar um bloqueio de 24 horas. Segundo orientação de suporte, evite fazer várias tentativas seguidas, ative a verificação em duas etapas na conta do Facebook e tente novamente em outro computador.
  </Accordion>

  <Accordion title="Várias tentativas em pouco tempo">
    No WhatsApp oficial, tentar conectar repetidamente em um intervalo curto pode fazer a Meta recusar o processo. Segundo orientação de suporte, aguarde um tempo antes de tentar novamente.
  </Accordion>

  <Accordion title="E-mail de verificação não chega">
    No WhatsApp oficial, quando o e-mail de verificação da Meta não aparece na caixa de entrada, confira a caixa de spam. Segundo orientação de suporte, se o e-mail ainda não chegar, fale com o suporte da Meta.
  </Accordion>

  <Accordion title="Remover e adicionar o número novamente na Meta">
    No WhatsApp oficial, quando o número trava na etapa de cadastro da janela da Meta, segundo orientação de suporte remover o número na Meta e adicioná-lo novamente pode destravar o processo (essa ação pode exigir uma nova verificação do número).
  </Accordion>

  <Accordion title="Código de verificação por SMS ou ligação">
    No WhatsApp oficial, o código de verificação da Meta chega por SMS ou ligação no chip do número (em linhas de PABX em nuvem, escolha a verificação por ligação). Veja a FAQ "Como recebo o código de verificação do número (SMS ou ligação) se o chip não está num celular?".
  </Accordion>

  <Accordion title="Janela da Meta não abre ou foi fechada antes do fim">
    No WhatsApp oficial, se bloqueadores de anúncio ou pop-up impedirem a abertura do login da Meta ao clicar em **Conectar WhatsApp**, aparece `"Não foi possível abrir o login da Meta. Desative bloqueadores de anúncio ou pop-up e tente de novo."`. Se a janela da Meta for fechada antes do fim, nenhum canal é criado e a Kinbox exibe `"A conexão com a Meta foi cancelada na etapa de {{step}}. Clique em conectar para tentar de novo."` (etapas: `"cadastro do número"`, `"verificação do número"` ou `"escolha da conta comercial"`) ou `"A conexão com a Meta foi cancelada antes de terminar. Clique em conectar para tentar de novo."` (aviso amarelo em **Canais** e mensagem na tela no onboarding). Clique em **Conectar WhatsApp** novamente para recomeçar. Veja [Problemas ao conectar ou enviar pelo WhatsApp oficial](/docs/canais/whatsapp/whatsapp-cloud-api/problemas-comuns).
  </Accordion>
</AccordionGroup>

## Ainda não resolveu?

Fale com o suporte da Kinbox informando:

- O nome do canal em **Descrição** (se o canal já existir).
- O ID obtido em **Copiar ID** no menu de três pontos do canal (se o canal já existir).
- O texto exato do erro exibido na tela da Kinbox ou na janela da Meta.
- Quando o problema começou.

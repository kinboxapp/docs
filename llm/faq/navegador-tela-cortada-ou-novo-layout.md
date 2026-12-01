---
title: "A tela da Kinbox aparece cortada ou sem as opções novas depois de uma atualização: o que fazer?"
description: Reduza o zoom do navegador quando a tela aparece cortada à direita, use o Google Chrome atualizado, recarregue a página e alterne entre o design antigo e o novo pelo menu da foto de perfil.
keywords: [tela cortada kinbox, sem rolagem lateral, zoom navegador kinbox, novo layout kinbox, novo design kinbox, voltar ao design antigo, ir para o novo design, atualizar versão kinbox, nova versão disponível, mcp não aparece após atualização, navegador recomendado kinbox]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-10-10
  - web:src/components-old/header/UserDrop.tsx
  - web:src/hooks/useAldeia.ts
  - web:src/components/feedback/ReloadPrompt.tsx
  - web:src/hooks/useAppUpdateSideItems.tsx
  - web:src/pages/settings/index.tsx
  - web:src/styles/sass/panel_detail.scss
codigo:
  - web:src/components-old/header/UserDrop.tsx
  - web:src/hooks/useAldeia.ts
  - web:src/components/feedback/ReloadPrompt.tsx
  - web:src/hooks/useAppUpdateSideItems.tsx
  - web:src/styles/sass/panel_detail.scss
  - web:src/pages/settings/index.tsx
verificado_em: 2026-12-01
---

## Pergunta

A tela da Kinbox aparece cortada à direita, sem barra de rolagem ou sem as opções novas depois de uma atualização. O que fazer?

## Resposta

Se a parte direita da tela aparece cortada e sem rolagem, a causa mais comum é o zoom do navegador acima de 100%: reduza o zoom até a tela caber (`Ctrl` e `-`; `Ctrl` e `0` volta a 100%).

Outras ações recomendadas:

1. **Navegador e recarregamento:** use o Google Chrome atualizado e recarregue a página.
2. **Atualização de versão:** se aparecer o aviso **Nova versão disponível** ("Clique aqui para atualizar a página e usar a nova versão."), clique nele para atualizar. No layout novo, o item **Atualizar versão** também aparece no rodapé do menu lateral quando há atualização disponível. Em atualizações obrigatórias, a tela avisa e recarrega sozinha em 10 segundos.
3. **Alternar entre o layout antigo e o novo:** no menu da foto de perfil (canto superior direito), clique em **Ir para o novo design** (se o botão aparecer, você está no layout antigo) para abrir o layout novo, ou em **Voltar ao design antigo** (se o botão aparecer, você está no layout novo) para retornar ao layout antigo. Se o botão não aparecer, confira se você já está no layout desejado ou se a janela tem menos de 768 px de largura — o layout novo não vale em telas abaixo de 768 px nem no modo mobile.
4. **Onde fica o MCP:** o **MCP** aparece em **Configurações** → **Integrações** → **MCP** nos dois layouts (antigo e novo), para quem tem a permissão **Integrações** no papel; veja [Conectar o Claude, o ChatGPT e outros agentes de IA (MCP)](/docs/desenvolvedor/mcp).
5. **Problemas de login:** se você não consegue entrar na conta, veja [Problemas de acesso](/docs/conta/problemas-de-acesso).

## Variações

- tela do funil cortada não abre o card
- não consigo rolar para ver o painel da direita
- mudou o visual do sistema
- onde está o mcp depois da atualização
- como voltar para o layout antigo
- botão atualizar versão no menu lateral

---
title: Posso usar o widget em aplicativo, pop-up ou Linktree?
description: O widget da Kinbox só é instalado por um código colado nas páginas de um site; não existe link direto, plugin nem aplicativo.
keywords: [widget no aplicativo, widget em app, widget linktree, widget pop-up, link do chat, abrir widget por botão, instalar widget]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-03-44
  - web:src/pages/settings/widget/index.tsx
  - widget:src/widget.ts
codigo:
  - web:src/pages/settings/widget/**
  - widget:src/**
verificado_em: 2026-12-01
---

## Pergunta

Posso usar o widget em aplicativo, pop-up ou Linktree?

## Resposta

Não: o widget da Kinbox só funciona em páginas de um site onde você consiga colar o código de instalação; não existe link direto do chat, plugin nem SDK de aplicativo.

A tela do widget oferece apenas o código de instalação (cartão **Instalação**, botão **Copiar código**) para colar antes da tag `</body>` nas páginas do site (veja [Instalar o chat no seu site](/docs/canais/widget)). Onde a plataforma não aceita código personalizado, como páginas de links (por exemplo, Linktree), não dá para instalar o widget.

Como contorno para abrir o chat em pop-up a partir de um botão ou link do seu site, ligue **Esconder botão do widget** em [Configurações do widget](/docs/canais/widget/configuracoes) e abra o chat chamando `window.openWidget()`.

## Variações

- dá para colocar o chat da kinbox no linktree
- existe link direto para abrir o widget da kinbox
- como usar o widget da kinbox em um aplicativo mobile
- posso abrir o chat do site por um botão ou pop-up
- tem plugin do widget da kinbox para instalar

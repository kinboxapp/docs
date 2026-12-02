---
title: Como criar um app ou plugin na Kinbox e é possível transformar um plugin em app para outros clientes?
description: Pela tela você cria plugins para o seu workspace em Configurações → Integrações → Plugins; para transformar um plugin em app na biblioteca oficial da Kinbox, peça ao suporte para análise do time técnico.
keywords: [criar app kinbox, criar plugin kinbox, publicar plugin como app, transformar plugin em app, biblioteca oficial de apps, plugin para outros clientes, novo plugin, onde aparece o plugin, tela preta plugin, botão novo app]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-10-23
  - lacuna politica-comercial-29
  - web:src/pages/settings/integrations/AppsAldeia.tsx
  - web:src/pages/settings/plugins/index.tsx
  - web:src/pages/settings/plugins/EditPlugin.tsx
codigo:
  - web:src/pages/settings/integrations/AppsAldeia.tsx
  - web:src/pages/settings/plugins/**
verificado_em: 2026-12-02
---

## Pergunta

Como criar um app ou plugin na Kinbox, onde ele aparece e é possível transformar um plugin em app para outros clientes?

## Resposta

Pela tela da Kinbox você cria um **plugin** para o seu workspace, não um app diretamente. Porém, **sim, um plugin pode virar app** na biblioteca oficial de apps da Kinbox: peça ao suporte, e a publicação passa por análise do time técnico.

- **Apps:** em **Configurações** → **Integrações** → **Apps** (exige permissão **Integrações** ou ser proprietário), você visualiza e ativa os apps disponíveis no catálogo (com busca e filtros **Tudo**, **Instalado** e **Não instalado**), sem botão para criar um novo app.
- **Plugins:** para criar sua integração própria no workspace, acesse **Configurações** → **Integrações** → **Plugins** → **Novo plugin** e configure nome, endereço, modo de exibição, tamanho, **Auth Secret** e quem vê o plugin em **Visível para** (**Todos**, **Grupos** ou **Apenas para mim**); veja [Criar um plugin para o painel da conversa](/docs/desenvolvedor/criando-plugin-integracao).
- **Publicar o plugin como app oficial:** fale com o suporte da Kinbox para solicitar a publicação do seu plugin na biblioteca oficial de apps; o pedido passa por análise do time técnico.
- **Onde aparece:** o plugin abre ao lado da conversa (no painel **Detalhes**, no modo **Normal**) ou em janela, painel ou página conforme o modo de exibição escolhido. Não há opção de menu próprio no menu principal da Kinbox.
- **Tela preta ao abrir o plugin:** recarregue a página e confira se o endereço do plugin está correto; se o problema continuar, fale com o suporte.

## Variações

- consigo transformar meu plugin em um app oficial da kinbox
- como publicar um plugin na biblioteca de apps da kinbox para outros clientes
- botão novo app não abre na tela de integrações
- plugin pode aparecer como menu próprio na kinbox
- tela preta ao abrir meu plugin na conversa
- como criar um aplicativo ou plugin próprio na kinbox

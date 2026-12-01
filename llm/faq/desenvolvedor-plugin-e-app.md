---
title: Como criar um app ou plugin na Kinbox e é possível transformar um plugin em app para outros clientes?
description: Você cria plugins apenas para o seu workspace em Configurações → Integrações → Plugins; não há opção para criar apps nem publicar um plugin para outros workspaces.
keywords: [criar app kinbox, criar plugin kinbox, publicar plugin como app, plugin para outros clientes, novo plugin, onde aparece o plugin, tela preta plugin, botão novo app]
publico: llm
tipo: faq
fontes:
  - lacuna suporte-10-23
  - web:src/pages/settings/integrations/AppsAldeia.tsx
  - web:src/pages/settings/plugins/index.tsx
  - web:src/pages/settings/plugins/EditPlugin.tsx
codigo:
  - web:src/pages/settings/integrations/AppsAldeia.tsx
  - web:src/pages/settings/plugins/**
verificado_em: 2026-12-01
---

## Pergunta

Como criar um app ou plugin na Kinbox, onde ele aparece e é possível transformar um plugin em app para outros clientes?

## Resposta

Na Kinbox você cria um plugin, não um app; o plugin funciona apenas no seu workspace e não pode ser publicado como app para outros clientes.

- **Apps:** em **Configurações** → **Integrações** → **Apps** (exige permissão **Integrações** ou ser proprietário), você visualiza e ativa os apps disponíveis no catálogo (com busca e filtros **Tudo**, **Instalado** e **Não instalado**), sem botão para criar um novo app.
- **Plugins:** para criar sua integração própria, acesse **Configurações** → **Integrações** → **Plugins** → **Novo plugin** e configure nome, endereço, modo de exibição, tamanho, **Auth Secret** e quem vê o plugin em **Visível para** (**Todos**, **Grupos** ou **Apenas para mim**); veja [Criar um plugin para o painel da conversa](/docs/desenvolvedor/criando-plugin-integracao).
- **Onde aparece:** o plugin abre ao lado da conversa (no painel **Detalhes**, no modo **Normal**) ou em janela, painel ou página conforme o modo de exibição escolhido. Não há opção de menu próprio no menu principal da Kinbox.
- **Tela preta ao abrir o plugin:** recarregue a página e confira se o endereço do plugin está correto; se o problema continuar, fale com o suporte.

## Variações

- botão novo app não abre
- plugin como menu próprio
- disponibilizar meu plugin para outros clientes
- tela preta ao abrir plugin
- como criar um aplicativo na kinbox

---
title: Como testar se meu canal está conectado?
description: Peça ao Copiloto no topo da tela para testar até 10 canais ativos de WhatsApp, Instagram ou Facebook; ele só diagnostica e indica o próximo passo, sem reiniciar nem reconectar.
keywords: [testar conexão do canal, meu whatsapp está conectado, meus canais estão funcionando, instagram caiu, copiloto testar canal, testar canal whatsapp, diagnóstico de canal, canal funcionando]
publico: llm
tipo: faq
fontes:
  - KIN-5598
  - kinboxapp/kinbox-api-v0#216
  - kinboxapp/kinbox-api-v2#684
codigo:
  - web:src/components/copilot/**
  - api:src/modules/copilot/**
  - api:src/modules/channels/channel-connection-test.ts
  - api:src/modules/mcp/tools/channels.tools.ts
verificado_em: 2026-12-11
---

## Pergunta

Como testar se meu canal está conectado?

## Resposta

Abra a gaveta do **Copiloto** no topo direito da tela (dica **Pergunte ao Copiloto**, veja [Conversar com o Copiloto no topo da tela](/docs/copiloto/copiloto-chat)) e pergunte em linguagem natural — por exemplo, `"meu WhatsApp está conectado?"`, `"testa o canal Comercial"`, `"meus canais estão funcionando?"` ou `"o Instagram caiu?"`.

O Copiloto testa **até 10 canais** ativos por pedido (acima disso, pergunta quais testar) e responde canal por canal com nome, tipo (**WhatsApp**, **WhatsApp oficial**, **Instagram** ou **Facebook**), situação (funcionando, falhou ou precisa de ação) e próximo passo. **Ele apenas diagnostica:** não reinicia, não reconecta nem corrige o canal sozinho. Quando precisa de ação, orienta abrir **Configurações** → **Chat** → **Canais** (por exemplo, para ler o QR Code ou clicar em **Ações** → **Reiniciar canal**).

- **Testados ao vivo:**
  - **WhatsApp por QR Code (Express e Clássica):** testa a conexão do canal na hora. Pode responder conectado (`"Conectado: o canal respondeu ao teste."`), aguardando leitura do QR Code, desconectado, outro número conectado neste canal, precisa reiniciar, ainda sendo criado ou reiniciado (pode levar até 10 minutos), número banido pelo WhatsApp (orienta falar com o suporte), sem resposta ou indisponível no momento (`"Não consegui testar o canal agora."`).
  - **WhatsApp oficial:** consulta o número na Meta e devolve também a qualidade do número (**alta**, **média** ou **baixa**, avisando que a Meta pode limitar envios quando baixa). Em caso de erro da Meta, orienta reconectar o canal aceitando todas as permissões, resolver o problema de conta no **WhatsApp Manager** ou testar de novo em alguns minutos.
- **Verificados pelo status salvo (sem teste ao vivo):**
  - **Instagram**, **Facebook** e **WhatsApp oficial antigo** consultam o status salvo na Kinbox (`"Pelo status salvo no Kinbox, o canal está conectado."`) e a validade do acesso à conta da Meta (se o acesso expirou ou precisa de novo login, orienta reconectar o canal).
- **Fora do escopo:** Telegram, e-mail, SMS, widget e canais inativos não são testados.
- **Permissões e visibilidade:** qualquer membro logado pode pedir o teste — **não exige** a permissão **Gerenciar Canais** (sem ela, o próximo passo avisa que quem administra os canais do ambiente precisa fazer o ajuste). Só entram canais que o membro pode ver; canal privado aparece apenas para o proprietário ou para quem pertence a um dos grupos do canal. Falha técnica nunca aparece como conectado. A resposta pode levar alguns segundos.

## Variações

- meu whatsapp está conectado
- testa o canal comercial
- meus canais estão funcionando
- o instagram caiu
- o copiloto consegue reiniciar ou reconectar meu canal
- como verificar se o whatsapp oficial ou por qr code está funcionando

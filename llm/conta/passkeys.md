---
title: "Passkeys: onde funcionam, limites, mensagens de erro, e-mails e relação com a senha e a 2FA"
description: Regras das passkeys da Kinbox para responder dúvidas de login sem senha, com limites, validade do pedido, mensagens de erro, e-mails de aviso e o que acontece ao trocar a senha ou ser bloqueado na 2FA.
keywords: [passkey, essa passkey não está cadastrada, o pedido da passkey expirou, passkeys não estão disponíveis neste endereço, limite de passkeys, 20 passkeys, chaves do icloud, entrar sem senha, usar passkey, face id, digital]
publico: llm
tipo: referencia
fontes:
  - KIN-7783
  - kinboxapp/kinbox-api-v2#499
  - kinboxapp/kinbox-web#878
  - web:src/lib/passkeys.ts
  - api:src/modules/operators/passkeys/passkeys.service.ts
codigo:
  - web:src/pages/settings/profile/Passkey*.tsx
  - web:src/lib/passkeys.ts
  - web:src/pages/auth/Login.tsx
  - web:src/pages/auth/TwoFactorStep.tsx
  - api:src/modules/operators/passkeys/**
verificado_em: 2026-12-08
---

Referência complementar de [Entrar com passkey (digital, Face ID ou PIN)](/docs/conta/passkeys).

## Onde funcionam e quem pode gerenciar

- **Conta e workspaces:** cada membro gerencia apenas as próprias passkeys; elas pertencem à conta (e-mail) e valem em todos os workspaces em que o membro participa.
- **Endereços e subdomínios:** a passkey só funciona no endereço (e seus subdomínios) em que foi criada. Os endereços padrão com suporte são `kinbox.com.br` e `aldeia.so` — uma passkey criada em `kinbox.com.br` não aparece nem funciona em `aldeia.so`, e vice-versa. A lista de passkeys em **Configurações** → **Perfil** → **Segurança** → **Passkeys** não mostra o endereço de cada passkey. Em endereços sem suporte ou sem `https`, aparece `"Passkeys não estão disponíveis neste endereço."`.
- **Navegadores e aparelhos:** exigem navegador compatível e verificação do aparelho (digital, Face ID ou PIN). Em navegadores sem suporte, o botão **Entrar com passkey** não aparece na tela **Entrar** (sem aviso), e em **Perfil** o botão **Adicionar** fica desativado com `"Este navegador não é compatível com passkeys."`.
- **Sugestão no campo E-mail:** em navegadores que oferecem preenchimento automático de passkeys, a passkey pode aparecer como sugestão ao clicar no campo **E-mail**; sem esse suporte no navegador, o membro usa o botão **Entrar com passkey**.
- **App para celular:** no app para celular não há opção de passkey.
- **Restrição de perfil:** com a restrição **Não pode mudar informação de perfil** no papel (exceto o proprietário), a linha **Passkeys** continua visível, mas **Adicionar**, **Renomear** e **Remover** ficam desativados.
- **Acesso "Entrar como cliente":** nesse acesso, a linha **Passkeys** não aparece no perfil e não é possível listar, cadastrar, renomear nem remover passkeys. O login por passkey na tela **Entrar** não é afetado.

## Relação com a senha e com a verificação em duas etapas (2FA)

- **Entrar com passkey na tela Entrar:** substitui a senha **e** o código da [verificação em duas etapas](/docs/conta/verificacao-em-duas-etapas), levando direto ao workspace (ou à seleção de workspace, quando há mais de um).
- **Usar passkey na tela Verificação em duas etapas:** depois de entrar com senha, Google ou Apple, o botão **Usar passkey** aparece abaixo de **Verificar** apenas quando a conta tem passkey cadastrada neste endereço e o navegador é compatível. Aceita somente uma passkey da mesma conta informada na etapa anterior (passkey de outra conta no mesmo aparelho é recusada).
- **Cadastrar com 2FA ativa:** exige um código do app autenticador ou um código de recuperação (`xxxx-xxxx`) antes de o navegador pedir a digital, o Face ID ou o PIN. O código é gasto assim que é aceito — se o pedido no navegador for cancelado depois, aparece `"Pedido cancelado. Digite um novo código para tentar de novo."` e é preciso informar outro código. Sem 2FA ativa, cadastrar não pede senha nem código. Renomear e remover nunca pedem senha nem código.
- **Independência da 2FA:** cadastrar, usar ou remover passkey não ativa, não desativa e não altera a 2FA. Desativar a 2FA não remove passkeys.
- **Bloqueio por tentativas de código na 2FA:** quem é bloqueado por 15 minutos após muitos códigos errados na 2FA ainda consegue entrar pelo botão **Entrar com passkey** na tela **Entrar**. Já o botão **Usar passkey** na tela **Verificação em duas etapas** respeita o bloqueio (exibindo o aviso de muitas tentativas) e compartilha o limite de 5 tentativas da tela com os códigos.
- **Troca ou redefinição de senha:** trocar ou redefinir a senha não remove nem desativa passkeys. Em caso de suspeita de acesso indevido, é preciso trocar a senha e também remover as passkeys não reconhecidas no perfil (veja [Trocar a senha, recuperar o acesso e sair da conta](/docs/conta/senha-e-sessoes)).

## Limites, nomes automáticos e validade

- **Limite por conta:** máximo de **20 passkeys** por conta, somando todos os endereços. Com a 2FA ativa, o código é aceito e gasto antes da checagem de limite — se a conta já estiver com 20 passkeys, o código informado é consumido mesmo com o cadastro recusado.
- **Nome da passkey:** de **1 a 64 caracteres** (espaços no começo e no fim são removidos; nome em branco desativa **Salvar**). Duas passkeys podem ter o mesmo nome.
- **Nome automático no cadastro:** o cadastro não pede nome. A passkey recebe o nome do gerenciador quando reconhecido (**Chaves do iCloud**, **Gerenciador de senhas do Google**, **Chrome no Mac**, **Windows Hello**, **1Password** ou **Bitwarden**) e, nos demais casos, **Passkey**.
- **Passkey repetida no mesmo endereço:** tentar cadastrar novamente no mesmo aparelho ou gerenciador para o mesmo endereço é recusado com `"Este aparelho já tem uma passkey cadastrada na sua conta."` (ou `"Essa passkey já está cadastrada."`).
- **Validade do pedido:** cada pedido de passkey (cadastro, login e 2FA) vale por **5 minutos** e só pode ser usado uma vez; o navegador espera até **2 minutos** pela digital, Face ID ou PIN.
- **Uso, renomeação e remoção:** entrar com passkey atualiza a data de último uso da passkey (antes do primeiro uso aparece `"Nunca usada"`) e a data do último acesso da conta. Renomear e remover não exibem mensagem de sucesso (a janela fecha e a lista atualiza); apenas o cadastro mostra `"Passkey adicionada."`. Remover uma passkey na Kinbox não a apaga do gerenciador de senhas do aparelho — ao tentar usá-la novamente, aparece o erro de passkey não cadastrada. Fechar ou cancelar o pedido do navegador ao entrar não mostra erro.

## Mensagens de erro

| Mensagem na tela | Causa | O que fazer |
| --- | --- | --- |
| `"O pedido da passkey expirou. Tente de novo."` | Passaram mais de 5 minutos, o navegador excedeu o tempo de espera ou o pedido já foi usado | Iniciar a ação novamente e confirmar em seguida |
| `"Não foi possível confirmar a passkey. Tente de novo."` | Falha na verificação do aparelho ou na confirmação da passkey | Tentar novamente |
| `"Essa passkey não está cadastrada. Entre com sua senha e cadastre de novo em Configurações > Perfil."` | Passkey removida na Kinbox (ainda salva no aparelho), de outra conta ou cadastrada em outro endereço | Entrar com a senha, cadastrar de novo se precisar e remover a passkey antiga no gerenciador de senhas do aparelho |
| `"Passkeys não estão disponíveis neste endereço."` | Endereço sem suporte a passkeys ou sem conexão segura (`https`) | Entrar com e-mail e senha |
| `"Você chegou ao limite de passkeys. Remova uma antes de adicionar outra."` | Conta atingiu o limite de 20 passkeys | Remover uma passkey em **Configurações** → **Perfil** → **Segurança** → **Passkeys** antes de adicionar outra |
| `"Este aparelho já tem uma passkey cadastrada na sua conta."` / `"Essa passkey já está cadastrada."` | O aparelho ou gerenciador já possui essa passkey cadastrada neste endereço | Usar a passkey já cadastrada |
| `"Digite o código do seu app autenticador para continuar."` | Tentativa de cadastrar passkey com 2FA ativa sem informar código | Digitar o código de 6 dígitos do app autenticador ou um código de recuperação (`xxxx-xxxx`) |
| `"Código inválido. Tente novamente."` | Código incorreto, já usado ou relógio do celular desajustado | Conferir o código, aguardar o próximo ou colocar a hora do celular no automático |
| `"Pedido cancelado. Digite um novo código para tentar de novo."` | Pedido no navegador cancelado depois que o código da 2FA já foi aceito | Digitar um novo código para tentar novamente |
| `"Muitas tentativas. Aguarde 15 minutos e tente novamente."` | Conta bloqueada na 2FA após muitos códigos errados seguidos (ao usar **Usar passkey** na tela da 2FA) | Aguardar 15 minutos ou entrar pelo botão **Entrar com passkey** na tela **Entrar** |
| `"Muitas tentativas. Aguarde alguns instantes e tente novamente."` | Muitas tentativas de login ou gerenciamento de passkeys em pouco tempo | Aguardar alguns instantes e tentar novamente |
| `"Digite um nome para a passkey."` | Nome vazio ao renomear | Informar um nome de 1 a 64 caracteres |
| `"Passkey não encontrada."` | Tentativa de renomear ou remover uma passkey que já não existe | Recarregar a tela **Perfil** |
| `"Esta conta não tem acesso a um ambiente ativo. Use sua conta de trabalho."` | Conta inativa, excluída ou sem nenhum workspace ativo | Conferir a conta usada ou falar com quem administra o workspace |
| `"Não foi possível usar a passkey. Tente de novo."` | Falha inesperada ao usar a passkey | Tentar novamente ou entrar com senha |
| `"A verificação expirou. Entre novamente."` | A tela **Verificação em duas etapas** passou de 5 minutos ou excedeu o limite de tentativas | Voltar à tela **Entrar** e iniciar o acesso novamente |

## E-mails de aviso

- **Ao cadastrar:** assunto **Nova passkey cadastrada**, com o texto `A passkey "{{nome}}" foi cadastrada na sua conta. Com ela dá para entrar no Kinbox sem senha.`
- **Ao remover:** assunto **Passkey removida**, com o texto `A passkey "{{nome}}" foi removida da sua conta.`
- **Sem e-mail:** renomear uma passkey ou entrar por passkey não envia e-mail. Contas sem e-mail cadastrado não recebem esses avisos.
- Os e-mails de aviso orientam a trocar a senha e falar com o suporte caso o membro não reconheça a ação. Como trocar a senha não remove passkeys, quem suspeitar de acesso indevido precisa também remover as passkeys que não reconhece no perfil.

Veja os guias [Entrar com passkey (digital, Face ID ou PIN)](/docs/conta/passkeys), [Ativar a verificação em duas etapas](/docs/conta/verificacao-em-duas-etapas) e [Não consigo entrar na Kinbox](/docs/conta/problemas-de-acesso).

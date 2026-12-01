---
title: "Escala de acesso: regras e API"
description: Regras de precedência, fuso horário, disponibilidade, bloqueio, auditoria e endpoints da API pública para a escala de acesso por membro.
keywords: [escala de acesso, folga fixa, exceção, bloqueio 423, indisponível, push no app, fuso horário, auditoria, api escala, v1/users/schedules]
publico: llm
tipo: referencia
fontes:
  - KIN-7612
  - kinboxapp/kinbox-api-v2#493
  - kinboxapp/kinbox-web#860
  - kinboxapp/kinbox-api-v0#124
  - kinboxapp/kinbox-mobile#21
codigo:
  - web:src/components/member-schedule/**
  - web:src/components/feedback/MemberScheduleAccessLocked.tsx
  - web:src/components-old/header/TasksHeaderItem.tsx
  - web:src/hooks/useMemberScheduleAccessLock.ts
  - api:src/modules/member-schedules/**
  - api:src/guards/member-schedule.guard.ts
verificado_em: 2026-12-01
---

Referência complementar de [Escala de acesso e dias de folga](/docs/configuracoes-no-workspace/escala-de-acesso).

## Permissões e escopo

- Definir a folga fixa, ver a aba **Equipe** do **Calendário** e usar **Lançar ausência** exige a permissão **Membros** (ou ser o proprietário do workspace). Sem essa permissão, as chamadas retornam erro `403`.
- Ativar a restrição **Bloquear acesso nos dias de folga do membro** (em **Configurações** → **Ambiente** → **Permissões** → **Outros** → **Restrições**) exige a permissão **Permissões** (ou ser o proprietário).
- Consultar as próprias folgas em **Meu calendário** está disponível para qualquer membro, sem precisar de permissão.
- O proprietário do workspace nunca é bloqueado pela escala, mesmo com folga cadastrada ou com a restrição marcada no papel.
- Sem a restrição ligada no papel, a escala é apenas informativa.

## Regras de funcionamento

- **Precedência:** a exceção do dia vale sobre a folga fixa. Uma exceção do tipo `off` bloqueia um dia comum; `work` (**Trabalha neste dia**) libera um dia de folga fixa; sem exceção, vale a folga fixa da semana.
- **Motivos:** **Folga** (`day_off`), **Falta** (`absence`), **Atestado** (`medical_leave`) e **Férias** (`vacation`). Todos bloqueiam igualmente quando a restrição está ligada no papel; mudam apenas o rótulo e o título da tela de bloqueio (**Hoje é seu dia de descanso** para **Folga**; **Acesso bloqueado hoje** para os demais).
- **Fuso horário:** o dia vai de `00h00` a `23h59` no fuso horário do workspace. Quando o workspace não tem fuso válido configurado, vale o horário de Brasília (`UTC-3`).
- **Folga fixa semanal:** aceita de `0` a `7` dias da semana (lista vazia = sem folga fixa), para escalas como 5x2, 6x1 ou 12x36.
- **Bloqueio e atualização do papel:** com a restrição ligada e o dia atual em folga, chamadas autenticadas da API retornam HTTP `423` (`"Acesso bloqueado: hoje é dia de folga na sua escala."`) e a conexão em tempo real é recusada. Ficam liberadas apenas a consulta do bloqueio, o registro do aparelho para notificações e a exclusão da própria conta. No navegador e no app, a interface mostra a tela de bloqueio em vez de erro e reconfere o status ao abrir, a cada 5 minutos e ao receber aviso de bloqueio. Alterar o papel do membro ou ligar/desligar a restrição passa a valer em até cerca de 1 minuto, sem novo login (no navegador de quem já está logado, pode ser preciso recarregar a página ou entrar de novo). Alterar a escala de hoje atualiza o estado imediatamente.
- **Falha temporária na consulta:** se houver falha ao consultar a escala, o acesso é liberado.
- **Indisponibilidade e distribuição:** a cada 10 minutos, membros ativos e disponíveis em dia de folga cujo papel tem a restrição (exceto o proprietário) são marcados automaticamente como indisponíveis e saem da distribuição automática de conversas.
- **Retorno à disponibilidade:** o membro não volta a ficar disponível sozinho. Ao abrir o navegador ou o app em um dia de trabalho, se havia ficado indisponível automaticamente por causa da folga, volta a ficar disponível; se havia ficado indisponível por outro motivo, permanece indisponível. No dia bloqueado, o membro não consegue entrar no workspace para mudar a própria disponibilidade.
- **Notificações push no celular:** enquanto bloqueado, o membro não recebe alertas push de nova mensagem no app do celular. Se houver falha na consulta da escala, o alerta segue normalmente.
- **Auditoria:** as tentativas de acesso bloqueado ficam registradas na auditoria do workspace (por até 180 dias, no máximo um registro por hora por membro).

## API pública

Autenticação por token Bearer da API pública (prefixo `kb_live_`). Rotas de leitura exigem escopo `read` e rotas de escrita exigem escopo `write`. Não há endpoint na API pública para alterar o papel de um membro — para automatizar folgas por integração, use as rotas abaixo.

| Método e rota | O que faz | Parâmetros / corpo |
| --- | --- | --- |
| `GET /v1/users/schedules` | Lê folgas fixas (`weekly`) e exceções (`days`) do período. | Query: `from=AAAA-MM-DD`, `to=AAAA-MM-DD`, `userIds=12,34` (IDs obtidos em `GET /v1/users`). |
| `PUT /v1/users/schedules/days` | Grava ou remove exceções em lote. Retorna `{ saved, cleared }`. | Lista de itens com `userId`, `from`, `to` (opcional; vazio = apenas `from`), `type` (`off` \| `work` \| `clear`), `reason` (`day_off` \| `absence` \| `medical_leave` \| `vacation`; apenas para `off`, padrão `day_off`) e `note` (opcional, até 255 caracteres). `clear` remove exceções e volta à folga fixa. Se dois itens cobrirem o mesmo dia do mesmo membro, vale o último. |
| `PUT /v1/users/:id/schedule/weekly` | Define a folga fixa semanal do membro. | `{ "daysOff": [0, 6] }` (`0` = domingo até `6` = sábado; `[]` = sem folga fixa). |

### Limites da API

- Intervalo máximo: **366 dias** por consulta ou por item.
- Máximo de **500 itens** por chamada em `PUT /v1/users/schedules/days`.
- Máximo de **5000 dias** gravados por chamada.
- Observação (`note`): até **255 caracteres**.
- Limite de taxa: até **3 chamadas a cada 3 segundos**.

### Erros comuns da API

| Status | Mensagem | Causa |
| --- | --- | --- |
| `400` | `"Data inválida. Use o formato YYYY-MM-DD."` | Data fora do formato `AAAA-MM-DD` ou inválida. |
| `400` | `"A data final não pode ser anterior à inicial."` | `to` anterior a `from`. |
| `400` | `"O intervalo pode ter no máximo 366 dias."` | Consulta ou item acima de 366 dias. |
| `400` | `"Envie no máximo 5000 dias por vez."` | Soma de dias da chamada acima de 5000. |
| `404` | `"Membro não encontrado: <ids>"` | Um ou mais IDs não pertencem ao workspace. |

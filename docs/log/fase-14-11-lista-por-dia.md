# Fase 14.11 — Lançamentos separados por dia

Data: 2026-11-30

Fora da ordem do plano, a seu pedido. Escolhida a opção A do protótipo (cabeçalho por dia), entre
quatro: cabeçalho por dia, data na margem, por semana e por dia com os fixos à parte.

## O que foi feito

- `EntryList` agrupa os lançamentos por dia, na ordem em que a API já devolve (data desc, criação
  desc). Cada grupo tem um cabeçalho com o dia e o total do dia; a contagem e o total do mês continuam
  no topo.
- O dia é "Hoje" ou "Ontem" (com a data ao lado) quando for o caso, senão "Sáb, 28 nov". Hoje/ontem
  usam a data local; o dia do lançamento continua lido em UTC, como em `formatDayMonth`.
- `EntryRow` perdeu a coluna de data, já que o cabeçalho diz o dia. A edição continua com o campo de
  data.
- Helpers novos em `packages/shared/src/date.ts`: `localDateKey` e `formatWeekdayDayMonth`.
- Filtros e busca continuam funcionando: os grupos são montados sobre o que veio filtrado.

## Ponto em aberto

Os fixos e pendentes nascem no dia 1º, então o grupo do dia 1 fica grande e com total alto (aluguel,
fatura). A opção D do protótipo resolvia isso separando os fixos num bloco próprio; ficou de fora por
escolha.

## Verificação

- `pnpm lint`, prettier, build do web e da API: limpos.
- **Não abri no navegador.**

# Fase 14.12 — Lançamentos em colunas

Data: 2026-12-01

Fora da ordem do plano, a seu pedido: ter de volta a visão da planilha (fixos, adicionais e cartão ao
mesmo tempo) sem perder a lista por dia. O formulário de lançar não mudou.

## O que foi feito

- **Botão de visualização** (`EntryFilters`): "Lista | Colunas", no fim da linha de filtros. Usa
  preto para o selecionado, para não confundir com o filtro de tipo (vermelho) ao lado.
- **Preferência salva** (`lib/use-list-view.ts`): `localStorage` (`lancamentos-visao`), lida com
  `useSyncExternalStore`; no servidor e na primeira pintura vale "lista".
- **Colunas** (`EntryColumns`): três blocos com o total no cabeçalho.
  - Fixos: nome, orçado e realizado. Adicionais e cartão: data, descrição e valor.
  - Cabeçalho de cada coluna só com o total realizado (a primeira versão trazia "realizado de orçado"
    e a quantidade de compras; ficou comprido demais).
  - Layout por container query: três colunas lado a lado (fixos um pouco mais larga, 1.4fr) quando a
    área da lista tem 896 px ou mais, o que inclui o desktop com o resumo lateral; entre 672 e 896 px,
    fixos em cima e adicionais ao lado de cartão; abaixo disso, tudo empilhado.
- **`EntryRow`** ganhou `variant="column"`: sem categoria escrita nem quadrado de cor, texto 13 px e colunas de valor mais estreitas, para caber em três colunas; data à esquerda nos adicionais e
  cartão; orçado ao lado do realizado nos fixos. Edição igual à da lista (o formulário quebra linha
  dentro da coluna).
- Filtros e busca valem para as duas visões.

## Verificação

- `pnpm lint`, prettier e build do web: limpos; conferi no CSS gerado a regra
  `@container (min-width:42rem)` e `(min-width:56rem)`.
- **Não abri no navegador.** Vale conferir a edição de um lançamento dentro de uma coluna estreita.

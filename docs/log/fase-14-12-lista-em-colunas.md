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
  - Fixos: nome, orçado e realizado; cabeçalho "realizado de orçado" (soma do que está listado,
    incluindo a linha do teto, como na planilha).
  - Adicionais: total. Cartão: total e quantidade de compras.
  - Layout por container query: fixos à esquerda e adicionais em cima de cartão à direita quando a
    área da lista tem 672 px ou mais (desktop, mesmo com o resumo lateral); abaixo disso, tudo
    empilhado.
- **`EntryRow`** ganhou `variant="column"`: sem categoria escrita; data à esquerda nos adicionais e
  cartão; orçado ao lado do realizado nos fixos. Edição igual à da lista (o formulário quebra linha
  dentro da coluna).
- Filtros e busca valem para as duas visões.

## Verificação

- `pnpm lint`, prettier e build do web: limpos; conferi no CSS gerado a regra
  `@container (min-width:42rem)`.
- **Não abri no navegador.** Vale conferir a edição de um lançamento dentro de uma coluna estreita.

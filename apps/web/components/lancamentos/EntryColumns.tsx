'use client';

import type { ReactNode } from 'react';
import { formatCurrency, type Category, type Expense } from '@orcamento/shared';
import { EntryRow } from './EntryRow';

function sum(expenses: Expense[], field: 'amount' | 'budget') {
  return expenses.reduce((total, e) => total + Number(e[field] ?? 0), 0);
}

function Column({
  title,
  summary,
  head,
  expenses,
  categories,
  onChanged,
}: {
  title: string;
  summary: string;
  head?: ReactNode;
  expenses: Expense[];
  categories: Category[];
  onChanged: () => void;
}) {
  return (
    <section className="border-2 border-text">
      <div className="flex items-baseline justify-between gap-3 border-b-2 border-text px-3 py-2.5">
        <h3 className="font-heading text-[13px] tracking-[.08em] uppercase">{title}</h3>
        <span className="text-xs text-neutral-700">{summary}</span>
      </div>
      {head}
      <div className="px-3">
        {expenses.length === 0 ? (
          <p className="py-4 text-center text-sm text-neutral-700">Nenhum lançamento.</p>
        ) : (
          expenses.map((expense) => (
            <EntryRow
              key={expense.id}
              expense={expense}
              categories={categories}
              onChanged={onChanged}
              variant="column"
            />
          ))
        )}
      </div>
    </section>
  );
}

export function EntryColumns({
  expenses,
  categories,
  onChanged,
}: {
  expenses: Expense[];
  categories: Category[];
  onChanged: () => void;
}) {
  const fixed = expenses.filter((e) => e.type === 'FIXO');
  const additional = expenses.filter((e) => e.type === 'ADICIONAL');
  const card = expenses.filter((e) => e.type === 'CARTAO');

  return (
    <div className="mt-4 @container">
      <div className="grid items-start gap-5 @2xl:grid-cols-2">
        <Column
          title="Fixos"
          summary={`${formatCurrency(sum(fixed, 'amount'))} de ${formatCurrency(sum(fixed, 'budget'))}`}
          head={
            <div className="flex gap-3 border-b border-divider px-3 py-1.5 text-[11px] tracking-[.08em] text-neutral-700 uppercase">
              <span className="flex-1 pl-[22px]">Nome</span>
              <span className="w-20 text-right">Orçado</span>
              <span className="w-24 text-right">Realizado</span>
              <span className="w-6" />
            </div>
          }
          expenses={fixed}
          categories={categories}
          onChanged={onChanged}
        />
        <div className="flex flex-col gap-5">
          <Column
            title="Adicionais"
            summary={formatCurrency(sum(additional, 'amount'))}
            expenses={additional}
            categories={categories}
            onChanged={onChanged}
          />
          <Column
            title="Cartão"
            summary={`${formatCurrency(sum(card, 'amount'))} · ${card.length} compra${card.length === 1 ? '' : 's'}`}
            expenses={card}
            categories={categories}
            onChanged={onChanged}
          />
        </div>
      </div>
    </div>
  );
}

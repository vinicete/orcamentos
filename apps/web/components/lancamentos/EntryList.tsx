'use client';

import { useEffect, useState } from 'react';
import {
  ApiError,
  formatCurrency,
  formatWeekdayDayMonth,
  localDateKey,
  monthShortLabel,
  type Category,
  type Expense,
  type TipoLancamento,
} from '@orcamento/shared';
import { SectionLabel } from '@/components/ui/section-label';
import { api } from '@/lib/api-client';
import { useListView } from '@/lib/use-list-view';
import { EntryColumns } from './EntryColumns';
import { EntryFilters } from './EntryFilters';
import { EntryRow } from './EntryRow';

interface DayGroup {
  key: string;
  expenses: Expense[];
  total: number;
}

function groupByDay(expenses: Expense[]): DayGroup[] {
  const groups: DayGroup[] = [];
  for (const expense of expenses) {
    const key = expense.date.slice(0, 10);
    let group = groups.at(-1);
    if (group?.key !== key) {
      group = { key, expenses: [], total: 0 };
      groups.push(group);
    }
    group.expenses.push(expense);
    group.total += Number(expense.amount);
  }
  return groups;
}

function dayHeading(key: string): { label: string; detail?: string } {
  const now = new Date();
  const date = formatWeekdayDayMonth(key);
  if (key === localDateKey(now)) return { label: 'Hoje', detail: date };
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  if (key === localDateKey(yesterday)) return { label: 'Ontem', detail: date };
  return { label: date };
}

export function EntryList({
  month,
  categories,
  refreshKey,
  onChanged,
}: {
  month: string;
  categories: Category[];
  refreshKey: number;
  onChanged: () => void;
}) {
  const [expenses, setExpenses] = useState<Expense[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [qInput, setQInput] = useState('');
  const [q, setQ] = useState('');
  const [type, setType] = useState<TipoLancamento | ''>('');
  const [categoryId, setCategoryId] = useState('');
  const [view, setView] = useListView();

  // Debounce simples: evita um GET por tecla digitada na busca.
  useEffect(() => {
    const t = setTimeout(() => setQ(qInput.trim()), 300);
    return () => clearTimeout(t);
  }, [qInput]);

  useEffect(() => {
    let ignore = false;
    api
      .getExpenses({
        month,
        q: q || undefined,
        type: type || undefined,
        categoryId: categoryId || undefined,
      })
      .then((data) => {
        if (ignore) return;
        setError(null);
        setExpenses(data);
      })
      .catch((err) => {
        if (!ignore) {
          setError(
            err instanceof ApiError ? err.message : 'Não foi possível carregar os lançamentos.',
          );
        }
      });
    return () => {
      ignore = true;
    };
  }, [month, q, type, categoryId, refreshKey]);

  const total = (expenses ?? []).reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <div>
      <EntryFilters
        categories={categories}
        q={qInput}
        onQChange={setQInput}
        type={type}
        onTypeChange={setType}
        categoryId={categoryId}
        onCategoryChange={setCategoryId}
        view={view}
        onViewChange={setView}
      />

      <div className="flex items-baseline justify-between border-b-2 border-text pb-1.5">
        <SectionLabel>
          {error
            ? 'Não foi possível carregar.'
            : expenses
              ? `${expenses.length} lançamento${expenses.length === 1 ? '' : 's'} · ${monthShortLabel(month)}`
              : 'Carregando…'}
        </SectionLabel>
        {!error && <span className="font-heading text-sm font-bold">{formatCurrency(total)}</span>}
      </div>

      {error && <p className="py-6 text-center text-sm text-accent-700">{error}</p>}

      {!error && expenses?.length === 0 && (
        <p className="py-6 text-center text-sm text-neutral-700">Nenhum lançamento encontrado.</p>
      )}

      {!error && expenses && expenses.length > 0 && view === 'colunas' && (
        <EntryColumns expenses={expenses} categories={categories} onChanged={onChanged} />
      )}

      {!error &&
        view === 'lista' &&
        groupByDay(expenses ?? []).map((group) => {
          const { label, detail } = dayHeading(group.key);
          return (
            <section key={group.key}>
              <div className="flex items-baseline justify-between border-b border-text pt-4.5 pb-1.5">
                <h3 className="font-heading text-xs tracking-[.08em] uppercase">
                  {label}
                  {detail && <span className="font-normal text-neutral-700"> · {detail}</span>}
                </h3>
                <span className="text-xs font-bold text-neutral-700">
                  {formatCurrency(group.total)}
                </span>
              </div>
              {group.expenses.map((expense) => (
                <EntryRow
                  key={expense.id}
                  expense={expense}
                  categories={categories}
                  onChanged={onChanged}
                />
              ))}
            </section>
          );
        })}
    </div>
  );
}

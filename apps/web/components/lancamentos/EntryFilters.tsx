import { Columns2, List } from 'lucide-react';
import type { Category, TipoLancamento } from '@orcamento/shared';
import { Input } from '@/components/ui/input';
import type { ListView } from '@/lib/use-list-view';

type TypeFilterValue = TipoLancamento | '';

const TYPE_OPTIONS: Array<{ value: TypeFilterValue; label: string }> = [
  { value: '', label: 'Todos' },
  { value: 'FIXO', label: 'Fixo' },
  { value: 'ADICIONAL', label: 'Adicional' },
  { value: 'CARTAO', label: 'Cartão' },
];

function TypeFilter({
  value,
  onChange,
}: {
  value: TypeFilterValue;
  onChange: (value: TypeFilterValue) => void;
}) {
  return (
    // min-w-0 + overflow-x-auto: com "Adicional" no meio, esse bloco sozinho já chega perto
    // da largura útil de um celular estreito — sem isso, ele força a página inteira a ficar
    // mais larga que a viewport em vez de só rolar por conta própria (bug achado em produção,
    // Fase 12).
    <div className="min-w-0 overflow-x-auto">
      <div className="flex border border-divider">
        {TYPE_OPTIONS.map((opt) => (
          <button
            key={opt.value || 'all'}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`border-r border-divider px-3 py-2 text-xs font-heading tracking-[.08em] whitespace-nowrap uppercase last:border-r-0 ${
              value === opt.value ? 'bg-accent text-bg' : 'bg-transparent text-text'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const VIEW_OPTIONS = [
  { value: 'lista', label: 'Lista', Icon: List },
  { value: 'colunas', label: 'Colunas', Icon: Columns2 },
] as const;

function ViewToggle({ value, onChange }: { value: ListView; onChange: (view: ListView) => void }) {
  return (
    <div role="group" aria-label="Visualização" className="flex border border-divider">
      {VIEW_OPTIONS.map(({ value: option, label, Icon }) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={`flex cursor-pointer items-center gap-1.5 border-r border-divider px-3 py-2 text-xs font-heading tracking-[.08em] whitespace-nowrap uppercase last:border-r-0 ${
            value === option ? 'bg-text text-bg' : 'bg-transparent text-text'
          }`}
        >
          <Icon aria-hidden="true" className="size-3.5" />
          {label}
        </button>
      ))}
    </div>
  );
}

export function EntryFilters({
  categories,
  q,
  onQChange,
  type,
  onTypeChange,
  categoryId,
  onCategoryChange,
  view,
  onViewChange,
}: {
  categories: Category[];
  q: string;
  onQChange: (q: string) => void;
  type: TypeFilterValue;
  onTypeChange: (type: TypeFilterValue) => void;
  categoryId: string;
  onCategoryChange: (categoryId: string) => void;
  view: ListView;
  onViewChange: (view: ListView) => void;
}) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2.5">
      <Input
        value={q}
        onChange={(e) => onQChange(e.target.value)}
        placeholder="Buscar por descrição…"
        className="min-w-40 flex-1"
      />
      <TypeFilter value={type} onChange={onTypeChange} />
      <select
        value={categoryId}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="min-h-11 border border-divider bg-surface px-2.5 text-sm text-text"
      >
        <option value="">Todas as categorias</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <ViewToggle value={view} onChange={onViewChange} />
    </div>
  );
}

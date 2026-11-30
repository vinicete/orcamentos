/** Mês atual no formato "YYYY-MM" — usado como default do seletor de mês na URL. */
export function currentMonthKey(date: Date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

/** Últimos `n` meses (formato "YYYY-MM"), em ordem cronológica, terminando no mês de `anchor`. */
export function lastNMonths(n: number, anchor: Date = new Date()): string[] {
  const months: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(anchor.getFullYear(), anchor.getMonth() - i, 1);
    months.push(currentMonthKey(d));
  }
  return months;
}

const MONTH_LABELS_PT = [
  'JAN',
  'FEV',
  'MAR',
  'ABR',
  'MAI',
  'JUN',
  'JUL',
  'AGO',
  'SET',
  'OUT',
  'NOV',
  'DEZ',
];

/** "2026-08" -> "AGO" */
export function monthShortLabel(yyyyMm: string): string {
  const month = Number(yyyyMm.split('-')[1]);
  return MONTH_LABELS_PT[month - 1];
}

/** "2026-08-01T00:00:00.000Z" -> "01/08". UTC de propósito: datas são meia-noite UTC, e ler com o fuso local pode voltar um dia. */
export function formatDayMonth(isoDate: string): string {
  const d = new Date(isoDate);
  return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

/** Data local no formato "YYYY-MM-DD", comparável com `isoDate.slice(0, 10)`. */
export function localDateKey(date: Date = new Date()): string {
  return `${currentMonthKey(date)}-${String(date.getDate()).padStart(2, '0')}`;
}

const WEEKDAY_LABELS_PT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

/** "2026-11-28" ou "2026-11-28T00:00:00.000Z" -> "Sáb, 28 nov". UTC pelo mesmo motivo de `formatDayMonth`. */
export function formatWeekdayDayMonth(isoDate: string): string {
  const d = new Date(isoDate.slice(0, 10));
  return `${WEEKDAY_LABELS_PT[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTH_LABELS_PT[d.getUTCMonth()].toLowerCase()}`;
}

const dateFmt = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const viewsFmt = new Intl.NumberFormat('pl-PL', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

/** "2026-11-25" -> "25 lis 2026" */
export function formatDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return dateFmt.format(d);
}

/** 13293 -> "13,3 tys." */
export function formatViews(views: number): string {
  if (!views) return '';
  return `${viewsFmt.format(views)} wyświetleń`;
}
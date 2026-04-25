export function formatDateRange(start: string, end?: string): string {
  return end ? `${start} – ${end}` : `${start} – Present`;
}

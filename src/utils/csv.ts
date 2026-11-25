function escapeCsvValue(value: unknown): string {
  const text = Array.isArray(value) ? value.join(',') : String(value ?? '');
  if (text.includes(';') || text.includes('"') || text.includes('\n')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function toCsv(rows: object[], columns: string[]): string {
  const header = columns.join(';');

  const lines = rows.map((row) =>
    columns
      .map((columns) =>
        escapeCsvValue((row as Record<string, unknown>)[columns]),
      )
      .join(';'),
  );

  return [header, ...lines].join('\n');
}

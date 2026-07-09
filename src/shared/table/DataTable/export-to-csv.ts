function escapeCsvCell(value: unknown): string {
  let stringValue: string
  switch (typeof value) {
    case 'undefined':
      stringValue = ''
      break
    case 'string':
    case 'number':
    case 'boolean':
    case 'bigint':
      stringValue = String(value)
      break
    default:
      stringValue = value === null ? '' : JSON.stringify(value)
  }

  if (/[",\n]/.test(stringValue)) {
    return `"${stringValue.replace(/"/g, '""')}"`
  }
  return stringValue
}

export function exportRowsToCsv<TData extends object>(rows: TData[], fileName: string): void {
  if (rows.length === 0) {
    return
  }

  const firstRow: TData | undefined = rows[0]
  if (!firstRow) {
    return
  }
  const headers = Object.keys(firstRow)
  const lines = [
    headers.join(','),
    ...rows.map((row) =>
      headers.map((header) => escapeCsvCell((row as Record<string, unknown>)[header])).join(','),
    ),
  ]

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${fileName}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

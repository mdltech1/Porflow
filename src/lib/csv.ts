type Cell = string | number | null | undefined

function toCell(value: Cell): string {
  let text = String(value ?? "")
  // Un tableur exécute une cellule texte commençant par ces caractères comme une formule.
  if (typeof value === "string" && /^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}

export function toCsv(rows: Record<string, Cell>[]): string {
  if (rows.length === 0) return ""
  const headers = Object.keys(rows[0])
  return [headers, ...rows.map((row) => headers.map((h) => row[h]))]
    .map((cells) => cells.map(toCell).join(";"))
    .join("\r\n")
}

export function downloadCsv(filename: string, rows: Record<string, Cell>[]) {
  // Le BOM permet à Excel de reconnaître l'UTF-8.
  const blob = new Blob(["\uFEFF", toCsv(rows)], { type: "text/csv;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

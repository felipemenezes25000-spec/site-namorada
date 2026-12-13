/**
 * CSV dos documentos do projeto (UTF-8 com BOM, separador ponto e vírgula, RFC 4180). Mesmo formato
 * de scripts/visibilidade/csv.mjs, que gera os arquivos.
 */
const SEP = ";";
const BOM = "﻿";

export function parseCsv(text: string): Record<string, string>[] {
  const src = text.startsWith(BOM) ? text.slice(1) : text;
  const records: string[][] = [];
  let field = "";
  let record: string[] = [];
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += ch;
      continue;
    }
    if (ch === '"' && field === "") quoted = true;
    else if (ch === SEP) {
      record.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i++;
      record.push(field);
      field = "";
      if (record.length > 1 || record[0] !== "") records.push(record);
      record = [];
    } else field += ch;
  }
  if (field !== "" || record.length) {
    record.push(field);
    records.push(record);
  }
  const [header = [], ...body] = records;
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ""])));
}

function cell(value: unknown): string {
  let s = value === null || value === undefined ? "" : String(value);
  // Planilhas executam células que começam com = + - @: o apóstrofo as mantém como texto.
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return /[;"\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCsv(columns: readonly string[], rows: Record<string, unknown>[]): string {
  const lines = [columns.map(cell).join(SEP)];
  for (const row of rows) lines.push(columns.map((c) => cell(row[c])).join(SEP));
  return BOM + lines.join("\r\n") + "\r\n";
}

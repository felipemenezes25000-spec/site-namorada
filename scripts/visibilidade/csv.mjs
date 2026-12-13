/**
 * CSV no formato dos documentos do projeto: UTF-8 com BOM, separador ponto e vírgula, RFC 4180
 * (campo com ; " ou quebra de linha entre aspas; aspas internas duplicadas).
 */
import { readFileSync, writeFileSync } from "node:fs";

const SEP = ";";
const BOM = "﻿";

function cell(value) {
  const s = value === null || value === undefined ? "" : String(value);
  return /[;"\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Linhas (objetos) para texto CSV, com as colunas na ordem dada. */
export function toCsv(columns, rows) {
  const lines = [columns.map(cell).join(SEP)];
  for (const row of rows) lines.push(columns.map((c) => cell(row[c])).join(SEP));
  return BOM + lines.join("\r\n") + "\r\n";
}

export function writeCsv(path, columns, rows) {
  writeFileSync(path, toCsv(columns, rows), "utf8");
}

/** Texto CSV para objetos, usando a primeira linha como cabeçalho. */
export function parseCsv(text) {
  const src = text.startsWith(BOM) ? text.slice(1) : text;
  const records = [];
  let field = "";
  let record = [];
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

export function readCsv(path) {
  return parseCsv(readFileSync(path, "utf8"));
}

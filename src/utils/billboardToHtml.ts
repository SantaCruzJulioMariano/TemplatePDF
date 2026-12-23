import type { BillboardItem, BillboardValues } from '../components/Billboard';

const pad = (n: number) => String(n).padStart(2, '0');
const formatDate = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function labelOf(item: BillboardItem): string {
  switch (item.type) {
    case 'input':
    case 'number':
      return item.subtitle;
    case 'check':
      return item.label;
    default:
      return item.title;
  }
}

function valueOf(item: BillboardItem, value: BillboardValues[string] | undefined): string {
  switch (item.type) {
    case 'input':
      return typeof value === 'string' ? value : '';
    case 'check':
      return value === true ? 'Sí' : 'No';
    case 'number':
      return String(typeof value === 'number' ? value : item.min ?? 0);
    case 'date':
      return value instanceof Date ? formatDate(value) : '';
    case 'time':
      return typeof value === 'string' ? value : '';
    case 'choice':
    case 'dropdown': {
      const selected = Array.isArray(value) ? value : [];
      return item.options.filter((o) => selected.includes(o.id)).map((o) => o.label).join(', ');
    }
  }
}

/** Convierte el contenido de un Billboard (título, ítems y valores) en un documento HTML listo para imprimir. */
export function billboardToHtml(title: string, items: BillboardItem[], values: BillboardValues): string {
  const rows = items
    .map((item) => {
      const value = valueOf(item, values[item.id]);
      return `<tr>
        <td class="label">${escapeHtml(labelOf(item))}</td>
        <td class="value">${value ? escapeHtml(value) : '<span class="empty">—</span>'}</td>
      </tr>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    @page { margin: 28mm 20mm; }
    body { font-family: -apple-system, Roboto, Helvetica, Arial, sans-serif; color: #1B2430; }
    h1 { font-size: 26px; margin: 0 0 4px; }
    .date { color: #5B6675; font-size: 13px; margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; }
    tr { page-break-inside: avoid; }
    td { padding: 12px 8px; border-bottom: 1px solid #C5CDD8; vertical-align: top; font-size: 15px; }
    .label { width: 40%; color: #5B6675; }
    .value { font-weight: 600; }
    .empty { color: #C5CDD8; font-weight: 400; }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="date">Generado el ${formatDate(new Date())}</div>
  <table>${rows}</table>
</body>
</html>`;
}

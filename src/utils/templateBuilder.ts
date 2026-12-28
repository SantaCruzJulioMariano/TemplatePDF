import type { BillboardItem } from '../components/Billboard';

export type ItemType = BillboardItem['type'];

export const ITEM_TYPES: { type: ItemType; label: string }[] = [
  { type: 'input', label: 'Campo de texto' },
  { type: 'choice', label: 'Opción múltiple' },
  { type: 'check', label: 'Casilla de verificación' },
  { type: 'number', label: 'Número' },
  { type: 'date', label: 'Fecha' },
  { type: 'time', label: 'Horario' },
  { type: 'dropdown', label: 'Menú desplegable' },
];

export const typeLabel = (type: ItemType) => ITEM_TYPES.find((t) => t.type === type)?.label ?? type;

/** Borrador editable de un componente. Todo se guarda como texto para poder editarlo en inputs. */
export type DraftItem = {
  key: string;
  type: ItemType;
  /** Subtítulo, título o texto principal, según el tipo */
  text: string;
  /** Placeholder (input) o subtítulo (check) */
  hint: string;
  options: string[];
  multiple: boolean;
  multiline: boolean;
  /** Mínimo (número) u hora de inicio (horario) */
  min: string;
  /** Máximo (número) u hora de fin (horario) */
  max: string;
  interval: string;
};

export function newDraft(type: ItemType): DraftItem {
  return {
    key: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    type,
    text: '',
    hint: '',
    options: type === 'choice' || type === 'dropdown' ? ['', ''] : [],
    multiple: false,
    multiline: false,
    min: type === 'time' ? '8' : '0',
    max: type === 'time' ? '20' : '10',
    interval: '30',
  };
}

const isInt = (s: string) => /^\d+$/.test(s.trim());
const filled = (options: string[]) => options.map((o) => o.trim()).filter(Boolean);

/** Devuelve el primer error encontrado, o null si todo está correcto. */
export function validateTemplate(name: string, drafts: DraftItem[]): string | null {
  if (!name.trim()) return 'Ingresá un nombre para la plantilla.';
  if (drafts.length === 0) return 'Agregá al menos un componente.';

  for (let i = 0; i < drafts.length; i++) {
    const d = drafts[i];
    const where = `Componente ${i + 1} (${typeLabel(d.type)})`;

    if (!d.text.trim()) return `${where}: completá el texto principal.`;

    if ((d.type === 'choice' || d.type === 'dropdown') && filled(d.options).length < 2) {
      return `${where}: necesita al menos 2 opciones con texto.`;
    }
    if (d.type === 'number') {
      if (!isInt(d.min) || !isInt(d.max)) return `${where}: el mínimo y el máximo deben ser números.`;
      if (Number(d.min) > Number(d.max)) return `${where}: el mínimo no puede superar al máximo.`;
    }
    if (d.type === 'time') {
      if (!isInt(d.min) || !isInt(d.max) || !isInt(d.interval)) return `${where}: completá hora de inicio, de fin e intervalo.`;
      if (Number(d.max) > 23 || Number(d.min) >= Number(d.max)) return `${where}: la hora de inicio debe ser menor que la de fin (0 a 23).`;
      if (Number(d.interval) < 5) return `${where}: el intervalo mínimo es 5 minutos.`;
    }
  }
  return null;
}

export function draftToItem(d: DraftItem, index: number): BillboardItem {
  const id = `${d.type}_${index + 1}`;
  const text = d.text.trim();

  switch (d.type) {
    case 'input':
      return { type: 'input', id, subtitle: text, placeholder: d.hint.trim() || undefined, multiline: d.multiline };
    case 'choice':
      return { type: 'choice', id, title: text, options: toOptions(d), multiple: d.multiple };
    case 'check':
      return { type: 'check', id, label: text, subtitle: d.hint.trim() || 'Marcá si corresponde' };
    case 'number':
      return { type: 'number', id, subtitle: text, min: Number(d.min), max: Number(d.max) };
    case 'date':
      return { type: 'date', id, title: text };
    case 'time':
      return {
        type: 'time', id, title: text,
        startHour: Number(d.min), endHour: Number(d.max), intervalMinutes: Number(d.interval),
      };
    case 'dropdown':
      return { type: 'dropdown', id, title: text, options: toOptions(d), multiple: d.multiple };
  }
}

function toOptions(d: DraftItem) {
  return filled(d.options).map((label, i) => ({ id: `op${i + 1}`, label }));
}

import type { BillboardItem } from '../components/Billboard';

export type Template = {
  id: string;
  label: string;
  title: string;
  items: BillboardItem[];
};

export const INSCRIPCION: BillboardItem[] = [
  { type: 'input', id: 'nombre', subtitle: 'Ingresá tu nombre completo', placeholder: 'Nombre y apellido' },
  {
    type: 'choice', id: 'turno', title: '¿Qué turno preferís?',
    options: [{ id: 'm', label: 'Mañana' }, { id: 't', label: 'Tarde' }, { id: 'n', label: 'Noche' }],
  },
  { type: 'check', id: 'avisos', label: 'Recibir avisos', subtitle: 'Marcá si querés recibir novedades por correo' },
];

export const CONTACTO: BillboardItem[] = [
  { type: 'input', id: 'email', subtitle: 'Ingresá tu correo electrónico', placeholder: 'nombre@correo.com', keyboardType: 'email-address', autoCapitalize: 'none' },
  { type: 'input', id: 'mensaje', subtitle: 'Escribí tu mensaje', multiline: true },
];

export const ENCUESTA: BillboardItem[] = [
  {
    type: 'choice', id: 'satisfaccion', title: '¿Qué tan satisfecho quedaste?',
    options: [
      { id: '1', label: 'Muy insatisfecho' }, { id: '2', label: 'Insatisfecho' },
      { id: '3', label: 'Neutral' }, { id: '4', label: 'Satisfecho' }, { id: '5', label: 'Muy satisfecho' },
    ],
  },
  {
    type: 'choice', id: 'motivos', title: '¿Qué te gustó? Podés marcar varias', multiple: true,
    options: [{ id: 'precio', label: 'Precio' }, { id: 'atencion', label: 'Atención' }, { id: 'rapidez', label: 'Rapidez' }],
  },
  { type: 'check', id: 'recomienda', label: 'Lo recomendaría', subtitle: 'Marcá si recomendarías el servicio' },
];

export const TTRPG: BillboardItem[] = [
  {
    type: 'input', id: 'nombre', subtitle: 'Nombre del Personaje'
  },
  { type: 'input', id: 'fuerza', subtitle: 'FUE', placeholder: '10', keyboardType: 'numeric' },
  { type: 'input', id: 'destreza', subtitle: 'DES', placeholder: '10', keyboardType: 'numeric' },
  { type: 'input', id: 'carisma', subtitle: 'CAR', placeholder: '10', keyboardType: 'numeric' },
  { type: 'input', id: 'inteligencia', subtitle: 'INT', placeholder: '10', keyboardType: 'numeric' },
  {
    type: 'choice', id: 'clase', title: 'Clase', options: [
      { id: 'guerrero', label: 'Guerrero' }, { id: 'picaro', label: 'Pícaro' }, { id: 'mago', label: 'Mago' },
    ],
  },
  { type: 'check', id: 'inspiracion', label: 'Inspiración bárdica', subtitle: '' },
];

export const TEMPLATES: Template[] = [
  { id: 'inscripcion', label: 'Inscripción', title: 'Inscripción', items: INSCRIPCION },
  { id: 'contacto', label: 'Contacto', title: 'Contacto', items: CONTACTO },
  { id: 'encuesta', label: 'Encuesta de satisfacción', title: 'Encuesta', items: ENCUESTA },
  { id: 'ttrpg', label: 'Hoja de personaje de TTRPG', title: 'Hoja de Personaje', items: TTRPG },
];

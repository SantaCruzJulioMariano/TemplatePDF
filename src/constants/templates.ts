import type { BillboardItem } from '../components/Billboard';

export type Template = {
  id: string;
  label: string;
  title: string;
  items: BillboardItem[];
  /** true si la creó el usuario (se guarda en el dispositivo y se puede eliminar) */
  custom?: boolean;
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

export const TURNO_MEDICO: BillboardItem[] = [
  { type: 'input', id: 'paciente', subtitle: 'Ingresá el nombre del paciente', placeholder: 'Nombre y apellido' },
  {
    type: 'dropdown', id: 'especialidad', title: 'Especialidad', placeholder: 'Seleccionar especialidad',
    options: [
      { id: 'clinica', label: 'Clínica médica' }, { id: 'pediatria', label: 'Pediatría' },
      { id: 'cardiologia', label: 'Cardiología' }, { id: 'dermatologia', label: 'Dermatología' },
    ],
  },
  { type: 'date', id: 'fecha', title: 'Fecha del turno', minDate: new Date() },
  { type: 'time', id: 'hora', title: 'Horario', startHour: 8, endHour: 18, intervalMinutes: 20 },
  { type: 'check', id: 'primera', label: 'Primera consulta', subtitle: 'Marcá si es tu primera vez en el centro' },
];

export const RESERVA_RESTAURANTE: BillboardItem[] = [
  { type: 'number', id: 'comensales', subtitle: 'Cantidad de comensales', min: 1, max: 20 },
  { type: 'date', id: 'fecha', title: 'Fecha de la reserva', minDate: new Date() },
  { type: 'time', id: 'hora', title: 'Horario', startHour: 12, endHour: 23, intervalMinutes: 30 },
  {
    type: 'choice', id: 'zona', title: '¿Dónde preferís sentarte?',
    options: [{ id: 'salon', label: 'Salón' }, { id: 'terraza', label: 'Terraza' }, { id: 'barra', label: 'Barra' }],
  },
  { type: 'check', id: 'cumple', label: 'Es un cumpleaños', subtitle: 'Marcá si querés que lo tengamos en cuenta' },
  { type: 'input', id: 'obs', subtitle: 'Ingresá observaciones o alergias', multiline: true },
];

export const PEDIDO_COMIDA: BillboardItem[] = [
  {
    type: 'dropdown', id: 'platos', title: '¿Qué querés pedir?', multiple: true, placeholder: 'Elegir platos',
    options: [
      { id: 'milanesa', label: 'Milanesa con puré' }, { id: 'pizza', label: 'Pizza muzzarella' },
      { id: 'ensalada', label: 'Ensalada completa' }, { id: 'empanadas', label: 'Empanadas' },
    ],
  },
  { type: 'number', id: 'porciones', subtitle: 'Cantidad de porciones', min: 1, max: 12 },
  {
    type: 'choice', id: 'entrega', title: 'Modo de entrega',
    options: [{ id: 'envio', label: 'Envío a domicilio' }, { id: 'retiro', label: 'Retiro en el local' }],
  },
  { type: 'input', id: 'direccion', subtitle: 'Ingresá la dirección de entrega', placeholder: 'Calle y número' },
  { type: 'time', id: 'hora', title: 'Horario de entrega', startHour: 11, endHour: 23, intervalMinutes: 15 },
];

export const REGISTRO_EVENTO: BillboardItem[] = [
  { type: 'input', id: 'nombre', subtitle: 'Ingresá tu nombre completo', placeholder: 'Nombre y apellido' },
  { type: 'input', id: 'email', subtitle: 'Ingresá tu correo electrónico', placeholder: 'nombre@correo.com', keyboardType: 'email-address', autoCapitalize: 'none' },
  { type: 'number', id: 'entradas', subtitle: 'Cantidad de entradas', min: 1, max: 6 },
  {
    type: 'dropdown', id: 'talleres', title: 'Talleres a los que asistirás', multiple: true, placeholder: 'Elegir talleres',
    options: [{ id: 'ia', label: 'Inteligencia artificial' }, { id: 'diseno', label: 'Diseño de producto' }, { id: 'datos', label: 'Análisis de datos' }],
  },
  { type: 'check', id: 'terminos', label: 'Acepto los términos', subtitle: 'Marcá para aceptar los términos y condiciones' },
];

export const ALQUILER_VEHICULO: BillboardItem[] = [
  { type: 'date', id: 'retiro', title: 'Fecha de retiro', minDate: new Date() },
  { type: 'date', id: 'devolucion', title: 'Fecha de devolución', minDate: new Date() },
  { type: 'time', id: 'hora', title: 'Horario de retiro', startHour: 7, endHour: 21, intervalMinutes: 60 },
  {
    type: 'choice', id: 'tipo', title: 'Tipo de vehículo',
    options: [{ id: 'compacto', label: 'Compacto' }, { id: 'sedan', label: 'Sedán' }, { id: 'suv', label: 'SUV' }, { id: 'utilitario', label: 'Utilitario' }],
  },
  { type: 'number', id: 'pasajeros', subtitle: 'Cantidad de pasajeros', min: 1, max: 8 },
  {
    type: 'dropdown', id: 'extras', title: 'Extras', multiple: true, placeholder: 'Sin extras',
    options: [{ id: 'gps', label: 'GPS' }, { id: 'silla', label: 'Silla para niños' }, { id: 'conductor', label: 'Conductor adicional' }],
  },
  { type: 'check', id: 'seguro', label: 'Seguro total', subtitle: 'Marcá para incluir cobertura sin franquicia' },
];


export const TTRPG: BillboardItem[] = [
  {
    type: 'input', id: 'nombre', subtitle: 'Nombre del Personaje'
  },
  {
    type: 'dropdown', id: 'clase', title: 'Clase', placeholder: 'Sin clase', options:
      [
        { id: 'guerrero', label: 'Guerrero' }, { id: 'picaro', label: 'Pícaro' }, { id: 'mago', label: 'Mago' },
      ]
  },
  { type: 'number', id: 'fuerza', subtitle: 'FUE', min: 1, max: 20 },
  { type: 'number', id: 'destreza', subtitle: 'DES', min: 1, max: 20 },
  { type: 'number', id: 'carisma', subtitle: 'CAR', min: 1, max: 20 },
  { type: 'number', id: 'inteligencia', subtitle: 'INT', min: 1, max: 20 },
  {
    type: 'choice', id: 'inventario', title: 'Inventario inicial (elige dos)', multiple: true, options: [
      { id: 'inventario_1', label: 'Espada corta, casco'}, 
      { id: 'inventario_2', label: 'Arco largo, flechas (x20)'},
      { id: 'inventario_3', label: '20m de soga, Antorcha (x2)'},
      { id: 'inventario_4', label: 'Bastón, túnica'},
      { id: 'inventario_5', label: 'Espada larga'},
    ],
  },
  { type: 'check', id: 'inspiracion', label: 'Inspiración bárdica', subtitle: '' },
];

export const TEMPLATES: Template[] = [
  { id: 'inscripcion', label: 'Inscripción', title: 'Inscripción', items: INSCRIPCION },
  { id: 'contacto', label: 'Contacto', title: 'Contacto', items: CONTACTO },
  { id: 'encuesta', label: 'Encuesta de satisfacción', title: 'Encuesta', items: ENCUESTA },
  { id: 'turno_medico', label: 'Turno médico', title: 'Turno médico', items: TURNO_MEDICO },
  { id: 'reserva_restaurante', label: 'Reserva de restaurante', title: 'Reserva de mesa', items: RESERVA_RESTAURANTE },
  { id: 'pedido_comida', label: 'Pedido de comida', title: 'Pedido de comida', items: PEDIDO_COMIDA },
  { id: 'registro_evento', label: 'Registro a un evento', title: 'Registro al evento', items: REGISTRO_EVENTO },
  { id: 'alquiler_vehiculo', label: 'Alquiler de vehículo', title: 'Alquiler de vehículo', items: ALQUILER_VEHICULO },
  { id: 'ttrpg', label: 'Hoja de personaje de TTRPG', title: 'Hoja de Personaje', items: TTRPG },
];

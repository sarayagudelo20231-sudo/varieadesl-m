/**
 * Datos del negocio: cámbialos aquí y se actualizan en toda la página.
 */
export const negocio = {
  nombre: 'Variedades LyL',
  eslogan: 'Detalles que enamoran, momentos que perduran.',

  /** Número de WhatsApp con indicativo de país (57), sin "+", espacios ni guiones. */
  whatsapp: '573116872586',
  /** Cómo se muestra el número en la página. */
  whatsappVisible: '+57 311 687 2586',

  ciudad: 'Medellín',
  zonaEntrega: 'Medellín',
  horario: '8:00 a. m. a 6:00 p. m.',

  /** Mensaje que se escribe solo cuando alguien toca un botón general de WhatsApp. */
  mensajeGeneral: 'Hola Variedades LyL 💜, quiero información sobre sus productos.',
} as const;

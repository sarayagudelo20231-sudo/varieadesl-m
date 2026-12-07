import { negocio } from '../data/negocio';

/**
 * Enlace a WhatsApp con el mensaje ya escrito.
 * Se usa api.whatsapp.com y no wa.me porque la redirección de wa.me
 * daña los emojis del mensaje (💜 llega como "�").
 */
export function enlaceWhatsApp(mensaje: string = negocio.mensajeGeneral): string {
  return `https://api.whatsapp.com/send?phone=${negocio.whatsapp}&text=${encodeURIComponent(mensaje)}`;
}

/** Mensaje para pedir una ancheta del catálogo (con precio de referencia si lo tiene). */
export function mensajeAncheta(nombre: string, precio?: string): string {
  return precio
    ? `Hola ${negocio.nombre} 💜, me interesa «${nombre}» (desde ${precio}). ¿Me das más información?`
    : `Hola ${negocio.nombre} 💜, me interesa «${nombre}». ¿Me das el precio y más información?`;
}

/** Mensaje para preguntar por una categoría de productos de la tienda. */
export function mensajeVariedad(categoria: string): string {
  return `Hola ${negocio.nombre} 💜, quiero información sobre ${categoria}. ¿Qué tienen disponible?`;
}

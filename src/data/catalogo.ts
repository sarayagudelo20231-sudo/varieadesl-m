import type { ImageMetadata } from 'astro';
import type { OcasionId } from './ocasiones';

import desayunoSorpresa from '../assets/anchetas/desayuno-sorpresa.jpg';
import anchetaTeAmo from '../assets/anchetas/ancheta-te-amo.jpg';
import canastaRosada from '../assets/anchetas/canasta-rosada.jpg';
import felizDiaOso from '../assets/anchetas/feliz-dia-oso.jpg';
import cajaPeluche from '../assets/anchetas/caja-peluche.jpg';
import teQuiero from '../assets/anchetas/te-quiero.jpg';
import mugSorpresa from '../assets/anchetas/mug-sorpresa.jpg';
import cajasFelizDia from '../assets/anchetas/cajas-feliz-dia.jpg';
import ramosCaja from '../assets/anchetas/ramos-caja.jpg';
import mugCaja from '../assets/anchetas/mug-caja.jpg';
import anchetaAzul from '../assets/anchetas/ancheta-azul.jpg';
import miniAnchetas from '../assets/anchetas/mini-anchetas.jpg';

/*
 * Catálogo de anchetas y detalles (fotos reales del negocio).
 *
 * Para agregar o cambiar una foto:
 *   1. Guarda la foto en src/assets/anchetas/ (por ejemplo desayuno.jpg).
 *   2. Impórtala arriba:  import desayuno from '../assets/anchetas/desayuno.jpg';
 *   3. Agrégala al producto:  imagen: desayuno,
 * Astro la optimiza sola (tamaño y formato). Sin foto se muestra una ilustración.
 *
 * La tarjeta muestra la foto en formato cuadrado. Si la foto es vertical u horizontal,
 * "encuadre" dice qué parte se ve (posición CSS: '50% 80%' = centrada y hacia abajo).
 *
 * Precio: si pones "precioDesde" (en pesos), la tarjeta muestra "Desde $…".
 * Sin precio, el botón invita a cotizar por WhatsApp.
 */

export interface Ancheta {
  id: string;
  nombre: string;
  descripcion: string;
  /** Precio de referencia en pesos colombianos (opcional). */
  precioDesde?: number;
  ocasiones: OcasionId[];
  incluye: string[];
  imagen?: ImageMetadata;
  /** Texto alternativo de la foto (qué se ve). */
  alt?: string;
  /** Parte de la foto que se ve en el recuadro cuadrado (object-position). */
  encuadre?: string;
  destacada?: boolean;
}

export const catalogo: Ancheta[] = [
  {
    id: 'desayuno-sorpresa',
    nombre: 'Desayuno sorpresa',
    descripcion: 'Una caja de madera con todo para empezar el día celebrando.',
    ocasiones: ['cumpleanos', 'mama-papa', 'aniversario'],
    incluye: ['Globos con mensaje', 'Jugos, fruta picada y granola', 'Sándwich y tarjeta personalizada'],
    imagen: desayunoSorpresa,
    alt: 'Desayuno sorpresa en caja de madera con globos rosados de «Feliz cumpleaños», jugos, fruta y sándwich',
    destacada: true,
  },
  {
    id: 'ancheta-te-amo',
    nombre: 'Ancheta Te Amo',
    descripcion: 'Canasta roja con peluche, flores y dulces para decirlo todo.',
    ocasiones: ['amor-amistad', 'aniversario'],
    incluye: ['Peluche «Te amo»', 'Flores y mariposas decorativas', 'Chocolates y galletas'],
    imagen: anchetaTeAmo,
    alt: 'Canasta roja con oso de peluche «Te amo», flores naranjas, chocolates y galletas',
    encuadre: '55% 50%',
    destacada: true,
  },
  {
    id: 'canasta-rosada',
    nombre: 'Canasta rosada con peluche',
    descripcion: 'Tonos rosados, globo de corazón y una tierna conejita.',
    ocasiones: ['cumpleanos', 'mama-papa', 'amor-amistad'],
    incluye: ['Conejita de peluche', 'Globo de corazón y mariposas', 'Chocolates y galletas'],
    imagen: canastaRosada,
    alt: 'Canasta blanca con conejita de peluche, globo de corazón rosado, mariposas doradas y dulces',
    encuadre: '50% 75%',
  },
  {
    id: 'feliz-dia-oso',
    nombre: 'Ancheta Feliz Día con oso',
    descripcion: 'Osito blanco, rosas y dulces sobre una base de madera con mensaje.',
    ocasiones: ['cumpleanos', 'mama-papa'],
    incluye: ['Osito de peluche', 'Rosas decorativas y globo', 'Galletas, chocolates y letrero «Feliz día»'],
    imagen: felizDiaOso,
    alt: 'Ancheta con osito blanco, rosas rosadas, galletas y chocolates sobre base de madera «Feliz día»',
    encuadre: '50% 80%',
  },
  {
    id: 'caja-peluche',
    nombre: 'Caja de regalo con peluche',
    descripcion: 'Caja transparente con moño dorado, osita rosada, flores y chocolates.',
    ocasiones: ['amor-amistad', 'cumpleanos', 'aniversario'],
    incluye: ['Osita de peluche', 'Flores y chocolates', 'Galletas y caja con moño'],
    imagen: cajaPeluche,
    alt: 'Caja transparente con moño dorado, osita de peluche rosada, galletas y chocolates',
    encuadre: '50% 75%',
  },
  {
    id: 'te-quiero',
    nombre: 'Ancheta Te Quiero',
    descripcion: 'Globo de corazón, osito y dulces en rojo intenso.',
    ocasiones: ['amor-amistad', 'aniversario'],
    incluye: ['Osito con corazón «Te quiero»', 'Globo metalizado de corazón', 'Galletas y chocolates'],
    imagen: teQuiero,
    alt: 'Ancheta roja con globo de corazón, osito gris con corazón «Te quiero», galletas y chocolates',
    encuadre: '50% 85%',
  },
  {
    id: 'mug-sorpresa',
    nombre: 'Mug sorpresa',
    descripcion: 'Un mug lleno de dulces, con rosa, osito y topper de mensaje.',
    ocasiones: ['cumpleanos', 'amor-amistad', 'mama-papa'],
    incluye: ['Mug de cerámica', 'Rosa y osito de peluche', 'Dulces surtidos y topper'],
    imagen: mugSorpresa,
    alt: 'Mug con rosa roja, osito de peluche, dulces y topper «Feliz día»',
    encuadre: '50% 90%',
  },
  {
    id: 'cajas-feliz-dia',
    nombre: 'Caja Feliz Día',
    descripcion: 'Caja transparente con asa, flores y dulces o peluche, y topper de mensaje.',
    ocasiones: ['cumpleanos', 'mama-papa'],
    incluye: ['Flores decorativas', 'Chocolates o peluche', 'Topper «Feliz día»'],
    imagen: cajasFelizDia,
    alt: 'Dos cajas transparentes con asa: una con flores amarillas y chocolates, otra con osita «Te amo»',
    encuadre: '70% 50%',
  },
  {
    id: 'ramos-caja',
    nombre: 'Ramo en caja transparente',
    descripcion: 'Ramos de flores decorativas con perlas y moño, listos para regalar.',
    ocasiones: ['amor-amistad', 'mama-papa', 'grados'],
    incluye: ['Ramo de flores decorativas', 'Caja transparente con moño', 'Varios colores'],
    imagen: ramosCaja,
    alt: 'Ramos de flores decorativas en cajas transparentes, en tonos lila, azul y rosado',
  },
  {
    id: 'mug-caja',
    nombre: 'Mug en caja de regalo',
    descripcion: 'Mugs con mensaje y cucharita, en caja roja de corazones.',
    ocasiones: ['amor-amistad', 'mama-papa', 'cumpleanos'],
    incluye: ['Mug de cerámica con mensaje', 'Cucharita', 'Caja de regalo'],
    imagen: mugCaja,
    alt: 'Mugs blancos con mensajes «Te quiero» y «Feliz día» en cajas rojas con cucharita',
  },
  {
    id: 'ancheta-azul',
    nombre: 'Ancheta azul Te Amo',
    descripcion: 'Papel azul, globo de corazón y dulces surtidos en un vaso decorado.',
    ocasiones: ['amor-amistad', 'aniversario'],
    incluye: ['Globo «Te amo»', 'Galletas y chocolates surtidos', 'Vaso decorado con moños'],
    imagen: anchetaAzul,
    alt: 'Ancheta con papel azul, globo de corazón «Te amo», galletas y chocolates en un vaso con moños rojos',
  },
  {
    id: 'mini-anchetas',
    nombre: 'Mini anchetas',
    descripcion: 'Detalles pequeños con dulces, osito o globo para sorprender en cualquier momento.',
    ocasiones: ['cumpleanos', 'amor-amistad'],
    incluye: ['Dulces y chocolates surtidos', 'Osito o globo', 'Varios colores y mensajes'],
    imagen: miniAnchetas,
    alt: 'Variedad de mini anchetas de colores con dulces, ositos y globos',
  },
];

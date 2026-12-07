import type { ImageMetadata } from 'astro';

import perfumesSet from '../assets/variedades/perfumes-set.jpg';
import perfumesSplash from '../assets/variedades/perfumes-splash.jpg';
import perfumeTacon from '../assets/variedades/perfume-tacon.jpg';
import perfumeCaballero from '../assets/variedades/perfume-caballero.jpg';
import bisuteriaJuego from '../assets/variedades/bisuteria-juego.jpg';
import bisuteriaAretes from '../assets/variedades/bisuteria-aretes.jpg';
import bisuteriaPulseras from '../assets/variedades/bisuteria-pulseras.jpg';
import monosCabello from '../assets/variedades/monos-cabello.jpg';
import pelucheOsoCafe from '../assets/variedades/peluche-oso-cafe.jpg';
import pelucheOsoGrande from '../assets/variedades/peluche-oso-grande.jpg';
import pelucheOsoBlanco from '../assets/variedades/peluche-oso-blanco.jpg';
import pelucheMinnie from '../assets/variedades/peluche-minnie.jpg';
import hogarToallas from '../assets/variedades/hogar-toallas.jpg';
import hogarCubrelecho from '../assets/variedades/hogar-cubrelecho.jpg';
import hogarEdredon from '../assets/variedades/hogar-edredon.jpg';
import hogarAlmohada from '../assets/variedades/hogar-almohada.jpg';
import cuidadoShampoo from '../assets/variedades/cuidado-shampoo.jpg';
import cuidadoAcondicionador from '../assets/variedades/cuidado-acondicionador.jpg';
import cuidadoAnticaspa from '../assets/variedades/cuidado-anticaspa.jpg';
import cuidadoCepillos from '../assets/variedades/cuidado-cepillos.jpg';

/*
 * Productos individuales de la tienda, agrupados por categoría.
 * Cada categoría muestra una foto principal y hasta tres fotos pequeñas.
 * Para cambiar una foto: guárdala en src/assets/variedades/, impórtala arriba y úsala abajo.
 */

export interface Foto {
  src: ImageMetadata;
  /** Qué se ve en la foto (texto alternativo). */
  alt: string;
  /** Parte de la foto que se ve si se recorta (object-position), por ejemplo '50% 20%'. */
  encuadre?: string;
}

export interface Variedad {
  id: string;
  nombre: string;
  descripcion: string;
  /** Completa la frase «quiero información sobre…» del mensaje de WhatsApp. */
  sobre: string;
  portada: Foto;
  /** Hasta tres fotos pequeñas debajo de la principal. */
  fotos: Foto[];
}

export const variedades: Variedad[] = [
  {
    id: 'perfumes',
    nombre: 'Perfumes y splash',
    descripcion: 'Perfumes para dama y caballero, body splash y sets de regalo.',
    sobre: 'perfumes y body splash',
    portada: { src: perfumesSet, alt: 'Set de regalo con tres perfumes en forma de osito' },
    fotos: [
      { src: perfumesSplash, alt: 'Body splash en cinco aromas y colores' },
      { src: perfumeTacon, alt: 'Perfume con frasco en forma de tacón rosado brillante' },
      { src: perfumeCaballero, alt: 'Perfume para caballero con su caja' },
    ],
  },
  {
    id: 'bisuteria',
    nombre: 'Bisutería y accesorios',
    descripcion: 'Collares, aretes, pulseras y moños para el cabello.',
    sobre: 'bisutería y accesorios',
    portada: { src: bisuteriaJuego, alt: 'Juego dorado de collar y aretes en forma de mariposa', encuadre: '50% 15%' },
    fotos: [
      { src: bisuteriaAretes, alt: 'Aretes dorados y plateados en forma de corazón' },
      { src: bisuteriaPulseras, alt: 'Pulseras doradas y tricolor de Colombia' },
      { src: monosCabello, alt: 'Moños grandes de satín azul y amarillo para el cabello' },
    ],
  },
  {
    id: 'peluches',
    nombre: 'Peluches',
    descripcion: 'Osos de varios tamaños y peluches de personajes.',
    sobre: 'peluches',
    portada: { src: pelucheOsoCafe, alt: 'Oso de peluche café con huellas en las patas' },
    fotos: [
      { src: pelucheOsoGrande, alt: 'Oso de peluche grande color miel con corazón' },
      { src: pelucheOsoBlanco, alt: 'Oso de peluche blanco con puntos de colores' },
      { src: pelucheMinnie, alt: 'Peluche de Minnie con vestido rosado' },
    ],
  },
  {
    id: 'hogar',
    nombre: 'Hogar',
    descripcion: 'Toallas, cubrelechos, edredones y almohadas.',
    sobre: 'productos para el hogar',
    portada: { src: hogarToallas, alt: 'Toallas de colores dobladas en un estante' },
    fotos: [
      { src: hogarCubrelecho, alt: 'Cubrelecho estampado en su empaque' },
      { src: hogarEdredon, alt: 'Edredón rojo en su empaque' },
      { src: hogarAlmohada, alt: 'Almohada de fibra siliconada de 50 × 70 cm' },
    ],
  },
  {
    id: 'cuidado-personal',
    nombre: 'Cuidado personal',
    descripcion: 'Shampoo, acondicionador, cepillos y más para el cabello.',
    sobre: 'productos de cuidado personal',
    portada: { src: cuidadoShampoo, alt: 'Shampoos de varias marcas y aromas' },
    fotos: [
      { src: cuidadoAcondicionador, alt: 'Acondicionadores de coco, aguacate y açaí' },
      { src: cuidadoAnticaspa, alt: 'Shampoos anticaspa' },
      { src: cuidadoCepillos, alt: 'Cepillos para el cabello' },
    ],
  },
];

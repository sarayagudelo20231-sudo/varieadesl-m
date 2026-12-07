# Variedades LyL — sitio web

Landing de **Variedades LyL**, negocio de anchetas y detalles personalizados.
*Detalles que enamoran, momentos que perduran.*

Hecha con [Astro](https://astro.build) y Tailwind CSS, siguiendo el manual de marca (`docs/brand/`).
Se publica en **Cloudflare Workers** como sitio estático (ver [Publicación](#publicación-cloudflare)):
**https://varieadesl-l.project-pjic.workers.dev/**

## Requisitos

- Node.js 22.23 o superior (probado con Node 24; `.node-version` fija 24.21.0 para Cloudflare)
- npm

## Comandos

| Comando                 | Qué hace                                                       |
| ----------------------- | -------------------------------------------------------------- |
| `npm install`           | Instala las dependencias                                       |
| `npm run dev`           | Servidor local en `http://localhost:4321/`                     |
| `npm run build`         | Genera el sitio final en `dist/`                               |
| `npm run preview`       | Muestra localmente el sitio ya compilado                       |
| `npm run check`         | Revisa errores de tipos y plantillas                           |
| `npm run cf:preview`    | Compila y sirve el sitio con el mismo motor de Cloudflare      |
| `npm run deploy`        | Compila y publica desde tu equipo (pide iniciar sesión)        |
| `npm run brand:extract` | Vuelve a generar el logo desde la lámina del manual            |

> Los scripts llaman a Astro y a Wrangler con `node node_modules/…` en lugar de `astro` o `wrangler`.
> Así funcionan aunque la carpeta del proyecto tenga `&` en el nombre (en Windows, los atajos
> `.cmd` de npm fallan con ese carácter). Por la misma razón, usa `npm run …` y no `npx astro …`.

## Dónde cambiar el contenido

Todo el texto que cambia con frecuencia está en `src/data/`:

- **`negocio.ts`** — WhatsApp, ciudad, zona de entrega y horario.
- **`catalogo.ts`** — las anchetas y detalles: nombre, descripción, ocasiones, "incluye", foto y
  precio desde (opcional; sin precio, la tarjeta invita a cotizar por WhatsApp).
- **`variedades.ts`** — los productos de la tienda por categoría (perfumes, bisutería, peluches,
  hogar, cuidado personal), cada una con una foto principal y tres pequeñas.
- **`ocasiones.ts`** — las ocasiones que aparecen en la página y en los filtros del catálogo.

### Fotos

Las fotos están en `src/assets/anchetas/` y `src/assets/variedades/`. Para cambiar o agregar una:

1. Guarda la foto en la carpeta (JPG o PNG). En el catálogo se ve en formato cuadrado.
2. En el archivo de datos, impórtala y asígnala:

   ```ts
   import desayuno from '../assets/anchetas/desayuno.jpg';
   // …
   { id: 'desayuno-sorpresa', nombre: 'Desayuno sorpresa', imagen: desayuno, /* … */ }
   ```

3. Si es vertical u horizontal, usa `encuadre` para elegir qué parte se ve (por ejemplo `'50% 80%'`).

Astro la optimiza sola. Antes de subir una foto, revisa que no se lean nombres, mensajes privados
ni datos personales (en tarjetas, pantallas o etiquetas).

## Marca

| Color          | Hex       | Uso en la web                                     |
| -------------- | --------- | ------------------------------------------------- |
| Morado         | `#6C4CE8` | Botones, títulos pequeños, banda final            |
| Amarillo       | `#FFD93B` | Botones de pedido, brillos, acentos               |
| Turquesa       | `#2ED6C3` | Corazones, checks, botón flotante de WhatsApp     |
| Lila           | `#C7B8FF` | Bordes, líneas punteadas, fondos suaves           |
| Blanco         | `#FFFFFF` | Fondo base                                        |

Tipografías: **Montserrat** (títulos), **Poppins** (textos) y **Pacifico** (frases cortas de acento),
servidas desde el propio sitio con Fontsource. Los tokens están en `src/styles/global.css`.

El logo (`src/assets/brand/`) se recortó de la lámina de perfil del manual con
`scripts/extract-logo.mjs`. Si llegan los archivos originales (PNG transparente o SVG),
reemplaza los PNG conservando los nombres: `logo-color.png`, `logo-negativo.png` e `icono-mono.png`.

## Estructura

```
src/
  assets/brand/     logo a color, negativo e icono del moño
  assets/anchetas/  fotos de las anchetas y detalles
  assets/variedades/ fotos de los productos de la tienda
  components/       secciones de la página (Header, Hero, Ocasiones, Catalogo, Variedades, ComoPedir…)
  data/             contenido editable
  layouts/Base.astro  <head>: SEO, Open Graph, fuentes
  lib/              enlaces de WhatsApp, formato de precios, rutas
  pages/index.astro la landing
  pages/404.astro   página de "no encontrada"
  styles/global.css colores y tipografías de la marca
docs/brand/         láminas del manual de marca
scripts/            extracción del logo
wrangler.jsonc      configuración de Cloudflare Workers
```

## Publicación (Cloudflare)

El sitio es 100 % estático: Astro lo genera en `dist/` y Cloudflare Workers lo sirve como
*static assets* (no necesita adaptador). La configuración está en `wrangler.jsonc`.

### Conectar el repositorio (una sola vez)

En Cloudflare: **Workers & Pages → Create → Import a repository** → elige este repositorio y usa:

| Campo           | Valor                |
| --------------- | -------------------- |
| Project name    | `varieadesl-l` (igual al `name` de `wrangler.jsonc`) |
| Build command   | `npm run build`      |
| Deploy command  | `npx wrangler deploy`|

Desde ahí, cada push a `main` vuelve a publicar el sitio solo.

### Después del primer despliegue

Copia la URL que te da Cloudflare (o tu dominio propio) en `SITE_URL` dentro de
`astro.config.mjs` y haz push. Con eso se generan el enlace canónico y la imagen que se ve
al compartir el sitio por WhatsApp o redes.

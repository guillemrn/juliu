# Juliú · Landing

Landing de Juliú hecha con [Astro](https://astro.build). Es un sitio estático: se genera en HTML y CSS, casi sin JavaScript.

## Correr en tu Mac

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera /dist listo para publicar
npm run preview   # revisa el build
```

## Dónde cambiar cosas

| Qué | Archivo |
|---|---|
| Correo, redes, reseña, formulario | `src/data/site.ts` |
| Libros (links de Amazon, textos, portadas) | `src/data/books.ts` |
| Colores y botones del kit | `src/styles/global.css` |
| Cada sección | `src/components/*.astro` |
| Dominio | `astro.config.mjs` → `site` |

## Hero dinámico

El hero cambia según la hora del visitante: 6–10 mañana, 10–17 día, 17–20 atardecer, 20–6 noche.
Para ver una escena fija agrega `?scene=morning`, `day`, `golden` o `night` a la URL.
Las escenas están en `src/components/scenes/` (SVG, se ven nítidas en cualquier pantalla) y las ilustraciones de la familia en `src/assets/family/`.

## Pendientes

- Link de Amazon de **Adventures at the Park** (`books.ts` → `url`). Mientras esté vacío, el botón dice "Coming soon".
- Proveedor del formulario de la página gratis (`site.ts` → `formAction`).
- Correo, Instagram, Pinterest y link de Aventuras con Papá (`site.ts`).
- Dominio final (`astro.config.mjs` y `public/robots.txt`).

## Publicar

Conecta la carpeta a **Netlify**, **Vercel** o **Cloudflare Pages** (los tres son gratis para esto):
build command `npm run build`, output `dist`.

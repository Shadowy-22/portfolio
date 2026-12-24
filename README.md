# Portfolio de Juan Bautista Aguilar

Sitio personal en español, inglés y portugués de Brasil, hecho con Next.js, React, TypeScript y Tailwind CSS.

## Cómo usarlo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # compila el sitio
npm run lint    # revisa el código
```

## Dónde está cada cosa

| Carpeta | Qué tiene |
| --- | --- |
| `src/content` | Todos los textos, uno por idioma (`es.ts`, `en.ts` y `pt.ts`) |
| `src/data` | Proyectos, tecnologías y enlaces |
| `src/components` | Las secciones y las piezas de la página |
| `src/lib/plants.ts` | El motor que dibuja las plantas en un canvas |
| `src/app/[locale]` | Las páginas |

## Algunas decisiones

- **Tres idiomas con tipos:** todos los archivos de textos cumplen el mismo tipo, así que si falta una traducción el sitio no compila.
- **Fichas con enlace propio:** cada proyecto se abre en una ventana desde la portada y también funciona como página, gracias a las rutas interceptadas de Next.js.
- **Plantas generadas por código:** no son imágenes. Se dibujan según el tamaño de la pantalla, solo mientras se ven, y quedan quietas si la persona pidió menos movimiento.
- **Todo estático:** las páginas se generan al compilar.

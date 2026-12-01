# Índice Vivo · Portafolio Full Stack

**A bilingual portfolio that presents software projects through technical case studies.**

Índice Vivo reúne proyectos personales, académicos y colaborativos de Santiago Lehnert. Organiza cada caso alrededor del problema, las decisiones de implementación y las referencias técnicas que se pueden revisar.

![Caso de RutaBase en el portafolio, con el encabezado y la descripción del proyecto en español](docs/assets/caso-rutabase.webp)

## Qué incluye

- Home, archivo de proyectos y casos de estudio en español e inglés. La versión 2.2 reúne diez fichas y tres casos.
- HTML prerenderizado por ruta, sitemap, metadatos localizados y páginas 404.
- Catálogo y textos en archivos de contenido. Cada caso puede enlazar su propio repositorio o referencias técnicas.
- CV público local con correo y enlaces de contacto. El PDF candidato elimina el teléfono.

## Arquitectura

```mermaid
flowchart LR
    Content["Catálogo, casos y rutas"] --> React["Vistas React bilingües"]
    React --> Vite["Build cliente y SSR con Vite"]
    Vite --> Prerender["Prerender, sitemap y 404"]
    Prerender --> Dist["dist para hosting estático"]
```

| Ruta | Responsabilidad |
|---|---|
| `src/content/` | Catálogo, casos, idiomas, rutas y medios. |
| `src/pages/`, `src/components/` | Vistas y componentes compartidos. |
| `src/entry-client.jsx`, `src/entry-server.jsx` | Hidratación cliente y render en build. |
| `scripts/prerender.mjs` | Generación de HTML, sitemap, robots y cabeceras de assets. |
| `public/img/`, `static/img/` | Copias del CV público. El build sirve el archivo de `public/`. |

## Ejecutar y revisar

Usá la versión de Node.js de `.nvmrc`. El portafolio se ejecuta sin servidor de aplicaciones, base de datos ni variables de entorno obligatorias.

```sh
npm ci
npm run dev
```

Para revisar el artefacto de producción:

```sh
npm run build
npm run preview
```

Abrí `http://localhost:4173/es/`. Ejecutá `npm run lint` para lint y `npm test` después de compilar. `npm run check:links -- docs/enlaces.json` consulta URLs externas. El artefacto estático se escribe en `dist/`.

En PowerShell, `$env:PORTFOLIO_QA='1'; npm run preview` habilita diagnósticos locales. Abrí una ruta con `?axe` y consultá `#axe-result`. Usá `?axe&mode=metrics` y `#perf-result` para observar métricas locales. Esas rutas pertenecen al servidor de revisión.

## Estado y autoría

Portafolio personal de Santiago Lehnert. El trabajo propio se identifica en las fichas y en sus referencias. Los permisos de publicación sobre código, marcas, imágenes y datos de terceros se resuelven por proyecto. La publicación del CV corregido y el retiro de sus copias anteriores quedan pendientes.

- [Contenido editable de los casos](src/content/cases.json)
- [Código de RutaBase](https://github.com/Sannlehnert/calculadora-envios)
- [Informe, arquitectura y checklist](docs/entrega-v2-2.md)
- [Inventario y evidencia técnica](docs/evidencia-proyectos.md)
- [Seguimiento de los 28 hallazgos originales](docs/auditoria-seguimiento.md)
- [Control de calidad final de V2.2](docs/control-calidad-v2-2.md)
- [Checklist de publicación](docs/checklist-publicacion-v2-2.md)

# Índice Vivo V2.2

Portfolio bilingüe de Santiago Lehnert. React y Vite generan HTML estático para la home, el archivo y los tres casos de estudio en español e inglés. La home muestra la presentación profesional antes de los proyectos y permite descubrir las diez piezas. Las capturas y los fragmentos de código proceden de las aplicaciones y repositorios originales.

## Ejecutar

Usá Node.js 24. La versión de la revisión local figura en .nvmrc.

```sh
npm ci
npm run dev
```

Para revisar la distribución final:

```sh
npm run build
npm run preview
```

Abrí http://localhost:4173/es/. Lint con `npm run lint`. Pruebas del resultado de build con `npm test`. Revisión HTTP de enlaces externos con `npm run check:links -- docs/enlaces.json`. Las comprobaciones de build necesitan compilar primero.

Para repetir axe en PowerShell, ejecutá `$env:PORTFOLIO_QA='1'; npm run preview` y abrí una ruta con `?axe`. El resultado JSON está en `#axe-result`. Para medir inicio local usá `?axe&mode=metrics` y leé `#perf-result`. Estas rutas de diagnóstico pertenecen al servidor local de revisión.

## Código y documentación

- `src/content/site.js` define las rutas, navegaciones, metadatos y textos de interfaz.
- `src/content/projects.json` contiene el catálogo central. `cases.json` contiene el relato y las referencias de los casos; se carga al abrirlos.
- `src/pages` y `src/components` comparten el contenido y la presentación. `src/styles.css` define los tokens y estilos del sistema.
- `scripts/prerender.mjs` genera el HTML, sitemap y robots. `static` contiene el CV, el favicon y las imágenes sociales.
- [Informe, arquitectura y checklist](docs/entrega-v2-2.md)
- [Inventario y evidencia técnica](docs/evidencia-proyectos.md)
- [Seguimiento de los 28 hallazgos originales](docs/auditoria-seguimiento.md)
- [Control de calidad final de V2.2](docs/control-calidad-v2-2.md)
- [Checklist de publicación](docs/checklist-publicacion-v2-2.md)

La salida de despliegue preparada es `dist/`. La presente revisión se realizó en `feat/portfolio-v2-2` sobre el commit base `c15ff1e`, desde una copia limpia. La publicación requiere autorización expresa.

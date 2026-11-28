# Entrega de implementación · Índice Vivo V2.2

Revisión del 26 de noviembre de 2026. Rama local `feat/portfolio-v2-2` creada sobre `main` en `c15ff1e45678c9a101848a316c2ea39c84bea151`. El checkout recién clonado estaba limpio. Se compararon el árbol de nueve proyectos, los 87 archivos del paquete aprobado y la producción visitada. La implementación y la validación quedaron en la rama aislada.

## Cambios principales

- Nombre, Full Stack Developer, ubicación y propuesta de valor están en el primer encuadre. «Del gesto al sistema» encuadra el selector de capturas.
- La presentación va inmediatamente después del hero. Usa el retrato original y la formación actual confirmada: segundo año finalizado de la Tecnicatura Superior en Desarrollo de Software Full Stack, con el título todavía en curso.
- Tres proyectos compactos dan acceso a casos independientes. Siete entradas de archivo permanecen visibles en la misma home, con Devise Latam destacado. El archivo independiente reúne los diez.
- Capacidades con ejemplos concretos de desarrollo, backend, persistencia e ingeniería. Contacto directo con estado accesible de copiado.
- HTML estático bilingüe, metadatos específicos, enlaces alternos recíprocos, robots, sitemap, icono y errores 404 localizados.

## Arquitectura

| Pieza | Función |
| --- | --- |
| `src/content/site.js` | Rutas y alternos, traducciones de interfaz y perfil, capacidades, enlaces y metadatos |
| `src/content/projects.json` | Catálogo de diez entradas, con capturas, destinos, tecnologías y descripciones |
| `src/content/cases.json` | Seis capítulos por caso, trazabilidad, fragmentos literales y límites |
| `src/components` | Firma, cabecera, contacto, selector, tarjetas, archivo, imágenes responsivas y visor |
| `src/pages` | Home y casos. Archivo y 404 se resuelven con el layout compartido |
| `src/entry-client.jsx` y `src/entry-server.jsx` | Hidratación React y renderizado al compilar |
| `scripts/prerender.mjs` y `netlify.toml` | HTML por ruta, sitemap, robots, 404 y caché para recursos con hash |

El navegador gestiona enlaces, historial y posición. La app devuelve el foco al control de origen o lo mueve al título de la página nueva. El idioma viene de la URL. La preferencia local se valida y se consulta al entrar por la raíz. El menú móvil se oculta de la navegación por teclado cuando está cerrado. En el visor, Tab y Shift+Tab circulan en el diálogo y Escape devuelve el foco.

El único estado de aplicación es local. El catálogo no consulta APIs, carga archivos privados ni necesita un backend. Vite difiere el contenido y la interfaz de casos hasta que se abre una ruta de caso. Fuentes y capturas se sirven localmente. Los archivos WebP tienen tamaños intrínsecos y variantes responsivas. El HTML inicial incluye texto indexable. La guía oficial explica el flujo de prerenderizado de [Vite](https://vite.dev/guide/ssr) y las reglas de publicación estática están documentadas por [Netlify](https://docs.netlify.com/manage/routing/redirects/overview/).

Se mantuvo React 18. Vite pasó de 5 a 7 y ESLint de 8 a 9 para reparar la compatibilidad de la configuración y reducir avisos. Se retiraron Tailwind, el plugin de compresión, Framer Motion y React Icons del entorno de build de esta aplicación. El código usa CSS nativo y View Transitions progresivas. El plugin clásico de React declara compatibilidad hasta ESLint 9 y el registro de npm marca esa línea como fuera de soporte. La migración a ESLint 10 requiere sustituir o actualizar ese plugin. npm audit reportó cero avisos en el lockfile revisado. `axe-core` queda como herramienta de QA local y no aparece en el build público.

## Inventario incorporado

| Proyecto | Lugar en home | Evidencia |
| --- | --- | --- |
| Jineteando Zapala | Destacado 01 | Catálogo público, Vue 3, TypeScript y Supabase con PostgreSQL. Gestión administrativa documentada en código |
| Decision Lab | Destacado 02 | Vue 3, Express y PostgreSQL. API REST, autenticación, validaciones y regla de cierre |
| RutaBase | Destacado 03 | React, TypeScript, Zod y persistencia local. Cálculo de cotizaciones y desglose |
| Devise Latam | Destacado de archivo | Sitio audiovisual y captura pública |
| FitBox | Archivo | Frontend de gestión de gimnasio. Demo con pantalla de acceso |
| Smash House | Archivo | Pedidos, IndexedDB, simulador y BroadcastChannel |
| Grid Barbers | Archivo | Flujo público de turnos |
| Roma Mora | Archivo | Catálogo de espejos y filtro de color |
| Cooperativa Figueroa | Archivo | Sitio de servicios con recorrido de consulta |
| Privacy Shield | Archivo | Analizador web de URL y archivos |

Los nueve proyectos del repositorio original están incluidos. Jineteando es el décimo. Cada entrada tiene su descripción, categoría, captura, demo y código. Las fechas de captura identifican evidencia y se preservan cuando están documentadas. No se asignaron años de lanzamiento sin respaldo. NestJS, MySQL y Docker no se presentan como evidencia de los casos revisados. Los enlaces por proyecto y los commits están en [evidencia-proyectos.md](evidencia-proyectos.md).

## Resultados ejecutados

| Control | Resultado |
| --- | --- |
| Instalación desde el lockfile | `npm ci` completado con Node 24.14.0 |
| Build y lint | Correctos. Diez URLs canónicas más raíz y páginas de error |
| Pruebas reproducibles | 6/6 con Node. Catálogo, jerarquía, casos, SEO, enlaces internos, recursos y PDF |
| Navegador Chromium | 84/84 combinaciones de doce páginas y siete anchos: 320, 375, 390, 768, 834, 1024 y 1440 CSS px |
| Interacciones automatizadas de navegador | 21/21 tras hidratación. Selector, previews, menú, foco, visor, capítulos técnicos, idioma, siguiente caso y copiado |
| Consola del recorrido | Sin errores ni advertencias registrados |
| axe | 24 vistas en escritorio y móvil, cero infracciones detectadas. Cuatro revisiones manuales de la flecha del CTA blanco sobre cobalto, 6,56:1 |
| Enlaces públicos | 34/35 respondieron HTTP 200. LinkedIn devolvió 999 para la consulta. Se conservó el enlace original |
| npm audit | 0 vulnerabilidades informadas por npm para el lockfile final probado |
| Rendimiento local, móvil | Tres muestras, LCP 68–72 ms, CLS hasta 0,00193, 252.948 bytes transferidos |
| Rendimiento local, escritorio | Tres muestras, LCP 64–84 ms, CLS hasta 0,00860, 265.730 bytes transferidos |

Las mediciones de rendimiento son de Chromium en loopback con compresión HTTP de preview. El muestreo corresponde a la carga inicial tras las fuentes y dos cuadros. Excluye el script de instrumentación. No representa velocidad en Netlify, red móvil real ni datos de campo. INP de campo queda sin medición. Reflow y capturas se verificaron por emulación de ancho. Quedan para antes de publicar el zoom real, VoiceOver o NVDA, dispositivos táctiles físicos y otros motores. La revisión axe es parcial y no es una certificación.

Registros: [responsive](responsive.json), [interacciones](interacciones.json), [axe](axe.json), [rendimiento](rendimiento.json), [enlaces](enlaces.json) y [respuestas HTTP locales](http-local.json). La primera prueba lanzó varios controles antes de completar la hidratación. Los recorridos aprobados esperan la interacción visible. Las rutas de caso también precargan su módulo para adelantar la hidratación.

## Assets y pendientes

- Decision Lab usa el original del repositorio en WebP de 1440 px. La imagen sigue siendo una demo local histórica. Una captura actual necesita un entorno demostrativo real con datos de prueba autorizados.
- Jineteando dispone de catálogo y detalle reales, con versiones móviles. Incorporar panel de administración solo con capturas autorizadas de un entorno de prueba. El caso distingue código, acceso público y verificación privada pendiente.
- El CV es el PDF original, verificado byte a byte. Su educación figura como «2025–actual» y no refleja expresamente el segundo año finalizado. La web sí refleja la información profesional nueva.
- Las imágenes sociales se prepararon con el retrato y capturas existentes. Mantener licencias locales de las fuentes. El historial Git conserva los videos y otros originales. Vite publica solo los recursos vigentes en `static` y los usados en la compilación.
- Las historias y extractos técnicos están ligados a las fuentes detalladas en la evidencia. No hay credenciales ni cifras comerciales nuevas.

## Checklist previo al despliegue

- [x] Revisar identidad, perfil, formación, casos y archivo.
- [x] Ejecutar instalación reproducible, build, lint y pruebas.
- [x] Revisar títulos, hreflang, canonical, robots, sitemap, favicon y recursos locales.
- [x] Verificar el CV servido y los destinos de demos y repositorios.
- [ ] Validar LinkedIn manualmente en una sesión normal y revisar la actualización del CV.
- [ ] Revisar zoom real, lector de pantalla y tacto físico. Probar Safari y Firefox.
- [ ] Comprobar redirecciones y 404 en un entorno autorizado de Netlify. Medir con red moderada y posteriormente con datos de campo.
- [ ] Confirmar la decisión sobre captura nueva de Decision Lab y evidencia privada de Jineteando.
- [ ] Obtener autorización antes de integrar, enviar la rama al remoto o desplegar.

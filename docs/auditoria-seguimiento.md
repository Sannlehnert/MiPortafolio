# Seguimiento de la auditoría original

| ID | Estado | Evidencia o siguiente comprobación |
| --- | --- | --- |
| A01 | Resuelto | Previews con details/summary y enlaces visibles. Activación por Enter probada |
| A02 | Resuelto | Diálogo nativo con ciclo de foco, Escape y retorno. Probado en tres casos |
| A03 | Resuelto | El panel se oculta con display none y el disparador indica aria-expanded |
| A04 | Resuelto | Las previews se expanden junto al proyecto. El enlace al caso abre una URL directa |
| A05 | Resuelto | La matriz incluye 320 CSS px. El correo admite corte y no supera el ancho |
| A06 | Resuelto | CTA cobalto uniforme con blanco. Contraste 6,56:1 |
| A07 | Resuelto | H1 único por ruta y escalas de H2/H3 visibles en las capturas |
| A08 | Resuelto | El primer encuadre muestra nombre, rol, valor y una captura. Perfil antes de la evidencia |
| A09 | No aplicable | Capturas y botones reales sustituyen la etiqueta de video |
| A10 | Resuelto | Escape cierra el menú móvil y retorna al botón. Prueba de navegador |
| A11 | Resuelto | Redes rotuladas con texto y controles de imagen con nombre |
| A12 | No aplicable | Contacto directo y copiar correo con región de estado |
| A13 | Resuelto | UI ES/EN, URL, atributo lang, 404, capítulos y metadatos localizados |
| A14 | Resuelto | Decision Lab usa PostgreSQL. Privacy Shield figura como analizador web |
| A15 | Resuelto en build | robots.txt y sitemap.xml son archivos reales y se sirven con el tipo esperado localmente |
| A16 | Resuelto en build | Canonical, hreflang, social cards y casos prerenderizados |
| A17 | Resuelto | Dos archivos WOFF2 locales, sin peticiones a Google Fonts |
| A18 | Resuelto | El build no copia los MP4 originales. Previews WebP responsivas |
| A19 | No aplicable | Se retiró la reproducción automática |
| A20 | Resuelto | ESLint flat config funcional y lint sin reescritura. Ver pendiente de soporte del plugin en el informe |
| A21 | Resuelto en la revisión | npm audit final reportó cero. El lockfile retiene los parches compatibles |
| A22 | Resuelto | Node 24.14.0 en .nvmrc y Netlify, comprobado localmente |
| A23 | Resuelto | Cabecera móvil hasta 820 px. Se probó 768 y 834 px |
| A24 | Resuelto en CSS | View Transitions y animación del selector condicionadas a no-preference |
| A25 | Resuelto | Catálogo central, datos de casos separados y tokens CSS |
| A26 | Resuelto | README, suite de Node y registros de navegación, enlaces y accesibilidad |
| A27 | Resuelto | URL como fuente primaria de idioma y lectura validada con fallback si storage falla |
| A28 | Preparado. Pendiente en Netlify | Assets con hash y Cache-Control immutable configurado. Confirmar cabeceras efectivas al desplegar |

El informe de entrega lista las comprobaciones pendientes de entorno real y los límites de los casos. La auditoría de cada aplicación externa se describe en el documento de evidencia.

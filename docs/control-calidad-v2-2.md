# Control de calidad final · Índice Vivo V2.2

28 de noviembre de 2026 · `feat/portfolio-v2-2` · comparación con `b32c582`.

## Ajustes verificados

| Medida de la home ES | Base | Ajustes finales |
| --- | ---: | ---: |
| Espaciado de letras del titular, escritorio | −9,53 px | −6,50 px |
| Espaciado de letras del titular, móvil | −3,86 px | −2,63 px |
| Altura de la portada, móvil | 627 px | 608 px |
| Altura total de la home, móvil | 6.689 px | 6.532 px |
| Tamaño de «Full Stack Developer», escritorio / móvil | 41,6 / 21,6 px | 41,6 / 21,6 px |
| Proyectos visibles desde cada home | 10 | 10 |

Se liberó espacio entre letras y líneas sin cambiar el tamaño del titular ni los tipos. La home móvil recuperó 157 px (2,3 %) al ajustar separaciones entre secciones y filas. El rol profesional, la descripción y los accesos a proyectos y CV siguen en el primer viewport de las capturas. Se mantienen la captura de software, el lema «Del gesto al sistema» y el índice de proyectos. El retrato se muestra en blanco y negro mediante CSS para integrarlo a la paleta editorial. El original y las versiones WebP se conservan en color.

La galería `comparacion.html` reúne cinco pares de capturas en la carpeta de evidencias `outputs/qa-final-v2-2`. Incluye las dos portadas, los retratos y la home móvil completa. Las ventanas solicitadas fueron de 1440 × 900 y 390 × 844 CSS px, con 1425 y 375 CSS px útiles por la barra de desplazamiento. Los archivos JPEG de portada miden 1425 × 891 y 375 × 812 px, respectivamente.

## Instalación y comportamiento

Node **24.14.0** (declarado en `.nvmrc` y `netlify.toml`) y npm **11.18.0**.

| Comprobación | Resultado |
| --- | --- |
| `npm ci` | OK. 267 paquetes instalados. La auditoría de npm informó 0 vulnerabilidades. Emitió avisos sobre ESLint 9.39.5 y el script de instalación de esbuild 0.28.2. |
| `npm run build` | OK. Vite 7.3.8 generó 10 páginas canónicas, la entrada raíz y los 404 localizados. |
| `npm run lint` y `npm test` | OK. 7 pruebas de build aprobadas. Cubren proyectos, contenido prerenderizado, rutas bilingües, casos, enlaces, metadatos, assets y estado inicial de los controles. |
| Arranque lento y teclado | 10 de 10 en Chromium al retener la carga del módulo React y liberarla después. Menú, enlaces, índice del caso y previews nativos funcionan sobre el HTML inicial. El selector, la copia de correo, las pestañas técnicas y la ampliación de imágenes se habilitan al hidratar. |
| Casos de estudio | 6 de 6. Se alternó entre interfaz y vista técnica en los tres casos y en ambos idiomas. Se comprobó el orden de foco, cierre con Escape y devolución del foco en el menú y el visor. |
| axe | 24 revisiones (12 páginas × 2 anchos), 0 infracciones automáticas. Se verificaron a mano los avisos pendientes de contraste de las flechas blancas sobre cobalto (6,56:1). |
| Movimiento reducido | La preferencia activa del sistema se reflejó en Chromium: animación de portada deshabilitada y transición raíz de 0 s. |
| Zoom nativo de Brave | Home ES sin desborde horizontal al 200 % (955 × 452 CSS px de ventana, 947 px útiles) y al 400 % (477 × 226, 473 px útiles). Caso ES de Decision Lab sin desborde al 400 % con el mismo ancho útil. Se restauró el zoom a 100 %. |

### Dimensiones efectivas

12 páginas (home, archivo, tres casos y 404 en cada idioma) × 7 anchos, 84 verificaciones. En Chromium no se observó desborde horizontal del documento ni del contenido principal en la matriz.

| Ancho × alto de ventana (CSS px) | Ancho útil | Ancho de la portada ES |
| --- | ---: | ---: |
| 320 × 844 | 305 | 267 |
| 375 × 844 | 360 | 319 |
| 390 × 844 | 375 | 332 |
| 768 × 844 | 753 | 669 |
| 834 × 844 | 819 | 727 |
| 1024 × 844 | 1009 | 896 |
| 1440 × 900 | 1425 | 1267 |

Firefox y WebKit no estuvieron disponibles. Quedan para comprobación en motores independientes y teléfonos físicos. La amplitud efectiva más baja de la matriz (305 px) complementa la prueba de zoom de escritorio.

## Rutas, SEO y Netlify

**27 de 27** respuestas HTTP verificadas en la vista previa local. Las diez rutas canónicas y sus variantes sin barra devolvieron 200, con canonical de barra final. La raíz devolvió 200 con canonical `/es/`. Dos rutas desconocidas devolvieron HTTP 404, en su idioma y con `noindex` en el HTML. Un recurso inexistente devolvió 404. Sitemap, robots y el CV existente devolvieron 200 con sus tipos esperados. La suite verifica además los alternates ES/EN recíprocos, los metadatos generados y los archivos referenciados.

Se revisó `netlify.toml`: compilación con Node 24.14.0, publicación desde `dist`, regla 404 localizada para `/en/*` respetando archivos existentes, y caché larga restringida a `/assets/*`. La vista previa local agrega su propio encabezado `X-Robots-Tag: noindex`. La resolución efectiva de rutas, redirecciones y encabezados de Netlify queda para una vista previa de despliegue autorizada. [Opciones de redirección de Netlify](https://docs.netlify.com/manage/routing/redirects/redirect-options/).

## Rendimiento local con red y CPU limitadas

Chromium local a 390 × 844 CSS px. Tres corridas por versión, alternadas y sin caché. Se sumaron 150 ms por pedido y se limitó el flujo agregado a 200.000 bytes/s (1,6 Mb/s). La limitación de CPU simuló contención del hilo principal con tareas de 24 ms cada 36 ms. Es una simulación reproducible de esta sesión, con resultados de laboratorio locales.

| Mediana de las tres corridas | Base | Ajustes finales |
| --- | ---: | ---: |
| LCP | 460 ms | 476 ms |
| CLS | 0,0019 | 0,0079 |
| Evento de carga | 1.698 ms | 1.745 ms |
| Transferencia | 264.179 B | 264.584 B |
| Selector habilitado después de hidratar | — | 1.245 ms |

El selector de la base ya aparecía habilitado en el HTML inicial, por lo que ese atributo no permite comparar su tiempo de respuesta. Los valores dependen del equipo local y del perfil aplicado. Quedan por medir el despliegue y las métricas de campo.

## Assets y pendientes

- **Decision Lab.** La demo pública lleva a `/iniciar-sesion` y pide iniciar sesión. Se conservó la captura histórica de una ejecución real. Queda condicionada una nueva captura de dashboard a disponer de una sesión de prueba o de una instancia local funcional con datos de prueba. [Demo pública](https://decision-lab-self.vercel.app/).
- **Jineteando Zapala.** Se conserva la evidencia pública del catálogo. Capturas administrativas pendientes de autorización y de una instancia adecuada para mostrarlas.
- **CV.** Sigue disponible el PDF actual. Su actualización queda pendiente de recibir el archivo nuevo.

Las evidencias individuales están en `outputs/qa-final-v2-2`, junto a la copia de trabajo: `build-y-pruebas.txt`, `rutas-http.json`, `hidratacion.json`, `casos-y-contraste.json`, `axe.json`, `viewport.json`, `zoom-nativo.json`, `accesibilidad-manual.json`, `comparacion-medidas.json`, `rendimiento-limitado.json` y `decision-lab-acceso.json`. La comparación usa las capturas de la carpeta `capturas/`.

[Checklist de publicación](checklist-publicacion-v2-2.md) · [Seguimiento de los 28 hallazgos de la auditoría](auditoria-seguimiento.md) · [Inventario de proyectos y evidencia](evidencia-proyectos.md)

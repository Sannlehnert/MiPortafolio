# Evidencia técnica y editorial

Revisión V2.2: 3/11/2026. Fuentes públicas y confirmaciones directas de Santiago. No se supone que el commit leído sea idéntico al código desplegado. No se ejecutaron operaciones de escritura en las aplicaciones.

## Confirmaciones del autor

- Jineteando Zapala: desarrollo completo individual, confirmado previamente en este chat.
- Decision Lab: frontend y backend completos individuales, confirmado el 3/11.
- RutaBase: desarrollo completo individual, confirmado el 3/11.
- Formación vigente: Desarrollo de Software en Instituto Técnico Superior de Cipolletti, confirmado el 3/11. Sin fechas de inicio o egreso inventadas.

## Jineteando Zapala

Código congelado: [35da838e27963bed65c9078f1be4edc6ec089871](https://github.com/Sannlehnert/jineteando-zapala/tree/35da838e27963bed65c9078f1be4edc6ec089871). Recorrido público observado en el ciclo de auditoría de octubre: catálogo, categorías, filtros, ficha, galería y destino contextual de WhatsApp. El destino se inspeccionó sin enviar un mensaje. Sin sesión, /admin redirigió al acceso.

| Afirmación del caso | Fuente |
| --- | --- |
| Consulta de productos, categorías e imágenes; filtro activo para listado público | [productos.ts, 17–24](https://github.com/Sannlehnert/jineteando-zapala/blob/35da838e27963bed65c9078f1be4edc6ec089871/frontend/src/infrastructure/productos.ts#L17-L24) |
| Separación entre catálogo, administración, dominio e infraestructura | Árbol y archivos de frontend/src revisados en V2/V2.1 |
| Supabase Auth y Storage en la implementación | [auth.ts](https://github.com/Sannlehnert/jineteando-zapala/blob/35da838e27963bed65c9078f1be4edc6ec089871/frontend/src/stores/auth.ts), [storage.ts](https://github.com/Sannlehnert/jineteando-zapala/blob/35da838e27963bed65c9078f1be4edc6ec089871/frontend/src/infrastructure/storage.ts) |
| Administración implementada | Vistas de panel/formulario y servicios de productos, categorías e imágenes |

Límites: CRUD autenticado y políticas desplegadas no probados. El store usa user_metadata.rol para el estado de administración de la interfaz; no equivale a autorización de servidor. La copia revisada no incluye las políticas SQL efectivas. La mejora propuesta exige versionarlas y comprobarlas en un entorno de prueba. No se afirma una vulnerabilidad explotada ni seguridad certificada. Se conserva el informe detallado del ciclo anterior en verificacion-jineteando.md.

## Decision Lab

Frontend: [2ffd592b477726ee41de89b702f2623c4426b8bf](https://github.com/Sannlehnert/decision-analytics-frontend/tree/2ffd592b477726ee41de89b702f2623c4426b8bf). Backend: [8fad6fdb4cad5b7f0fdb6faf50db8cc9d299bb1a](https://github.com/Sannlehnert/decision-analytics-backend/tree/8fad6fdb4cad5b7f0fdb6faf50db8cc9d299bb1a).

| Afirmación del caso | Fuente revisada |
| --- | --- |
| Node.js, Express, rutas REST y middlewares | [src/index.js](https://github.com/Sannlehnert/decision-analytics-backend/blob/8fad6fdb4cad5b7f0fdb6faf50db8cc9d299bb1a/src/index.js), package.json |
| PostgreSQL mediante Knex y pg | [baseDatos.js](https://github.com/Sannlehnert/decision-analytics-backend/blob/8fad6fdb4cad5b7f0fdb6faf50db8cc9d299bb1a/src/config/baseDatos.js) |
| Autenticación y validación en rutas de decisiones | [decisiones.rutas.js](https://github.com/Sannlehnert/decision-analytics-backend/blob/8fad6fdb4cad5b7f0fdb6faf50db8cc9d299bb1a/src/rutas/decisiones.rutas.js) |
| No cerrar una decisión sin resultado | [decision.servicio.js, 31–41](https://github.com/Sannlehnert/decision-analytics-backend/blob/8fad6fdb4cad5b7f0fdb6faf50db8cc9d299bb1a/src/servicios/decision.servicio.js#L31-L41) |
| Consultas delimitadas por usuario, con filtros | [decision.repositorio.js](https://github.com/Sannlehnert/decision-analytics-backend/blob/8fad6fdb4cad5b7f0fdb6faf50db8cc9d299bb1a/src/repositorios/decision.repositorio.js) |
| Resúmenes y evolución temporal | [metricas.servicio.js](https://github.com/Sannlehnert/decision-analytics-backend/blob/8fad6fdb4cad5b7f0fdb6faf50db8cc9d299bb1a/src/servicios/metricas.servicio.js) |
| Cliente Vue, Axios y servicios de decisiones | [api.js](https://github.com/Sannlehnert/decision-analytics-frontend/blob/2ffd592b477726ee41de89b702f2623c4426b8bf/src/services/api.js), [decisiones.servicio.js](https://github.com/Sannlehnert/decision-analytics-frontend/blob/2ffd592b477726ee41de89b702f2623c4426b8bf/src/services/decisiones.servicio.js), PanelControl.vue, Reportes.vue |

El cliente utiliza la URL pública decision-lab-api.onrender.com/api. No se leen credenciales ni archivos .env. La captura desicionlab.webp proviene del portfolio existente: muestra localhost:5173 y un dashboard. Se presenta como **demo local original**, no como prueba de una sesión actual en el despliegue. Los números 2 decisiones/50% son datos de esa captura y nunca métricas del impacto del proyecto.

Hay archivos de pruebas, pero package.json declara test: "...". No se afirma que la suite esté ejecutable ni aprobada. La revisión respalda estructura y reglas implementadas; no certifica aislamiento de usuarios o seguridad de producción.

## RutaBase

Código: [289e540404c4c61d490629f1ad020970b48d90f5](https://github.com/Sannlehnert/calculadora-envios/tree/289e540404c4c61d490629f1ad020970b48d90f5). Captura pública de la calculadora: 2/11/2026.

| Afirmación | Fuente |
| --- | --- |
| Distancia de ida y vuelta para combustible, tiempo, margen y recargos sobre subtotal | [calcularPrecioEnvio.ts, 8–20](https://github.com/Sannlehnert/calculadora-envios/blob/289e540404c4c61d490629f1ad020970b48d90f5/src/utilidades/calcularPrecioEnvio.ts#L8-L20) |
| Mínimo y redondeo hacia arriba | [calcularPrecioEnvio.ts, 22–27](https://github.com/Sannlehnert/calculadora-envios/blob/289e540404c4c61d490629f1ad020970b48d90f5/src/utilidades/calcularPrecioEnvio.ts#L22-L27) |
| Esquemas de entradas y parámetros | [esquemas.ts](https://github.com/Sannlehnert/calculadora-envios/blob/289e540404c4c61d490629f1ad020970b48d90f5/src/validaciones/esquemas.ts) |
| localStorage y tope de 50 cotizaciones | [almacenamiento.ts](https://github.com/Sannlehnert/calculadora-envios/blob/289e540404c4c61d490629f1ad020970b48d90f5/src/servicios/almacenamiento.ts) |

El transporte se valida como un enum, pero no cambia la fórmula en la función revisada. Distancia y tiempo son manuales; no se inventa una integración con mapas. El valor por defecto precioCombustible: 1.787 requiere comprobar unidades. Es una futura mejora visible, no una tarifa recomendada ni una garantía de precisión.

## Archivo completo

Los diez destinos se conservaron del portfolio y fueron inspeccionados en el ciclo de auditoría. El archivo no infiere funcionamiento privado a partir de una captura.

| Proyecto | Aplicación | Código | Alcance editorial admisible |
| --- | --- | --- | --- |
| Jineteando Zapala | [Catálogo](https://jineteandozapala.pages.dev/) | [Repositorio](https://github.com/Sannlehnert/jineteando-zapala) | Catálogo, administración implementada y Supabase |
| Decision Lab | [Demo](https://decision-lab-self.vercel.app/) | [Frontend](https://github.com/Sannlehnert/decision-analytics-frontend), [backend](https://github.com/Sannlehnert/decision-analytics-backend) | Interfaz, API y PostgreSQL |
| RutaBase | [Aplicación](https://rutabase.netlify.app/) | [Repositorio](https://github.com/Sannlehnert/calculadora-envios) | Cálculo y persistencia local |
| Devise Latam | [Sitio](https://deviselatam.netlify.app/) | [Repositorio](https://github.com/Sannlehnert/Devise) | Sitio con audiovisual y movimiento; sin atribuir a Santiago clientes o métricas de la agencia |
| FitBox | [Demo](https://fit-box.netlify.app/) | [Frontend](https://github.com/Sannlehnert/FrontendFitBox) | Frontend de gestión de gimnasio; acceso público con login |
| Smash House | [Demo](https://smash-house-ten.vercel.app/) | [Frontend](https://github.com/Sannlehnert/CarritoComidasFrontend) | Pedidos, IndexedDB, simulador y BroadcastChannel; no Socket.IO verificado |
| Grid Barbers | [Demo](https://gridbarbers.netlify.app/) | [Frontend](https://github.com/Sannlehnert/FrontendGridBarbers) | Selección de barbero, servicio, día y horario; sin crear reserva |
| Roma Mora | [Sitio](https://romamora.netlify.app/) | [Repositorio](https://github.com/Sannlehnert/RomaMora-Mejorado) | Espejos, catálogo y filtro de color |
| Cooperativa Figueroa | [Sitio](https://cooperativafigueroa.netlify.app/) | [Repositorio](https://github.com/Sannlehnert/Cooperativa-Figueroa) | Servicios y consulta/presupuesto; sin adjudicar garantías comerciales |
| Privacy Shield | [Demo](https://privacishield.netlify.app/) | [Repositorio](https://github.com/Sannlehnert/Privacy-Shield) | Aplicación web de análisis de URL/archivos; eficacia no evaluada |

## Integridad de «Detrás del sistema»

Los tres fragmentos se extraen de los archivos revisados, conservando su contenido y enlazando las líneas del commit. No se usó código ficticio. Los recorridos de tres pasos son resúmenes de responsabilidades observadas, no diagramas de redes, infraestructura o despliegues supuestos. La construcción del prototipo no ejecuta esos fragmentos ni se conecta a las API mostradas.

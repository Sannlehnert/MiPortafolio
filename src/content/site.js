import catalogue from './projects.json' with { type: 'json' };

export const projects = catalogue;
export const featured = projects.filter(project => project.no);
export const archive = projects.filter(project => !project.no);
export const origin = 'https://santiagolehnert.netlify.app';
export const cv = '/img/Santiago_Lehnert_Programador_CV.pdf';
export const email = 'santiagolehnert2016@gmail.com';
export const profiles = {
  GitHub: 'https://github.com/Sannlehnert',
  LinkedIn: 'https://www.linkedin.com/in/santiago-agust%C3%ADn-lehnert-a0ab28378',
};

export const localize = (lang, value) => typeof value === 'string' ? value : value[lang];

export const labels = {
  es: {
    nav: 'Navegación principal', skip: 'Saltar al contenido', menu: 'Menú', close: 'Cerrar',
    about: 'Sobre mí', work: 'Proyectos', archive: 'Archivo', skills: 'Capacidades', contact: 'Contacto',
    location: 'Neuquén, Argentina', tagline: ['Del gesto', 'al sistema.'],
    intro: 'Construyo aplicaciones web completas: interfaces claras, lógica de negocio y datos que funcionan juntos.',
    explore: 'Explorar proyectos', cv: 'Ver CV', cvNote: 'PDF en español',
    profileTitle: 'Construir para que funcione.',
    profile: 'Soy desarrollador Full Stack en Neuquén, Argentina. Desarrollé soluciones para comercios, sistemas de gestión, aplicaciones propias y proyectos académicos. Me interesa cómo una decisión de interfaz se conecta con las reglas y los datos que la sostienen.',
    education: 'Formación', studies: 'Finalicé el segundo año de la Tecnicatura Superior en Desarrollo de Software Full Stack.',
    institute: 'Instituto Técnico Superior de Cipolletti',
    selected: 'Selección / 01–03', selectedTitle: 'Tres aplicaciones.',
    selectedIntro: 'Un catálogo administrable, una aplicación con backend propio y una herramienta de cálculo.',
    heroSelect: 'Elegir proyecto de portada', openCase: 'Leer el caso', openArchive: 'Ver archivo completo',
    archiveTitle: 'Índice de proyectos.', archiveIntro: 'Un recorrido por sitios, sistemas de gestión y aplicaciones.',
    preview: 'Vista previa', spotlight: 'Destacado del archivo', demo: 'Abrir aplicación', source: 'Repositorio', backend: 'Repositorio del backend',
    capabilities: 'Cómo trabajo.', capabilityIntro: 'Conecto la experiencia de uso con las reglas y los datos del sistema.',
    contactTitle: '¿Qué querés construir?',
    contactIntro: 'Estoy abierto a oportunidades de desarrollo Full Stack y proyectos digitales. Si te interesa mi trabajo, conversemos.',
    copy: 'Copiar correo', copied: 'Correo copiado.', copyFailed: 'No se pudo copiar. Podés seleccionar el correo o abrir el enlace.',
    home: 'Inicio', next: 'Siguiente caso', index: 'En este caso', case: 'Caso de estudio',
    interface: 'Interfaz', system: 'Detrás del sistema', modes: 'Vistas de la evidencia',
    enlarge: 'Ampliar captura', gallery: 'Capturas de la aplicación', catalogue: 'Catálogo', detail: 'Ficha de producto',
    flow: 'Flujo verificado', snippet: 'Código del repositorio', limits: 'Límites de la verificación',
    own: 'Desarrollo integral individual', stack: 'Tecnologías', contribution: 'Contribución',
    missing: 'Esta página no existe.', missingHint: 'Podés volver al inicio o seguir explorando los proyectos.',
    sections: ['Contexto y problema', 'Alcance y contribución', 'Decisiones de UX y arquitectura', 'Lógica y funcionamiento', 'Evidencia y limitaciones', 'Aprendizajes y mejoras'],
    openInNew: 'abre en otra pestaña', footer: 'Volver arriba', english: 'Read in English', spanish: 'Leer en español',
    scrollImage: 'Captura ampliada. Usá las flechas o deslizá para recorrerla.',
  },
  en: {
    nav: 'Main navigation', skip: 'Skip to content', menu: 'Menu', close: 'Close',
    about: 'About', work: 'Projects', archive: 'Archive', skills: 'Capabilities', contact: 'Contact',
    location: 'Neuquén, Argentina', tagline: ['From gesture', 'to system.'],
    intro: 'I build complete web applications: clear interfaces, business logic and data that work together.',
    explore: 'Explore projects', cv: 'View résumé', cvNote: 'PDF in Spanish',
    profileTitle: 'Building things that work.',
    profile: 'I’m a Full Stack Developer based in Neuquén, Argentina. I’ve built digital solutions for shops, management systems, personal applications and academic projects. I’m interested in how an interface decision connects to the rules and data behind it.',
    education: 'Education', studies: 'I completed the second year of the Higher Technical Program in Full Stack Software Development.',
    institute: 'Instituto Técnico Superior de Cipolletti',
    selected: 'Selected work / 01–03', selectedTitle: 'Three applications.',
    selectedIntro: 'A managed catalogue, an application with its own backend and a pricing tool.',
    heroSelect: 'Select a cover project', openCase: 'Read the case study', openArchive: 'View full archive',
    archiveTitle: 'Project index.', archiveIntro: 'A selection of websites, management systems and applications.',
    preview: 'Preview', spotlight: 'Archive spotlight', demo: 'Open application', source: 'Repository', backend: 'Backend repository',
    capabilities: 'How I work.', capabilityIntro: 'I connect the user experience to the rules and data behind the system.',
    contactTitle: 'What do you want to build?',
    contactIntro: 'I’m open to Full Stack development opportunities and digital projects. If my work interests you, let’s talk.',
    copy: 'Copy email', copied: 'Email copied.', copyFailed: 'Couldn’t copy. You can select the address or open the link.',
    home: 'Home', next: 'Next case', index: 'In this case', case: 'Case study',
    interface: 'Interface', system: 'Behind the system', modes: 'Evidence views',
    enlarge: 'Enlarge screenshot', gallery: 'Application screenshots', catalogue: 'Catalogue', detail: 'Product detail',
    flow: 'Verified flow', snippet: 'Repository excerpt', limits: 'Verification limits',
    own: 'Independent end-to-end development', stack: 'Technologies', contribution: 'Contribution',
    missing: 'This page doesn’t exist.', missingHint: 'You can go home or keep exploring the projects.',
    sections: ['Context and problem', 'Scope and contribution', 'UX and architecture decisions', 'Logic and operation', 'Evidence and limitations', 'Lessons and improvements'],
    openInNew: 'opens in a new tab', footer: 'Back to top', english: 'Read in English', spanish: 'Leer en español',
    scrollImage: 'Enlarged screenshot. Use arrow keys or swipe to explore.',
  },
};

export const capabilities = [
  {
    title: 'Frontend', tech: 'React · Vue 3 · TypeScript',
    text: { es: 'Convierto tareas reales en interfaces claras y adaptables, con formularios y estados que ayudan a avanzar.', en: 'I turn practical tasks into clear responsive interfaces, with forms and states that help people move forward.' },
    project: 'rutabase',
  },
  {
    title: 'Backend', tech: 'Node.js · Express · REST · JWT',
    text: { es: 'Separo rutas, validación y reglas de negocio. En Decision Lab, una decisión no se cierra hasta registrar su resultado.', en: 'I separate routes, validation and business rules. In Decision Lab, a decision can only close after recording its outcome.' },
    project: 'decision-lab',
  },
  {
    title: { es: 'Datos', en: 'Data' }, tech: 'PostgreSQL · Supabase · localStorage',
    text: { es: 'Elijo la persistencia según el problema: datos relacionales para un catálogo y almacenamiento local para trabajar con cotizaciones.', en: 'I choose persistence to fit the problem: relational data for a catalogue and local storage for working with quotes.' },
    project: 'jineteando',
  },
  {
    title: { es: 'Ingeniería', en: 'Engineering' }, tech: 'Git · Zod · OpenAPI',
    text: { es: 'Registro decisiones en Git, valido entradas y documento contratos. La API de Decision Lab reúne ejemplos de esas prácticas.', en: 'I track decisions in Git, validate inputs and document contracts. The Decision Lab API brings those practices together.' },
    project: 'decision-lab',
  },
];

export const sectionIds = ['problem', 'scope', 'decisions', 'operation', 'evidence', 'future'];
export const homePath = lang => `/${lang}/`;
export const archivePath = lang => homePath(lang) + (lang === 'es' ? 'proyectos/' : 'projects/');
export const casePath = (lang, project) => archivePath(lang) + (project.slug ?? project.id) + '/';

export function routeFor(pathname) {
  const normalized = pathname.replace(/\/+$/, '') + '/';
  const lang = normalized.startsWith('/en/') ? 'en' : 'es';
  if (normalized === '/' || normalized === homePath(lang)) return { kind: 'home', lang };
  if (normalized === archivePath(lang)) return { kind: 'archive', lang };
  const project = featured.find(item => casePath(lang, item) === normalized);
  return project ? { kind: 'case', lang, project } : { kind: 'missing', lang };
}

export function routePath(route, lang = route.lang) {
  if (route.kind === 'archive') return archivePath(lang);
  if (route.kind === 'case') return casePath(lang, route.project);
  if (route.kind === 'missing') return homePath(lang) + '404/';
  return homePath(lang);
}

export const publicPaths = ['es', 'en'].flatMap(lang => [
  homePath(lang), archivePath(lang), ...featured.map(project => casePath(lang, project)),
]);

export function pageMeta(route) {
  const { lang, kind, project } = route;
  const t = labels[lang];
  const part = kind === 'case' ? project.name : kind === 'archive' ? t.archive : kind === 'missing' ? '404' : '';
  return {
    title: part ? part + ' · Santiago Lehnert' : 'Santiago Lehnert · Full Stack Developer',
    description: kind === 'case' ? localize(lang, project.summary) : kind === 'archive' ? t.archiveIntro : kind === 'missing' ? t.missing : t.intro,
    image: '/social/' + (kind === 'case' ? project.id : kind === 'archive' ? 'archive' : 'home') + '.jpg',
    canonical: origin + routePath(route),
  };
}

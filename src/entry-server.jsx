import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { CasePage } from './pages/Case.jsx';
import { origin, pageMeta, publicPaths, routeFor, routePath, profiles } from './content/site.js';

export { origin, publicPaths };
export function render(path) {
  const route = routeFor(path);
  return {
    route,
    meta: pageMeta(route),
    alternates: ['es', 'en'].map(lang => [lang, origin + routePath(route, lang)]),
    main: renderToString(<App route={route} CasePage={CasePage} />),
    structured: route.kind === 'home' ? {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Santiago Lehnert',
      jobTitle: 'Full Stack Developer',
      url: origin + routePath(route),
      sameAs: Object.values(profiles),
    } : undefined,
  };
}

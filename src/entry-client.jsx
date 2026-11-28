import { createRoot, hydrateRoot } from 'react-dom/client';
import { homePath, pageMeta, routeFor } from './content/site.js';
import App from './App.jsx';
import './styles.css';

const root = document.getElementById('root');
const route = routeFor(location.pathname);
if (location.pathname === '/') {
  try {
    // Explicit valid preference only. Old values and blocked storage are harmless.
    const preferred = localStorage.getItem('portfolio.language') ?? localStorage.getItem('language');
    if (preferred === 'en') location.replace(homePath('en') + location.hash);
  } catch { /* stay on the Spanish default */ }
}
const renderedLanguage = document.documentElement.lang;
document.documentElement.lang = route.lang;
document.title = pageMeta(route).title;
const CasePage = route.kind === 'case' ? (await import('./pages/Case.jsx')).CasePage : undefined;
const page = <App route={route} CasePage={CasePage} />;
if (root.firstElementChild && renderedLanguage === route.lang) hydrateRoot(root, page);
else createRoot(root).render(page);

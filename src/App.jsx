import { Contact, Footer, Header, useNavigationFocus } from './components/Layout.jsx';
import { ProjectArchive } from './components/Projects.jsx';
import { Home } from './pages/Home.jsx';
import { archivePath, homePath, labels, projects } from './content/site.js';

export default function App({ route, CasePage }) {
  useNavigationFocus();
  const { lang, kind, project } = route;
  const t = labels[lang];
  let page;
  if (kind === 'home') page = <Home lang={lang} t={t} />;
  if (kind === 'case') page = <CasePage project={project} lang={lang} t={t} />;
  if (kind === 'archive') page = <ProjectArchive items={projects} lang={lang} t={t} standalone />;
  if (kind === 'missing') page = (
    <section className="section shell missing">
      <p className="eyebrow">404</p><h1 tabIndex={-1}>{t.missing}</h1><p>{t.missingHint}</p>
      <div className="hero-actions">
        <a href={homePath(lang)} className="button">{t.home}</a>
        <a href={archivePath(lang)} className="button outline">{t.archive}</a>
      </div>
    </section>
  );
  return <>
    <a href="#content" className="skip">{t.skip}</a>
    <div id="top" />
    <Header route={route} t={t} />
    <main id="content" className={kind === 'home' ? 'home-page' : undefined} tabIndex={-1}>{page}</main>
    <Contact t={t} />
    <Footer t={t} />
  </>;
}

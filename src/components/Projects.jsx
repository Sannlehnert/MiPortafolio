import { useState } from 'react';
import { archivePath, casePath, featured, localize } from '../content/site.js';
import { Screenshot } from './Media.jsx';
import { useHydrated } from './useHydrated.js';

const github = repo => 'https://github.com/Sannlehnert/' + repo;

function External({ children, href, subject, t }) {
  return <a href={href} target="_blank" rel="noreferrer">
    {children} <span aria-hidden="true">↗</span><span className="sr-only"> · {subject} ({t.openInNew})</span>
  </a>;
}

export function ProjectLinks({ project, t }) {
  return <div className="link-row project-links">
    <External href={project.live} subject={project.name} t={t}>{t.demo}</External>
    <External href={github(project.repo)} subject={project.name} t={t}>{t.source}</External>
    {project.backend && <External href={github(project.backend)} subject={project.name} t={t}>{t.backend}</External>}
  </div>;
}

export function ProjectPicker({ lang, t }) {
  const ready = useHydrated();
  const [selected, setSelected] = useState(0);
  const project = featured[selected];
  const caption = localize(lang, project.capture);
  return (
    <aside className="hero-work" aria-label={t.heroSelect}>
      <figure>
        <a id="hero-case" href={casePath(lang, project)} className="hero-frame">
          <Screenshot key={project.id} path={project.image} alt={localize(lang, project.alt)}
            sizes="(min-width: 900px) 30vw, 95vw" priority />
        </a>
        <figcaption aria-live="polite">
          <span className="eyebrow">{project.no} / 03</span><span>{project.name}</span>
          <small>{caption}</small>
        </figcaption>
      </figure>
      <div className="picks" role="group" aria-label={t.heroSelect}>
        {featured.map((item, index) => <button key={item.id} type="button" disabled={!ready}
          aria-label={item.name} aria-pressed={index === selected} onClick={() => setSelected(index)}>{item.no}</button>)}
      </div>
    </aside>
  );
}

export function FeaturedProjects({ lang, t }) {
  return (
    <section className="section shell" id="projects" aria-labelledby="featured-title">
      <header className="section-head">
        <p className="eyebrow">{t.selected}</p><h2 id="featured-title">{t.selectedTitle}</h2><p>{t.selectedIntro}</p>
      </header>
      <div className="featured-list">
        {featured.map(project => (
          <article key={project.id} className={'featured-project tone-' + project.theme}>
            <div className="project-cover">
              <Screenshot path={project.image} alt={localize(lang, project.alt)}
                sizes="(min-width: 800px) 30vw, 90vw" />
            </div>
            <div className="project-info">
              <p className="eyebrow"><span>{project.no} / </span>{localize(lang, project.kind)}</p>
              <h3>{project.name}</h3>
              <p>{localize(lang, project.summary)}</p>
              <p className="stack">{project.stack}</p>
              <a className="case-link" id={'featured-' + project.id} href={casePath(lang, project)}>
                {t.openCase} <span aria-hidden="true">↗</span><span className="sr-only"> · {project.name}</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProjectArchive({ items, lang, t, standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section className={'section shell archive' + (standalone ? ' archive-page' : '')} id="archive" aria-labelledby="archive-title">
      <header className="section-head">
        <p className="eyebrow">{t.archive} / {String(items.length).padStart(2, '0')}</p>
        <Heading id="archive-title" tabIndex={standalone ? -1 : undefined}>{t.archiveTitle}</Heading><p>{t.archiveIntro}</p>
      </header>
      <div className="archive-list">
        {items.map((project, i) => <ArchiveEntry key={project.id} project={project} position={i + 1} lang={lang} t={t} />)}
      </div>
      {!standalone && <a className="button outline archive-cta" id="full-archive" href={archivePath(lang)}>
        {t.openArchive} <span aria-hidden="true">↗</span>
      </a>}
    </section>
  );
}

function ArchiveEntry({ project, position, lang, t }) {
  const description = localize(lang, project.description ?? project.summary);
  const alt = project.alt ? localize(lang, project.alt) : project.name + ' · ' + localize(lang, project.kind);
  const panel = (
    <figure>
      <Screenshot path={project.image} alt={alt} sizes="(min-width: 800px) 36vw, 90vw" />
      {project.note || project.caption ? <figcaption>{localize(lang, project.note ?? project.caption)}</figcaption> : null}
    </figure>
  );
  return (
    <article className={'archive-entry' + (project.featured ? ' archive-spotlight' : '')}>
      <div className="archive-entry-copy">
        <p className="eyebrow">{String(position).padStart(2, '0')} / {project.featured ? t.spotlight : localize(lang, project.kind)}</p>
        <h3>{project.name}</h3>
        <p>{description}</p>
        <p className="stack">{project.stack}</p>
        <ProjectLinks project={project} t={t} />
        {project.no && <a className="case-link" id={'archive-' + project.id} href={casePath(lang, project)}>
          {t.openCase} <span aria-hidden="true">↗</span><span className="sr-only"> · {project.name}</span>
        </a>}
      </div>
      {project.featured ? panel : <details className="archive-preview">
        <summary>{t.preview}<span className="sr-only"> · {project.name}</span></summary>
        {panel}
      </details>}
    </article>
  );
}

import { Icon } from '../components/Icon.jsx';
import { useId, useState } from 'react';
import { ProjectLinks } from '../components/Projects.jsx';
import { Screenshot, ScreenshotDialog } from '../components/Media.jsx';
import { useHydrated } from '../components/useHydrated.js';
import { archivePath, casePath, featured, localize, sectionIds } from '../content/site.js';
import cases from '../content/cases.json';

function TechnicalEvidence({ technical, l, t, id }) {
  const region = useId();
  return (
    <section className="technical" id={id}>
      <h2>{l(technical.title)}</h2>
      <p>{l(technical.intro)}</p>
      <h3 className="eyebrow">{t.flow}</h3>
      <ol>{technical.steps.map(step => <li key={step.es}>{l(step)}</li>)}</ol>
      <h3 id={region} className="eyebrow">{t.snippet} · {technical.file}</h3>
      <pre tabIndex={0} role="region" aria-labelledby={region}><code>{technical.code}</code></pre>
      <a href={technical.source} target="_blank" rel="noreferrer">{t.source} <Icon name="diagonal" /><span className="sr-only"> ({t.openInNew})</span></a>
      <p className="technical-limit">{l(technical.limit)}</p>
    </section>
  );
}

function CaseEvidence({ project, l, t }) {
  const ready = useHydrated();
  const [view, setView] = useState('interface');
  const [detail, setDetail] = useState(false);
  const [opened, setOpened] = useState(null);
  const path = detail ? project.detail : project.image;
  const mobile = detail ? project.detailMobile : project.mobile;
  const alt = detail ? t.detail + ' · ' + project.name : l(project.alt);
  const technical = <TechnicalEvidence technical={project.technical} l={l} t={t} />;
  return (
    <section className="case-evidence" aria-label={t.gallery}>
      <div className="evidence-switch" role="group" aria-label={t.modes}>
        {[['interface', t.interface], ['system', t.system]].map(([key, label]) => <button type="button" key={key} disabled={!ready}
          aria-pressed={view === key} aria-controls={'case-view-' + key} onClick={() => setView(key)}>{label}</button>)}
      </div>
      <div id="case-view-interface" hidden={view !== 'interface'}>
        {project.detail && <div className="detail-options" role="group" aria-label={t.gallery}>
          <button type="button" disabled={!ready} aria-pressed={!detail} onClick={() => setDetail(false)}>{t.catalogue}</button>
          <button type="button" disabled={!ready} aria-pressed={detail} onClick={() => setDetail(true)}>{t.detail}</button>
        </div>}
        <figure className="case-figure">
          <Screenshot path={path} mobile={mobile} alt={alt} sizes="(min-width: 1300px) 1150px, 90vw" priority />
          <figcaption>{l(project.caption)}</figcaption>
        </figure>
        <button className="button outline" type="button" disabled={!ready} onClick={event => {
          setOpened({ opener: event.currentTarget, title: project.name + ' / ' + t.enlarge, path, alt });
        }}>{t.enlarge} <Icon name="diagonal" /></button>
      </div>
      <div id="case-view-system" hidden={view !== 'system'}>{technical}</div>
      {opened && <ScreenshotDialog media={opened} t={t} onClose={() => setOpened(null)} />}
    </section>
  );
}

export function CasePage({ project, lang, t }) {
  const study = { ...project, ...cases[project.id] };
  const l = value => localize(lang, value);
  const next = featured[(featured.indexOf(project) + 1) % featured.length];
  return (
    <article className="shell case-page">
      <header className="case-head">
        <a className="case-link" id="case-archive" href={archivePath(lang)}><Icon name="left" /> {t.archive}</a>
        <p className="eyebrow">{t.case} / {project.no}</p>
        <h1 tabIndex={-1}>{project.name}<span>.</span></h1>
        <p className="case-lead">{l(study.tagline)}</p>
        <div className="case-facts">
          <div><p className="eyebrow">{t.contribution}</p><p>{t.own}</p></div>
          <div><p className="eyebrow">{t.stack}</p><p>{project.stack}</p></div>
        </div>
        <ProjectLinks project={project} t={t} />
      </header>
      <CaseEvidence project={study} l={l} t={t} />
      <div className="case-body">
        <nav className="chapter-nav" aria-label={t.index}>
          <p className="eyebrow">{t.index}</p>
          {sectionIds.map((id, i) => <a key={id} href={'#' + id}>{String(i + 1).padStart(2, '0')} / {t.sections[i]}</a>)}
        </nav>
        <div>
          {sectionIds.map((id, index) => {
            const content = study[id];
            return (
              <section className="chapter" id={id} key={id}>
                <p className="eyebrow">{String(index + 1).padStart(2, '0')} / {project.name}</p>
                <h2>{t.sections[index]}</h2>
                {Array.isArray(content) ? <ul>{content.map(item => <li key={item.es}>{l(item)}</li>)}</ul> : <p>{l(content)}</p>}
                {id === 'evidence' && <>
                  <aside className="scope-note"><h3 className="eyebrow">{t.limits}</h3><p>{l(study.limit)}</p></aside>
                  <ul className="source-list">{study.sources.map(source => <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer">{l(source.label)} <Icon name="diagonal" /><span className="sr-only"> ({t.openInNew})</span></a>
                  </li>)}</ul>
                </>}
              </section>
            );
          })}
        </div>
      </div>
      <div className="next-case"><p className="eyebrow">{t.next} / {next.no}</p>
        <a id="next-case" href={casePath(lang, next)}>{next.name} <Icon name="diagonal" /></a>
      </div>
    </article>
  );
}

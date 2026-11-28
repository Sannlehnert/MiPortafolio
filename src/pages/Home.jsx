import { Icon } from '../components/Icon.jsx';
import { CvLink } from '../components/Layout.jsx';
import { Screenshot } from '../components/Media.jsx';
import { FeaturedProjects, ProjectArchive, ProjectPicker } from '../components/Projects.jsx';
import { archive, capabilities, casePath, featured, localize } from '../content/site.js';

export function Home({ lang, t }) {
  return <>
    <section className="shell hero" aria-labelledby="home-title">
      <div className="hero-identity">
        <p className="eyebrow hero-index">Índice Vivo <span>／</span> {t.location}</p>
        <h1 id="home-title" tabIndex={-1}>Santiago<br />Lehnert<span>.</span></h1>
        <p className="hero-role" lang="en">Full Stack Developer</p>
        <p className="hero-value">{t.intro}</p>
        <div className="hero-actions">
          <a className="button" href="#projects">{t.explore} <Icon name="down" /></a>
          <CvLink t={t} className="button outline" />
        </div>
      </div>
      <div className="hero-aside">
        <p className="hero-line">{t.tagline[0]}<br /><span>{t.tagline[1]}</span></p>
        <ProjectPicker lang={lang} t={t} />
      </div>
    </section>
    <section id="about" className="section shell profile" aria-labelledby="profile-title">
      <div className="profile-copy">
        <p className="eyebrow">{t.about}</p><h2 id="profile-title">{t.profileTitle}</h2>
        <p>{t.profile}</p>
        <p className="education"><b className="eyebrow">{t.education}</b>{t.studies}<br />{t.institute}</p>
      </div>
      <figure className="portrait">
        <Screenshot path="portrait.webp" alt="Santiago Lehnert" sizes="(max-width: 620px) 145px, 25vw" />
        <figcaption className="eyebrow">Santiago Lehnert / {t.location}</figcaption>
      </figure>
    </section>
    <FeaturedProjects lang={lang} t={t} />
    <ProjectArchive items={archive} lang={lang} t={t} />
    <section className="section shell capabilities" id="skills" aria-labelledby="capabilities-title">
      <header className="section-head">
        <p className="eyebrow">{t.skills}</p>
        <h2 id="capabilities-title">{t.capabilities}</h2><p>{t.capabilityIntro}</p>
      </header>
      <div className="capability-list">
        {capabilities.map(item => {
          const project = featured.find(candidate => candidate.id === item.project);
          return <article key={item.tech} className="capability">
            <h3>{localize(lang, item.title)}</h3><p>{localize(lang, item.text)}</p>
            <p className="stack">{item.tech}</p>
            <a id={'skill-' + item.tech.split(' ')[0]} className="case-link" href={casePath(lang, project)}>{project.name} <Icon name="diagonal" /></a>
          </article>;
        })}
      </div>
    </section>
  </>;
}

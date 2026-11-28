import { Icon } from './Icon.jsx';
import { useEffect, useRef, useState } from 'react';
import { archivePath, cv, email, homePath, profiles, routePath } from '../content/site.js';
import { useHydrated } from './useHydrated.js';

export function CvLink({ t, className }) {
  return <a href={cv} className={className} target="_blank" rel="noreferrer">
    {t.cv} <Icon name="diagonal" /><span className="sr-only"> ({t.cvNote}, {t.openInNew})</span>
  </a>;
}

function Navigation({ route, t, mobile = false, onClick }) {
  const home = homePath(route.lang);
  return (
    <nav id={mobile ? 'mobile-navigation' : 'site-navigation'}
      className={mobile ? 'mobile-nav' : 'desktop-nav'} aria-label={t.nav} onClick={onClick}>
      <a href={home + '#about'}>{t.about}</a>
      <a href={home + '#projects'}>{t.work}</a>
      <a id={mobile ? 'nav-archive-mobile' : 'nav-archive'} href={archivePath(route.lang)}
        aria-current={route.kind === 'archive' ? 'page' : undefined}>{t.archive}</a>
      <a href={home + '#contact'}>{t.contact}</a>
    </nav>
  );
}

export function Header({ route, t }) {
  const menu = useRef(null);
  const trigger = useRef(null);
  const other = route.lang === 'es' ? 'en' : 'es';
  const home = homePath(route.lang);
  const languageLabel = t[other === 'en' ? 'english' : 'spanish'];

  function closeOnEscape(event) {
    if (menu.current.open && event.key === 'Escape') {
      menu.current.open = false;
      trigger.current.focus();
    }
  }
  function changeLanguage(event) {
    try { localStorage.setItem('portfolio.language', other); } catch { /* URL remains authoritative. */ }
    if (route.kind === 'home' && location.hash) event.currentTarget.href = routePath(route, other) + location.hash;
  }

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <div className="shell masthead">
        <a className="signature" href={home} aria-label={t.home + ' · Santiago Lehnert'}>
          <span aria-hidden="true">[</span><span className="signature-name">santiago<br />lehnert</span><span aria-hidden="true">]</span>
        </a>
        <Navigation route={route} t={t} />
        <a id="nav-language" className="language" href={routePath(route, other)} hrefLang={other} lang={other}
          aria-label={languageLabel} onClick={changeLanguage}>{other.toUpperCase()}</a>
        <details className="menu-disclosure" ref={menu} suppressHydrationWarning>
          <summary className="menu-toggle" ref={trigger} aria-controls="mobile-navigation">
            <span className="menu-closed">{t.menu} <Icon name="plus" /></span>
            <span className="menu-open">{t.close} <Icon name="minus" /></span>
          </summary>
          <Navigation route={route} t={t} mobile onClick={event => {
            if (event.target.closest('a')) menu.current.open = false;
          }} />
        </details>
      </div>
    </header>
  );
}

export function Contact({ t }) {
  const ready = useHydrated();
  const [status, setStatus] = useState('');
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus(t.copied);
    } catch { setStatus(t.copyFailed); }
  }
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <p className="eyebrow">{t.contact}</p>
        <h2 id="contact-title">{t.contactTitle}</h2>
        <div className="contact-grid">
          <p>{t.contactIntro}</p>
          <div>
            <a className="email" href={'mailto:' + email}>{email}</a>
            <button type="button" className="text-button copy-button" disabled={!ready} onClick={copyAddress}>{t.copy}</button>
            <p className="copy-status" role="status">{status}</p>
          </div>
        </div>
        <div className="link-row">
          {Object.entries(profiles).map(([name, href]) => <a key={name} href={href} target="_blank" rel="noreferrer">
            {name} <Icon name="diagonal" /><span className="sr-only"> ({t.openInNew})</span>
          </a>)}
          <CvLink t={t} />
        </div>
      </div>
    </section>
  );
}

export function Footer({ t }) {
  return <footer className="shell footer"><span><b>[sl]</b> Santiago Lehnert</span><a href="#top">{t.footer} <Icon name="up" /></a></footer>;
}

// Native pages preserve history and scroll. Store focus per history entry for reloads without bfcache.
export function useNavigationFocus() {
  useEffect(() => {
    const savedFocus = history.state?.portfolioFocus;
    const remember = event => {
      const link = event.target.closest('a[id]');
      if (!link || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || link.target) return;
      const url = new URL(link.href);
      if (url.origin === location.origin && url.pathname !== location.pathname) {
        history.replaceState({ ...history.state, portfolioFocus: link.id }, '');
      }
    };
    const entry = performance.getEntriesByType('navigation')[0];
    let frame;
    if (entry?.type === 'back_forward' && savedFocus) {
      frame = requestAnimationFrame(() => document.getElementById(savedFocus)?.focus({ preventScroll: true }));
    } else if (entry?.type === 'navigate' && document.referrer && !location.hash) {
      const referrer = new URL(document.referrer);
      if (referrer.origin === location.origin && referrer.pathname !== location.pathname) {
        frame = requestAnimationFrame(() => document.querySelector('main h1')?.focus({ preventScroll: true }));
      }
    }
    document.addEventListener('click', remember);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener('click', remember);
    };
  }, []);
}

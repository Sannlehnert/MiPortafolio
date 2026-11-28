import { Icon } from './Icon.jsx';
import { useEffect, useId, useRef } from 'react';
import { getMedia } from '../content/media.js';

export function Screenshot({ path, alt, sizes, priority = false, mobile, className }) {
  const image = getMedia(path);
  return (
    <picture className={className}>
      {mobile && <source media="(max-width: 560px)" srcSet={getMedia(mobile).srcSet} sizes="100vw" />}
      <img {...image} sizes={sizes} alt={alt} loading={priority ? 'eager' : 'lazy'}
        fetchpriority={priority ? 'high' : undefined} decoding="async" />
    </picture>
  );
}

export function ScreenshotDialog({ media, onClose, t }) {
  const titleId = useId();
  const dialog = useRef(null);
  const close = useRef(null);
  const scroll = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    const opener = media.opener;
    element.showModal();
    close.current.focus();
    return () => {
      if (element.open) element.close();
      opener?.focus({ preventScroll: true });
    };
  }, [media]);

  function containTab(event) {
    if (event.key !== 'Tab' || event.ctrlKey || event.altKey || event.metaKey) return;
    const [from, to] = event.shiftKey ? [close.current, scroll.current] : [scroll.current, close.current];
    if (document.activeElement === from) {
      event.preventDefault();
      to.focus();
    }
  }

  return (
    <dialog className="viewer" ref={dialog} aria-labelledby={titleId}
      onKeyDown={containTab} onCancel={event => { event.preventDefault(); onClose(); }}>
      <header>
        <h2 id={titleId}>{media.title}</h2>
        <button type="button" className="text-button" ref={close} onClick={onClose}>{t.close} <Icon name="close" /></button>
      </header>
      <div className="viewer-scroll" ref={scroll} tabIndex={0} role="region" aria-label={t.scrollImage}>
        <Screenshot path={media.path} alt={media.alt} sizes="(max-width: 600px) 700px, 100vw" priority />
      </div>
    </dialog>
  );
}

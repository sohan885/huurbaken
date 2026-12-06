import { useCallback, useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import { getLenis } from '../lib/motion';

type PanelKey = 'privacy' | 'legal';
const HASH: Record<PanelKey, string> = { privacy: '#privacy', legal: '#juridisch' };

function panelFromHash(hash: string): PanelKey | null {
  if (hash === HASH.privacy) return 'privacy';
  if (hash === HASH.legal) return 'legal';
  return null;
}

/**
 * Bilingual demo Privacy and Legal panels. Opened from #privacy / #juridisch
 * links (deep-linkable and refresh-safe) or the consent link in the form.
 */
export default function Panels() {
  const { t } = useI18n();
  const [panel, setPanel] = useState<PanelKey | null>(() => panelFromHash(window.location.hash));
  const ref = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((p: PanelKey) => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setPanel(p);
  }, []);

  useEffect(() => {
    const onHash = () => {
      const p = panelFromHash(window.location.hash);
      if (p) open(p);
    };
    const onEvent = (e: Event) => open((e as CustomEvent<PanelKey>).detail);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('huurbaken:panel', onEvent);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('huurbaken:panel', onEvent);
    };
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (panel && !d.open) {
      d.showModal();
      getLenis()?.stop();
    }
  }, [panel]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => {
      setPanel(null);
      getLenis()?.start();
      if (panelFromHash(window.location.hash)) {
        window.history.replaceState(window.history.state, '', window.location.pathname);
      }
      returnFocus.current?.focus?.({ preventScroll: true });
    };
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, []);

  const content = panel ? t.panels[panel] : null;

  return (
    <dialog ref={ref} className="panel" aria-labelledby="panel-title" id={panel === 'legal' ? 'juridisch-panel' : 'privacy-panel'}>
      {content && (
        <div className="panel__inner">
          <p className="panel__badge">{t.panels.badge}</p>
          <h2 id="panel-title" className="display panel__title">{content.title}</h2>
          {content.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="panel__switch">
            {panel === 'privacy' ? (
              <button type="button" className="btn-text" onClick={() => setPanel('legal')}>{t.footer.legal}</button>
            ) : (
              <button type="button" className="btn-text" onClick={() => setPanel('privacy')}>{t.footer.privacy}</button>
            )}
          </div>
          <form method="dialog">
            <button type="submit" className="btn btn--forest panel__close">{t.common.close}</button>
          </form>
        </div>
      )}
    </dialog>
  );
}

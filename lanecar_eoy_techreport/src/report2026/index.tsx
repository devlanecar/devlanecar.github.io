import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, Grid3x3, Maximize2, Moon, Play, Sun, X } from 'lucide-react';
import '@fontsource/instrument-serif/400.css';
import '@fontsource-variable/montserrat';
import './report.css';
import { Stage } from './components/kit';
import { exportDeck } from './export';
import type { ExportFormat, ExportProgress } from './export';
import { SLIDES } from './slides';
import type { ThemeName } from './theme';

const W = 1920;
const H = 1080;
const MAX_VIEWER_WIDTH = 2400;
const THEME_KEY = 'lanecar-r26-color-mode';
const FULL_DECK = SLIDES.map((_, i) => i);

function initialTheme(): ThemeName {
  try {
    const s = localStorage.getItem(THEME_KEY);
    if (s === 'dark' || s === 'light') return s;
  } catch { /* storage unavailable */ }
  return 'light';
}
const hashIndex = () => {
  const n = parseInt(window.location.hash.replace('#', ''), 10);
  return Number.isFinite(n) ? Math.min(SLIDES.length, Math.max(1, n)) - 1 : 0;
};

const SlideThumbnail = memo(function SlideThumbnail({ index, theme }: { index: number; theme: ThemeName }) {
  const Preview = SLIDES[index].Component;
  return (
    <div className="r26-ov-thumbnail" aria-hidden="true" inert>
      <Stage theme={theme} exporting index={index} total={SLIDES.length}><Preview /></Stage>
    </div>
  );
});

export default function Report2026() {
  const [index, setIndex] = useState(hashIndex);
  const [theme, setTheme] = useState<ThemeName>(initialTheme);
  const [overview, setOverview] = useState(false);
  const [checked, setChecked] = useState<Set<number>>(() => new Set());
  const [presentation, setPresentation] = useState<number[] | null>(null);
  const [menu, setMenu] = useState(false);
  const [job, setJob] = useState<{ format: ExportFormat; theme: ThemeName; p: ExportProgress } | null>(null);
  const [exportTheme, setExportTheme] = useState<ThemeName | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState({ width: W, scale: 0.6 });

  /* Expand the live canvas across wide screens without stretching type or charts. */
  useLayoutEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const fit = () => {
      if (!el.clientWidth || !el.clientHeight) return;
      const scale = Math.min(el.clientWidth / W, el.clientHeight / H);
      const width = Math.min(MAX_VIEWER_WIDTH, Math.round(el.clientWidth / scale));
      setViewport({ width, scale });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ---- navigation */
  const order = presentation ?? FULL_DECK;
  const position = order.indexOf(index);
  const go = useCallback((i: number) => setIndex(order[Math.min(order.length - 1, Math.max(0, i))]), [order]);

  function toggleSlide(i: number) {
    setChecked((previous) => {
      const next = new Set(previous);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  function presentChecked() {
    const selected = FULL_DECK.filter((i) => checked.has(i));
    if (!selected.length) return;
    setPresentation(selected);
    setIndex(selected[0]);
    setOverview(false);
    setMenu(false);
  }

  useEffect(() => {
    window.history.replaceState(null, '', `#${index + 1}`);
    document.title = `${SLIDES[index].title} · IT Year-End Report 2026`;
  }, [index]);
  useEffect(() => {
    const onHash = () => {
      const target = hashIndex();
      if (order.includes(target)) setIndex(target);
      else window.history.replaceState(null, '', `#${index + 1}`);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [index, order]);
  useEffect(() => {
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* ignore */ }
  }, [theme]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || job || document.querySelector('.r26-dialog[open]')) return;
      if (e.key === 'Escape') {
        if (!overview && !menu) setPresentation(null);
        setOverview(false);
        setMenu(false);
      }
      else if (e.key === 'g' || e.key === 'G') setOverview((o) => !o);
      else if (e.key === 't' || e.key === 'T') setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
      else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
      else if (!overview && !(e.key === ' ' && e.target instanceof Element && e.target.closest('button, a, input'))) {
        if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); go(position + 1); }
        else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(position - 1); }
        else if (e.key === 'Home') { e.preventDefault(); go(0); }
        else if (e.key === 'End') { e.preventDefault(); go(order.length - 1); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, job, menu, order.length, overview, position, toggleFullscreen]);

  const touch = useRef<number | null>(null);

  /* ---- export: mount every slide in "export mode" (no motion, final values), wait, capture */
  const runExport = async (format: ExportFormat, t: ThemeName) => {
    setMenu(false);
    setError(null);
    setJob({ format, theme: t, p: { done: 0, total: SLIDES.length, phase: 'Preparing every slide' } });
    flushSync(() => setExportTheme(t));
    try {
      await exportDeck({
        root: exportRef.current!,
        theme: t,
        format,
        titles: SLIDES.map((s) => s.title),
        onProgress: (p) => setJob({ format, theme: t, p }),
      });
    } catch (e) {
      console.error(e);
      setError('The export could not be completed in this browser. Try Chrome or Edge, or reload and retry.');
    } finally {
      setExportTheme(null);
      setJob(null);
    }
  };

  const Current = SLIDES[index].Component;
  const pct = job ? Math.round((job.p.done / job.p.total) * 100) : 0;
  return (
    <div className="r26-viewer" data-theme={theme}
      onTouchStart={(e) => { touch.current = overview || job || (e.target as Element).closest('dialog') ? null : e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(position + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}>
      <div className="r26-canvas" ref={canvasRef} onClick={() => setMenu(false)}>
        <div className="r26-rotate">Rotate your device for the best view</div>
        <div className="r26-scale" inert={overview} style={{ width: viewport.width, height: H, transform: `translate(-50%, -50%) scale(${viewport.scale})` }}>
          <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }} style={{ width: viewport.width, height: H }}>
            <Stage theme={theme} index={index} total={SLIDES.length} width={viewport.width}>
              <Current />
            </Stage>
          </motion.div>
        </div>

        {overview ? (
          <div className="r26-overview" onClick={(e) => e.stopPropagation()}>
            <div className="r26-ov-toolbar">
              <h2>All slides <span>· {SLIDES.length}</span></h2>
              <div className="r26-ov-actions">
                <span role="status">{checked.size} selected</span>
                <button type="button" className="r26-btn" onClick={() => setChecked(new Set())} disabled={!checked.size}>Clear</button>
                {presentation && <button type="button" className="r26-btn" onClick={() => { setPresentation(null); setOverview(false); }}>End presentation</button>}
                <button type="button" className="r26-btn primary" onClick={presentChecked} disabled={!checked.size}><Play size={18} aria-hidden="true" />Present</button>
                <button type="button" className="r26-btn icon" onClick={() => setOverview(false)} aria-label="Close overview"><X size={18} /></button>
              </div>
            </div>
            <div className="r26-ov-grid">
              {SLIDES.map((s, i) => (
                <div key={s.id} className={`r26-ov-card${i === index ? ' on' : ''}${checked.has(i) ? ' selected' : ''}`}>
                  <SlideThumbnail index={i} theme={theme} />
                  <button type="button" className="r26-ov-open" aria-label={`Open slide ${i + 1}: ${s.title}`}
                    disabled={!order.includes(i)} onClick={() => { setIndex(i); setOverview(false); }} />
                  <span className="r26-ov-page" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <label className="r26-ov-check">
                    <input type="checkbox" checked={checked.has(i)} aria-label={`Select slide ${i + 1}: ${s.title}`} onChange={() => toggleSlide(i)} />
                  </label>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {job ? (
          <div className="r26-overlay">
            <div className="r26-prog" role="status" aria-live="polite">
              <div style={{ fontFamily: 'var(--caption)', fontWeight: 700, fontSize: 27 }}>
                Building your {job.format === 'pdf' ? 'PDF' : 'PowerPoint'} · {job.theme === 'dark' ? 'Dark' : 'Light'}
              </div>
              <div className="bar"><span style={{ width: `${pct}%` }} /></div>
              <div className="r26-prog-caption">{`${job.p.phase} — ${pct}%`}</div>
              <div style={{ fontSize: 13, opacity: 0.6, marginTop: 14, lineHeight: 1.45 }}>
                Every slide is rendered in its finished state, with animations complete and all images loaded, so the file matches the screen exactly.
              </div>
            </div>
          </div>
        ) : null}
        {error ? (
          <div className="r26-overlay" onClick={() => setError(null)}>
            <div className="r26-prog"><div style={{ fontSize: 18 }}>{error}</div></div>
          </div>
        ) : null}
      </div>

      {menu ? (
        <div className="r26-menu" onClick={(e) => e.stopPropagation()}>
          <h6>PDF · exact copy of the screen</h6>
          <button onClick={() => runExport('pdf', 'dark')}><span className="r26-swatch" style={{ background: '#050a22' }} /><span>Dark mode<small>{SLIDES.length} pages · 1920×1080 · searchable text</small></span></button>
          <button onClick={() => runExport('pdf', 'light')}><span className="r26-swatch" style={{ background: '#f3f5fc' }} /><span>Light mode<small>{SLIDES.length} pages · 1920×1080 · searchable text</small></span></button>
          <h6>PowerPoint · slide images</h6>
          <button onClick={() => runExport('pptx', 'dark')}><span className="r26-swatch" style={{ background: '#050a22' }} /><span>Dark mode<small>.pptx · notes carry slide titles</small></span></button>
          <button onClick={() => runExport('pptx', 'light')}><span className="r26-swatch" style={{ background: '#f3f5fc' }} /><span>Light mode<small>.pptx · notes carry slide titles</small></span></button>
        </div>
      ) : null}

      <div className="r26-bar">
        <div className="row r26-pagination">
          <button className="r26-btn icon" onClick={() => go(position - 1)} disabled={position === 0} aria-label="Previous slide"><ChevronLeft size={20} /></button>
          <button className="r26-btn icon" onClick={() => go(position + 1)} disabled={position === order.length - 1} aria-label="Next slide"><ChevronRight size={20} /></button>
          <span className="r26-slide-count">
            {String(position + 1).padStart(2, '0')} / {order.length}
          </span>
        </div>
        <div className="r26-seg" style={{ flex: 1, justifyContent: 'center', overflow: 'hidden' }}>
          {order.map((i, step) => {
            const s = SLIDES[i];
            return <button key={s.id} type="button" title={s.title} aria-label={`Slide ${i + 1}: ${s.title}`} aria-current={i === index ? 'step' : undefined} onClick={() => go(step)}
              style={{ marginRight: s.section !== SLIDES[order[step + 1]]?.section ? 8 : 0 }} />;
          })}
        </div>
        <div className="row r26-actions">
          <button className="r26-btn icon" onClick={() => setOverview((o) => !o)} aria-label="Slide overview (G)" title="Overview (G)"><Grid3x3 size={18} /></button>
          <button className="r26-btn icon" onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} aria-label="Toggle light and dark mode (T)" title="Light / dark (T)">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="r26-btn icon" onClick={toggleFullscreen} aria-label="Fullscreen (F)" title="Fullscreen (F)"><Maximize2 size={18} /></button>
          <button className="r26-btn primary" onClick={(e) => { e.stopPropagation(); setMenu((m) => !m); }} aria-label="Download" aria-haspopup="menu" aria-expanded={menu}>
            <Download size={18} /> <span>Download</span>
          </button>
        </div>
      </div>

      {/* Off-screen export host: every slide at 1920×1080, static, in the chosen theme */}
      {exportTheme ? (
        <div style={{ position: 'fixed', left: -30000, top: 0, width: W, pointerEvents: 'none' }} aria-hidden ref={exportRef}>
          {SLIDES.map((s, i) => {
            const C = s.Component;
            return (
              <div key={s.id} style={{ width: W, height: H }}>
                <Stage theme={exportTheme} exporting index={i} total={SLIDES.length}><C /></Stage>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

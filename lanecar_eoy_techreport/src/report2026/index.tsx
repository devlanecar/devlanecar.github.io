import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, Grid3x3, Maximize2, Moon, Sun, Video, VideoOff } from 'lucide-react';
import '@fontsource/instrument-serif/400.css';
import '@fontsource-variable/manrope';
import './report.css';
import './editorial.css';
import { Stage } from './components/kit';
import { ReportVideo } from './components/report-video';
import { SlideOverview } from './components/slide-overview';
import { exportDeck } from './export';
import type { ExportFormat, ExportProgress } from './export';
import { pageOf } from './outline';
import { CHAT_BREAK_SLIDE_INDEX, SLIDES, VIDEO_SLIDE_INDEX, VIEWER_SLIDES } from './slides';
import type { ThemeName } from './theme';

const W = 1920;
const H = 1080;
const MAX_VIEWER_WIDTH = 2400;
const THEME_KEY = 'lanecar-r26-color-mode';
const REPORT_DECK = SLIDES.map((_, i) => i);
const CONTENTS_PAGE = pageOf('contents');
const SERVICES_START = pageOf('div-services') - 1;
const VIEWER_DECK_WITHOUT_VIDEO = [
  ...REPORT_DECK.slice(0, SERVICES_START), CHAT_BREAK_SLIDE_INDEX, ...REPORT_DECK.slice(SERVICES_START),
];
const VIEWER_DECK = [
  ...VIEWER_DECK_WITHOUT_VIDEO.slice(0, CONTENTS_PAGE), VIDEO_SLIDE_INDEX, ...VIEWER_DECK_WITHOUT_VIDEO.slice(CONTENTS_PAGE),
];

function initialTheme(): ThemeName {
  try {
    const s = localStorage.getItem(THEME_KEY);
    if (s === 'dark' || s === 'light') return s;
  } catch { /* storage unavailable */ }
  return 'light';
}
const hashIndex = () => {
  const hash = window.location.hash.slice(1);
  const viewerIndex = VIEWER_SLIDES.findIndex(({ id }, i) => i >= SLIDES.length && id === hash);
  if (viewerIndex !== -1) return viewerIndex;
  const n = parseInt(hash, 10);
  return Number.isFinite(n) ? Math.min(SLIDES.length, Math.max(1, n)) - 1 : 0;
};
const slideHash = (index: number) => `#${index < SLIDES.length ? index + 1 : VIEWER_SLIDES[index].id}`;

export default function Report2026() {
  const [index, setIndex] = useState(hashIndex);
  const [theme, setTheme] = useState<ThemeName>(initialTheme);
  const [overview, setOverview] = useState(false);
  const [checked, setChecked] = useState<Set<number>>(() => new Set());
  const [draftOrder, setDraftOrder] = useState(VIEWER_DECK);
  const [presentation, setPresentation] = useState<number[] | null>(null);
  const [includeVideo, setIncludeVideo] = useState(true);
  const [menu, setMenu] = useState(false);
  const [job, setJob] = useState<{ format: ExportFormat; theme: ThemeName; p: ExportProgress } | null>(null);
  const [exportTheme, setExportTheme] = useState<ThemeName | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState({ width: W, coverWidth: W, scale: 0.6 });

  /* Expand the live canvas across wide screens without stretching type or charts. */
  useLayoutEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const fit = () => {
      if (!el.clientWidth || !el.clientHeight) return;
      const scale = Math.min(el.clientWidth / W, el.clientHeight / H);
      const coverWidth = Math.round(el.clientWidth / scale);
      setViewport({ width: Math.min(MAX_VIEWER_WIDTH, coverWidth), coverWidth, scale });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ---- navigation */
  const order = useMemo(() => {
    if (!presentation) return includeVideo ? VIEWER_DECK : VIEWER_DECK_WITHOUT_VIDEO;
    return includeVideo ? presentation : presentation.filter((slide) => slide !== VIDEO_SLIDE_INDEX);
  }, [includeVideo, presentation]);
  const overviewOrder = includeVideo ? draftOrder : draftOrder.filter((slide) => slide !== VIDEO_SLIDE_INDEX);
  const overviewChecked = includeVideo ? checked : new Set([...checked].filter((slide) => slide !== VIDEO_SLIDE_INDEX));
  const position = order.indexOf(index);
  const openSlide = useCallback((slide: number) => {
    // Show the player and call play() while the navigation gesture is still active.
    if (slide === VIDEO_SLIDE_INDEX) flushSync(() => setIndex(slide));
    else setIndex(slide);
  }, []);
  const go = useCallback((i: number) => openSlide(order[Math.min(order.length - 1, Math.max(0, i))]), [openSlide, order]);

  function toggleVideo() {
    if (includeVideo && index === VIDEO_SLIDE_INDEX) {
      if (presentation?.length === 1) setPresentation(null);
      setIndex(order[position + 1] ?? order[position - 1] ?? CONTENTS_PAGE);
    }
    if (!includeVideo && presentation && !presentation.includes(VIDEO_SLIDE_INDEX)) {
      const afterContents = presentation.indexOf(CONTENTS_PAGE - 1) + 1;
      setPresentation([...presentation.slice(0, afterContents), VIDEO_SLIDE_INDEX, ...presentation.slice(afterContents)]);
    }
    setIncludeVideo(!includeVideo);
  }

  function toggleSlide(i: number) {
    setChecked((previous) => {
      const next = new Set(previous);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  function moveSlide(from: number, to: number) {
    setDraftOrder((previous) => {
      const next = [...previous];
      const destination = next.indexOf(to);
      next.splice(next.indexOf(from), 1);
      next.splice(destination, 0, from);
      return next;
    });
  }

  function startPresentation() {
    const sequence = overviewChecked.size ? draftOrder.filter((i) => checked.has(i)) : draftOrder;
    const first = sequence.find((slide) => includeVideo || slide !== VIDEO_SLIDE_INDEX);
    if (first === undefined) return;
    setPresentation(sequence);
    setOverview(false);
    setMenu(false);
    openSlide(first);
  }

  useEffect(() => {
    window.history.replaceState(null, '', slideHash(index));
    document.title = `${VIEWER_SLIDES[index].title} · IT Year-End Report 2026`;
  }, [index]);
  useEffect(() => {
    const onHash = () => {
      const target = hashIndex();
      if (order.includes(target)) setIndex(target);
      else window.history.replaceState(null, '', slideHash(index));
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
      if (e.target instanceof Element && e.target.closest('.r26-report-video')) return;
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

  const { Component: Current, id } = VIEWER_SLIDES[index];
  const cover = id === 'cover';
  const isVideo = index === VIDEO_SLIDE_INDEX;
  const viewerWidth = cover ? viewport.coverWidth : viewport.width;
  const pct = job ? Math.round((job.p.done / job.p.total) * 100) : 0;
  return (
    <div className="r26-viewer" data-theme={theme}
      onTouchStart={(e) => { touch.current = overview || job || (e.target as Element).closest('dialog, .r26-report-video') ? null : e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(position + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}>
      <div className="r26-canvas" data-cover={cover || undefined} ref={canvasRef} onClick={() => setMenu(false)}>
        <div className="r26-rotate">Rotate your device for the best view</div>
        {Current && (
          <div className="r26-scale" inert={overview} style={{ width: viewerWidth, height: H, transform: `translate(-50%, -50%) scale(${viewport.scale})` }}>
            <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }} style={{ width: viewerWidth, height: H }}>
              <Stage theme={theme} index={index} total={SLIDES.length} width={viewerWidth}>
                <Current />
              </Stage>
            </motion.div>
          </div>
        )}
        <ReportVideo visible={isVideo} active={isVideo && !overview && !job && !error} />

        {overview && <SlideOverview index={index} theme={theme} order={overviewOrder} defaultOrder={includeVideo ? VIEWER_DECK : VIEWER_DECK_WITHOUT_VIDEO}
          checked={overviewChecked} presentation={presentation ? order : null}
          onMove={moveSlide} onReset={() => setDraftOrder(VIEWER_DECK)} onSelect={toggleSlide} onClear={() => setChecked(new Set())}
          onOpen={(slide) => { setOverview(false); openSlide(slide); }} onPresent={startPresentation}
          onEnd={() => { setPresentation(null); setOverview(false); }} onClose={() => setOverview(false)} />}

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
            const s = VIEWER_SLIDES[i];
            return <button key={s.id} type="button" title={s.title} aria-label={`Slide ${step + 1}: ${s.title}`} aria-current={i === index ? 'step' : undefined} onClick={() => go(step)}
              style={{ marginRight: s.section !== VIEWER_SLIDES[order[step + 1]]?.section ? 8 : 0 }} />;
          })}
        </div>
        <div className="row r26-actions">
          <button className="r26-btn icon" onClick={() => setOverview((o) => !o)} aria-label="Slide overview (G)" title="Overview (G)"><Grid3x3 size={18} /></button>
          <button className="r26-btn icon" onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} aria-label="Toggle light and dark mode (T)" title="Light / dark (T)">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="r26-btn icon" onClick={toggleFullscreen} aria-label="Fullscreen (F)" title="Fullscreen (F)"><Maximize2 size={18} /></button>
          <button className="r26-btn icon r26-video-toggle" onClick={toggleVideo} aria-label="Include video in presentation"
            aria-pressed={includeVideo} title={includeVideo ? 'Skip the video slide' : 'Include the video slide'}>
            {includeVideo ? <Video size={18} /> : <VideoOff size={18} />}
          </button>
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

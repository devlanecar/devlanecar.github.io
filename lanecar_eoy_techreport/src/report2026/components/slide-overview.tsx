import { memo, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { GripVertical, Play, X } from 'lucide-react';
import { Stage } from './kit';
import { REPORT_VIDEO_POSTER } from './report-video';
import { SLIDES, VIDEO_SLIDE_INDEX, VIEWER_SLIDES } from '../slides';
import type { ThemeName } from '../theme';

const SlideThumbnail = memo(function SlideThumbnail({ index, theme }: { index: number; theme: ThemeName }) {
  const Preview = SLIDES[index]?.Component;
  return (
    <div className="r26-ov-thumbnail" aria-hidden="true" inert>
      {Preview ? (
        <Stage theme={theme} exporting index={index} total={SLIDES.length}><Preview /></Stage>
      ) : (
        <img className="r26-ov-video" src={REPORT_VIDEO_POSTER} alt="" />
      )}
    </div>
  );
});

interface OverviewProps {
  index: number;
  theme: ThemeName;
  order: number[];
  defaultOrder: number[];
  checked: Set<number>;
  presentation: number[] | null;
  onMove: (from: number, to: number) => void;
  onReset: () => void;
  onSelect: (index: number) => void;
  onClear: () => void;
  onOpen: (index: number) => void;
  onPresent: () => void;
  onEnd: () => void;
  onClose: () => void;
}

export function SlideOverview({ index, theme, order, defaultOrder, checked, presentation, onMove, onReset, onSelect, onClear, onOpen, onPresent, onEnd, onClose }: OverviewProps) {
  const grid = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const frame = useRef(0);
  const [dragging, setDragging] = useState<number | null>(null);
  const [target, setTarget] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function slideAt(x: number, y: number) {
    const card = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-overview-slide]');
    return card ? Number(card.dataset.overviewSlide) : null;
  }

  function trackPointer() {
    const position = pointer.current;
    const scroller = grid.current;
    if (!position || !scroller) return;
    const bounds = scroller.getBoundingClientRect();
    const edge = 56;
    if (position.x >= bounds.left && position.x <= bounds.right && position.y >= bounds.top && position.y <= bounds.bottom) {
      if (position.y < bounds.top + edge) scroller.scrollTop -= Math.ceil((bounds.top + edge - position.y) / 4);
      if (position.y > bounds.bottom - edge) scroller.scrollTop += Math.ceil((position.y - bounds.bottom + edge) / 4);
    }
    setTarget(slideAt(position.x, position.y));
    frame.current = requestAnimationFrame(trackPointer);
  }

  function beginDrag(event: PointerEvent<HTMLButtonElement>, slide: number) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointer.current = { x: event.clientX, y: event.clientY };
    setDragging(slide);
    frame.current = requestAnimationFrame(trackPointer);
  }

  function stopDrag() {
    pointer.current = null;
    cancelAnimationFrame(frame.current);
    setDragging(null);
    setTarget(null);
  }

  function moveSlide(from: number, to: number) {
    if (from === to) return;
    onMove(from, to);
    setAnnouncement(`${VIEWER_SLIDES[from].title} moved to position ${order.indexOf(to) + 1}.`);
  }

  function moveWithKeys(event: KeyboardEvent<HTMLButtonElement>, slide: number, position: number) {
    let destination: number;
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowLeft': destination = Math.max(0, position - 1); break;
      case 'ArrowDown':
      case 'ArrowRight': destination = Math.min(order.length - 1, position + 1); break;
      case 'Home': destination = 0; break;
      case 'End': destination = order.length - 1; break;
      default: return;
    }
    event.preventDefault();
    if (destination === position) return;
    const handle = event.currentTarget;
    moveSlide(slide, order[destination]);
    requestAnimationFrame(() => {
      handle.focus({ preventScroll: true });
      handle.scrollIntoView({ block: 'nearest' });
    });
  }

  return (
    <div className="r26-overview" onClick={(event) => event.stopPropagation()}>
      <div className="r26-ov-toolbar">
        <h2>All slides <span>· {order.length}</span></h2>
        <div className="r26-ov-actions">
          <span id="r26-reorder-help">Drag to reorder<span className="sr-only">. Use the arrow keys when a drag handle is focused.</span></span>
          <span role="status">{checked.size} selected</span>
          <span role="status" className="sr-only">{announcement}</span>
          {order.some((slide, position) => slide !== defaultOrder[position]) && <button type="button" className="r26-btn" onClick={onReset}>Reset order</button>}
          <button type="button" className="r26-btn" onClick={onClear} disabled={!checked.size}>Clear</button>
          {presentation && <button type="button" className="r26-btn" onClick={onEnd}>End presentation</button>}
          <button type="button" className="r26-btn primary" onClick={onPresent}><Play size={18} aria-hidden="true" />{checked.size ? 'Present selected' : 'Present all'}</button>
          <button type="button" className="r26-btn icon" onClick={onClose} aria-label="Close overview"><X size={18} /></button>
        </div>
      </div>
      <div className="r26-ov-grid" ref={grid}>
        {order.map((slide, position) => {
          const { id, title } = VIEWER_SLIDES[slide];
          const label = slide === VIDEO_SLIDE_INDEX ? title : `slide ${slide + 1}: ${title}`;
          const state = slide === dragging ? ' dragging' : slide === target ? ' drop-target' : '';
          return (
            <div key={id} data-overview-slide={slide} className={`r26-ov-card${slide === index ? ' on' : ''}${checked.has(slide) ? ' selected' : ''}${state}`}>
              <SlideThumbnail index={slide} theme={theme} />
              <button type="button" className="r26-ov-open" aria-label={`Open ${label}`}
                disabled={presentation !== null && !presentation.includes(slide)} onClick={() => onOpen(slide)} />
              <span className="r26-ov-page" aria-hidden="true">{slide === VIDEO_SLIDE_INDEX ? 'Video' : String(slide + 1).padStart(2, '0')}</span>
              <label className="r26-ov-check">
                <input type="checkbox" checked={checked.has(slide)} aria-label={`Select ${label}`} onChange={() => onSelect(slide)} />
              </label>
              <button type="button" className="r26-ov-grip" aria-label={`Move ${label}`} aria-describedby="r26-reorder-help"
                onKeyDown={(event) => moveWithKeys(event, slide, position)}
                onPointerDown={(event) => beginDrag(event, slide)}
                onPointerMove={(event) => { if (pointer.current && event.isPrimary) pointer.current = { x: event.clientX, y: event.clientY }; }}
                onPointerUp={(event) => {
                  if (!pointer.current || !event.isPrimary) return;
                  const destination = slideAt(event.clientX, event.clientY);
                  if (destination !== null) moveSlide(slide, destination);
                  stopDrag();
                }}
                onLostPointerCapture={stopDrag}>
                <GripVertical size={20} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* eslint-disable react-refresh/only-export-components -- context + hooks live beside the provider by design */
/* eslint-disable @typescript-eslint/no-explicit-any -- Recharts custom shape/tooltip props are untyped */
import { createContext, useContext, useEffect, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { fmt, useEntered, useReport } from '../theme';
import type { ThemeName } from '../theme';
import { ReportProvider } from '../theme';

/* ------------------------------------------------------------------ brand */
export const BRAND = {
  lanecar: { src: '/brand/lanecar-logo.png', alt: 'La Necar Logistics LLC' },
  fccs: { src: '/brand/fccs-logo.png', alt: 'Four Corners Community Services' },
  chepperd: { src: '/brand/chepperd-logo.png', alt: 'Chepperd360' },
  scimik: { src: '/brand/scimik-logo.png', alt: 'Scimik' },
} as const;
export type BrandKey = keyof typeof BRAND;

export function Logos({ items, height = 52 }: { items: BrandKey[]; height?: number }) {
  return (
    <div className="r26-logos">
      {items.map((k) => (
        <div className="r26-chip" data-brand={k} key={k} style={{ height }}>
          <img src={BRAND[k].src} alt={BRAND[k].alt} />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ stage */
interface SlideMeta {
  index: number;
  total: number;
}
const SlideMetaCtx = createContext<SlideMeta>({ index: 0, total: 1 });

/** Fixed 1920x1080 canvas with themed background. Everything is drawn inside this. */
export function Stage({
  theme,
  exporting = false,
  index,
  total,
  children,
  id,
  width,
}: {
  theme: ThemeName;
  exporting?: boolean;
  index: number;
  total: number;
  children: ReactNode;
  id?: string;
  width?: number;
}) {
  return (
    <ReportProvider theme={theme} exporting={exporting}>
      <SlideMetaCtx.Provider value={{ index, total }}>
        <div className="r26 r26-stage" data-theme={theme} data-slide={index + 1} id={id}
          style={{ width, '--stage-width-ratio': width ? width / 1920 : 1 } as CSSProperties}>
          {children}
        </div>
      </SlideMetaCtx.Provider>
    </ReportProvider>
  );
}

/** Standard content-slide frame: eyebrow, logos, title, lede, body, footer. */
export function Slide({
  section,
  sectionLabel,
  title,
  lede,
  logos,
  branded = false,
  composition,
  children,
}: {
  section: string;
  sectionLabel: string;
  title: ReactNode;
  lede?: ReactNode;
  logos?: BrandKey[];
  branded?: boolean;
  composition?: string;
  children: ReactNode;
}) {
  const { index, total } = useContext(SlideMetaCtx);
  return (
    <div className="r26-slide" data-composition={composition}>
      <div className={`r26-head${branded ? ' branded' : ''}`}>
        <div className="r26-eyebrow">
          <b>{section}</b>
          <span>{sectionLabel}</span>
        </div>
        {logos && logos.length > 0 ? <Logos items={logos} /> : null}
      </div>
      <div className="r26-titlerow">
        <h2 className="r26-title">{title}</h2>
        {lede ? <p className="r26-lede">{lede}</p> : null}
      </div>
      <div className="r26-body">{children}</div>
      <Foot index={index} total={total} />
    </div>
  );
}

export function Foot({ index, total }: { index: number; total: number }) {
  return (
    <div className="r26-foot">
      <span className="pg">
        {String(index + 1).padStart(2, '0')} <span>/ {String(total).padStart(2, '0')}</span>
      </span>
    </div>
  );
}

export const useSlideMeta = () => useContext(SlideMetaCtx);

export function ScreenshotSlide({ src, alt }: { src: string; alt: string }) {
  const { index, total } = useSlideMeta();
  const { exporting } = useReport();
  return (
    <div className="r26-slide r26-website-preview">
      <Reveal className="r26-website-frame" y={0}>
        <img src={src} alt={alt} decoding="async" fetchPriority={exporting ? 'auto' : 'high'} />
      </Reveal>
      <Foot index={index} total={total} />
    </div>
  );
}

/* ------------------------------------------------------------------ motion */
const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function Reveal({
  delay = 0,
  y = 22,
  x = 0,
  className,
  style,
  children,
}: {
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const { exporting } = useReport();
  if (exporting || prefersReduced()) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y, x }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.75, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({
  to,
  decimals = 0,
  duration = 1.7,
  delay = 0.15,
  prefix = '',
  suffix = '',
}: {
  to: number;
  decimals?: number;
  duration?: number;
  delay?: number;
  prefix?: string;
  suffix?: string;
}) {
  const { exporting } = useReport();
  const instant = exporting || prefersReduced();
  const [v, setV] = useState(instant ? to : 0);
  useEffect(() => {
    if (instant) {
      setV(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now() + delay * 1000;
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / (duration * 1000)));
      const e = 1 - Math.pow(1 - p, 4);
      setV(to * e);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, instant, duration, delay]);
  return (
    <span>
      {prefix}
      {fmt(instant ? to : v, decimals)}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ donut */
export interface Seg {
  value: number;
  color: string;
  label?: string;
  href?: string;
}

/** SVG donut/ring. `total` lets a single segment act as a percentage ring. */
export function Donut({
  segments,
  size = 280,
  thickness = 34,
  total,
  track,
  gap = 0,
  children,
  delay = 0.1,
}: {
  segments: Seg[];
  size?: number;
  thickness?: number;
  total?: number;
  track?: string;
  gap?: number;
  children?: ReactNode;
  delay?: number;
}) {
  const { exporting, P } = useReport();
  const entered = useEntered(60);
  const r = (size - thickness) / 2;
  const C = 2 * Math.PI * r;
  const sum = total ?? segments.reduce((s, x) => s + x.value, 0);
  let acc = 0;
  return (
    <div style={{ position: 'relative', width: size, height: size, flex: 'none' }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: 'block', transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track ?? P.track} strokeWidth={thickness} />
        {segments.map((s, i) => {
          const len = Math.max(0, (s.value / sum) * C - gap);
          const off = (acc / sum) * C;
          acc += s.value;
          const transition = exporting ? 'none' : `stroke-dasharray 1.2s cubic-bezier(.2,.8,.2,1) ${delay + i * 0.12}s`;
          if (s.href && len > 0) {
            const point = (distance: number) => `${size / 2 + r * Math.cos(distance / r)} ${size / 2 + r * Math.sin(distance / r)}`;
            const arc = <path d={`M ${point(off)} A ${r} ${r} 0 ${len > C / 2 ? 1 : 0} 1 ${point(off + Math.min(len, C - 0.01))}`}
              fill="none" stroke={s.color} strokeWidth={thickness} strokeDasharray={`${entered ? len : 0} ${C}`} style={{ transition }} />;
            return exporting ? <g key={i}>{arc}</g> : <a key={i} className="r26-donut-link" href={s.href} aria-label={s.label}>{arc}</a>;
          }
          return (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={thickness}
              strokeLinecap="butt"
              strokeDasharray={`${entered ? len : 0} ${C}`}
              strokeDashoffset={-off}
              style={{ transition }}
            />
          );
        })}
      </svg>
      {children ? (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center' }}>
          {children}
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ bars */
export interface BarItem {
  label: ReactNode;
  value: number;
  display?: ReactNode;
  color?: string;
  sub?: ReactNode;
}

export function HBarList({
  items,
  max,
  labelW = 260,
  valueW = 110,
  gap = 18,
  barH = 14,
  fontSize = 21,
  color,
  delay = 0.1,
}: {
  items: BarItem[];
  max?: number;
  labelW?: number;
  valueW?: number;
  gap?: number;
  barH?: number;
  fontSize?: number;
  color?: string;
  delay?: number;
}) {
  const { exporting, P } = useReport();
  const entered = useEntered(60);
  const m = max ?? Math.max(...items.map((i) => i.value), 1);
  return (
    <div className="col" style={{ gap }}>
      {items.map((it, i) => (
        <div className="hbar" key={i} style={{ gridTemplateColumns: `${labelW}px 1fr ${valueW}px` }}>
          <div style={{ fontSize, color: P.ink, lineHeight: 1.15, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {it.label}
            {it.sub ? <div style={{ fontSize: fontSize - 6, color: P.ink3, marginTop: 3 }}>{it.sub}</div> : null}
          </div>
          <div className="track" style={{ height: barH }}>
            <div
              className="fill"
              style={{
                width: entered ? `${Math.max(1.5, (it.value / m) * 100)}%` : '0%',
                background: it.color ?? color ?? P.blue,
                transition: exporting ? 'none' : `width 1.1s cubic-bezier(.2,.8,.2,1) ${delay + i * 0.06}s`,
              }}
            />
          </div>
          <div className="mono" style={{ textAlign: 'right', fontSize: fontSize - 1, color: P.ink }}>
            {it.display ?? fmt(it.value)}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ misc */
export function ChartTip({ active, payload, label, unit }: { active?: boolean; payload?: any[]; label?: any; unit?: (name: string) => string }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="r26-tip">
      <div className="t">{label ?? payload[0]?.payload?.name}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span className="dot" style={{ background: p.color || p.fill || p.stroke, width: 9, height: 9 }} />
          <span>{p.name}</span>
          <b style={{ marginLeft: 'auto', paddingLeft: 14 }}>{fmt(Number(p.value), Number.isInteger(p.value) ? 0 : 1)}</b>
          {unit ? <span style={{ opacity: 0.6 }}>{unit(p.name)}</span> : null}
        </div>
      ))}
    </div>
  );
}

export function Legend({ items }: { items: { color: string; label: ReactNode; value?: ReactNode }[] }) {
  return (
    <div className="col" style={{ gap: 14 }}>
      {items.map((it, i) => (
        <div key={i} className="row" style={{ alignItems: 'center', gap: 14, fontSize: 21 }}>
          <span className="dot" style={{ background: it.color, width: 14, height: 14, borderRadius: 4 }} />
          <span style={{ flex: 1 }}>{it.label}</span>
          {it.value !== undefined ? <span className="mono" style={{ color: 'var(--ink2)' }}>{it.value}</span> : null}
        </div>
      ))}
    </div>
  );
}

/** Big-number block used on KPI rows. */
export function Kpi({
  label,
  value,
  decimals = 0,
  suffix,
  prefix,
  sub,
  subTone,
  size = 120,
  delay = 0,
}: {
  label: string;
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  sub?: ReactNode;
  subTone?: 'up' | 'down' | 'muted';
  size?: number;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="panel r26-kpi">
        <div className="label">{label}</div>
        <div className="big" style={{ fontSize: size, marginTop: 14 }}>
          <CountUp to={value} decimals={decimals} prefix={prefix} suffix={suffix} delay={delay + 0.1} />
        </div>
        {sub ? (
          <div className={subTone === 'up' ? 'up' : subTone === 'down' ? 'down' : 'muted'} style={{ fontSize: 20, marginTop: 12, lineHeight: 1.3 }}>
            {sub}
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}

export function SectionNote({ children, tone = 'gold' }: { children: ReactNode; tone?: 'gold' | 'rose' | 'mint' | 'blue' }) {
  const col = tone === 'gold' ? 'var(--gold)' : tone === 'rose' ? 'var(--rose)' : tone === 'mint' ? 'var(--mint)' : 'var(--blue)';
  return (
    <div className="row" style={{ gap: 18, alignItems: 'stretch' }}>
      <div style={{ width: 5, borderRadius: 5, background: col, flex: 'none' }} />
      <div className="p">{children}</div>
    </div>
  );
}

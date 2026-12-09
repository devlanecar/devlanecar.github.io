/* eslint-disable react-refresh/only-export-components -- context + hooks live beside the provider by design */
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

export type ThemeName = 'dark' | 'light';

/**
 * Literal hex palette for anything drawn inside <svg> (Recharts, custom charts).
 * SVG-as-image capture cannot resolve CSS variables, so charts always receive
 * concrete colours from here. HTML elements use the CSS variables in report.css.
 */
export interface Palette {
  bg: string;
  panel: string;
  ink: string;
  ink2: string;
  ink3: string;
  line: string;
  grid: string;
  blue: string;
  blueSoft: string;
  navy: string;
  gold: string;
  goldInk: string;
  mint: string;
  rose: string;
  cyan: string;
  violet: string;
  track: string;
  series: string[];
}

export const PALETTES: Record<ThemeName, Palette> = {
  dark: {
    bg: '#0a1126',
    panel: '#101a38',
    ink: '#f3f5ff',
    ink2: '#b6bfe8',
    ink3: '#8591c6',
    line: 'rgba(166,182,255,0.17)',
    grid: 'rgba(166,182,255,0.12)',
    blue: '#6a82ff',
    blueSoft: '#34479f',
    navy: '#000f83',
    gold: '#f5ab1b',
    goldInk: '#f5ab1b',
    mint: '#4fe3b8',
    rose: '#ff7686',
    cyan: '#45c4ff',
    violet: '#b296ff',
    track: 'rgba(255,255,255,0.09)',
    series: ['#6a82ff', '#f5ab1b', '#4fe3b8', '#45c4ff', '#b296ff', '#ff7686', '#8591c6'],
  },
  light: {
    bg: '#edf1f7',
    panel: '#ffffff',
    ink: '#111b30',
    ink2: '#37445d',
    ink3: '#52617b',
    line: 'rgba(0,15,131,0.12)',
    grid: 'rgba(0,15,131,0.10)',
    blue: '#1a30d0',
    blueSoft: '#aab6f2',
    navy: '#000f83',
    gold: '#f5ab1b',
    goldInk: '#895600',
    mint: '#0b9b72',
    rose: '#d3314a',
    cyan: '#0a86c7',
    violet: '#6e4fd8',
    track: 'rgba(0,15,131,0.08)',
    series: ['#1a30d0', '#f5ab1b', '#0b9b72', '#0a86c7', '#6e4fd8', '#d3314a', '#7782ae'],
  },
};

interface Ctx {
  theme: ThemeName;
  P: Palette;
  /** true while a slide is being rendered for PDF/PPTX capture: no motion, final values everywhere */
  exporting: boolean;
}

const ReportCtx = createContext<Ctx>({ theme: 'dark', P: PALETTES.dark, exporting: false });

export function ReportProvider({ theme, exporting = false, children }: { theme: ThemeName; exporting?: boolean; children: ReactNode }) {
  return <ReportCtx.Provider value={{ theme, P: PALETTES[theme], exporting }}>{children}</ReportCtx.Provider>;
}

export const useReport = () => useContext(ReportCtx);

/**
 * Returns false for the first frames after a slide mounts, then true.
 * In export mode it is always true so the very first paint is the final state.
 * Used to drive CSS transitions (bars, rings) that "grow in".
 */
export function useEntered(delay = 80) {
  const { exporting } = useReport();
  const [on, setOn] = useState(exporting);
  useEffect(() => {
    if (exporting) return;
    const t = window.setTimeout(() => setOn(true), delay);
    return () => window.clearTimeout(t);
  }, [exporting, delay]);
  return on;
}

export const fmt = (n: number, d = 0) =>
  n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const pct = (n: number, d = 1) => `${n.toFixed(d)}%`;

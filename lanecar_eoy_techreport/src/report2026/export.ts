import { domToJpeg } from 'modern-screenshot';
import { jsPDF } from 'jspdf';
import PptxGenJS from 'pptxgenjs';
import { PALETTES } from './theme';
import type { ThemeName } from './theme';

export type ExportFormat = 'pdf' | 'pptx';
export interface ExportProgress {
  done: number;
  total: number;
  phase: string;
}

const W = 1920;
const H = 1080;
const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Wait until every web font used by the report and every <img> inside `root` is fully ready. */
export async function waitForAssets(root: HTMLElement) {
  const faces = [
    '400 48px "Instrument Serif"', 'italic 400 48px "Instrument Serif"',
    '400 24px "Inter Tight Variable"', '600 24px "Inter Tight Variable"',
    '400 16px "IBM Plex Mono"', '500 16px "IBM Plex Mono"',
  ];
  await Promise.all(faces.map((f) => document.fonts.load(f).catch(() => undefined)));
  await document.fonts.ready;
  const imgs = Array.from(root.querySelectorAll('img'));
  await Promise.all(
    imgs.map(async (img) => {
      if (!img.complete) await new Promise<void>((res) => { img.onload = () => res(); img.onerror = () => res(); });
      try { await img.decode(); } catch { /* broken image: capture whatever is there */ }
    }),
  );
  await nextFrame();
  await nextFrame();
}

async function capture(el: HTMLElement, theme: ThemeName): Promise<string> {
  try {
    return await domToJpeg(el, { scale: 2, quality: 0.92, width: W, height: H, backgroundColor: PALETTES[theme].bg });
  } catch (err) {
    // Fallback engine: html2canvas (less faithful on SVG text, but never blank)
    const { default: html2canvas } = await import('html2canvas');
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: PALETTES[theme].bg, width: W, height: H });
    console.warn('modern-screenshot failed, used html2canvas fallback', err);
    return canvas.toDataURL('image/jpeg', 0.92);
  }
}

/** Walk the slide's visible text and return positioned strings so the PDF can carry a hidden, searchable text layer. */
function textRuns(el: HTMLElement) {
  const base = el.getBoundingClientRect();
  const runs: { t: string; x: number; y: number; h: number }[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let n: Node | null;
  while ((n = walker.nextNode())) {
    const text = (n.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) continue;
    const parent = (n as Text).parentElement;
    if (!parent || parent.closest('svg, title, style, script')) continue;
    range.selectNodeContents(n);
    const r = range.getClientRects()[0];
    if (!r || r.width === 0) continue;
    runs.push({ t: text, x: r.left - base.left, y: r.top - base.top, h: r.height });
  }
  return runs;
}
const winAnsi = (s: string) => s.replace(/[^\x20-\x7E\u00A0-\u00FF]/g, ' ');

export async function exportDeck(opts: {
  root: HTMLElement; // container holding one [data-slide] stage per slide, rendered in export mode
  theme: ThemeName;
  format: ExportFormat;
  titles: string[];
  onProgress: (p: ExportProgress) => void;
}) {
  const { root, theme, format, titles, onProgress } = opts;
  const stages = Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'));
  const total = stages.length;
  onProgress({ done: 0, total, phase: 'Loading fonts and images' });
  await waitForAssets(root);
  await sleep(250); // let charts finish their first synchronous layout
  onProgress({ done: 0, total, phase: 'Rendering slides' });

  await capture(stages[0], theme); // warm-up pass (Safari/Firefox draw fonts and images on second pass)

  const pdf = format === 'pdf' ? new jsPDF({ orientation: 'landscape', unit: 'px', format: [W, H], hotfixes: ['px_scaling'], compress: true }) : null;
  const pptx = format === 'pptx' ? new PptxGenJS() : null;
  if (pptx) { pptx.layout = 'LAYOUT_16x9'; pptx.title = 'IT Year-End Report 2026'; pptx.company = 'La Necar Logistics LLC'; }
  if (pdf) pdf.setProperties({ title: 'La Necar · IT Year-End Report 2026', subject: `IT Year-End Report 2026 (${theme} mode)`, author: 'IT Department, La Necar Logistics LLC', creator: 'report2026' });

  for (let i = 0; i < total; i++) {
    const el = stages[i];
    onProgress({ done: i, total, phase: `Capturing slide ${i + 1} of ${total}` });
    await nextFrame();
    const img = await capture(el, theme);
    if (pdf) {
      if (i > 0) pdf.addPage([W, H], 'landscape');
      pdf.addImage(img, 'JPEG', 0, 0, W, H, undefined, 'FAST');
      try {
        for (const r of textRuns(el)) {
          pdf.setFontSize(Math.max(4, r.h * 0.6 * 0.75));
          pdf.text(winAnsi(r.t), r.x, r.y + r.h * 0.8, { renderingMode: 'invisible' } as never);
        }
      } catch (e) { console.warn('text layer skipped', e); }
    } else if (pptx) {
      const s = pptx.addSlide();
      s.addImage({ data: img, x: 0, y: 0, w: 10, h: 5.625 });
      s.addNotes(titles[i] || '');
    }
  }
  onProgress({ done: total, total, phase: 'Saving file' });
  const name = `LaNecar_IT_Year-End_Report_2026_${theme === 'dark' ? 'Dark' : 'Light'}`;
  if (pdf) pdf.save(`${name}.pdf`);
  else if (pptx) await pptx.writeFile({ fileName: `${name}.pptx` });
}

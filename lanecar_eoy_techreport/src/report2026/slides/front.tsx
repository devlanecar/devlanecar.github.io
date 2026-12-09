import type { ReactNode } from 'react';
import { CountUp, Donut, Foot, Logos, Reveal, Slide, useSlideMeta } from '../components/kit';
import type { BrandKey } from '../components/kit';
import { FC, HW, LN } from '../data';
import { LLA_STATUS } from '../lla';
import { rangeOf } from '../outline';
import type { SectionId } from '../outline';
import { fmt, useReport } from '../theme';

/* =============================================================== 01 COVER */
export function Cover() {
  const { P } = useReport();
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* photo */}
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 860, overflow: 'hidden' }}>
        <img src="/images/hero.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '30% 40%', filter: 'saturate(0.85) contrast(1.05)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,15,131,0.55), rgba(0,15,131,0.25) 50%, rgba(5,10,34,0.75))' }} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${P.bg} 0%, rgba(0,0,0,0) 38%)` }} />
      </div>
      <div className="r26-ghost" style={{ left: 60, bottom: -70, fontSize: 600 }}>2026</div>

      <div style={{ position: 'absolute', left: 112, top: 72 }}>
        <Logos items={['lanecar', 'fccs']} height={64} />
      </div>
      <div className="r26-eyebrow" style={{ position: 'absolute', right: 112, top: 90, color: '#fff' }}>
        <i /> <span style={{ color: '#fff' }}>Year-End Report</span>
      </div>

      <div style={{ position: 'absolute', left: 112, top: 270, width: 1100 }}>
        <Reveal delay={0.1}>
          <div className="label gold" style={{ fontSize: 22 }}>La Necar Logistics LLC · Four Corners Community Services</div>
        </Reveal>
        <Reveal delay={0.25}>
          <h1 style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: 168, lineHeight: 0.93, letterSpacing: '-0.02em', margin: '26px 0 0' }}>
            IT Year-End
            <br />
            Report <em className="gold">2026</em>
          </h1>
        </Reveal>
        <Reveal delay={0.45}>
          <p style={{ fontSize: 30, lineHeight: 1.4, color: 'var(--ink2)', margin: '36px 0 0', maxWidth: 780 }}>
            Web presence, software and hardware: what we built, what the numbers say, and where we go next.
          </p>
        </Reveal>
        <Reveal delay={0.6}>
          <div className="row" style={{ gap: 14, marginTop: 40 }}>
            <span className="tag gold">Web analytics</span>
            <span className="tag gold">Software</span>
            <span className="tag gold">Hardware</span>
          </div>
        </Reveal>
      </div>

      <div style={{ position: 'absolute', left: 112, bottom: 64, width: 860, lineHeight: 1.9 }} className="label">
        Reporting period Jan – Dec 2026 · Status as of 7 December 2026
        <br />
        Prepared by the IT Department
      </div>
    </div>
  );
}

/* ============================================================ 02 CONTENTS */
const PANELS: { n: string; title: string; section: SectionId; items: string[]; logos: BrandKey[]; tint: string }[] = [
  { n: '01', title: 'Web presence', section: 'web', items: ['La Necar website · search', 'FCCS website · analytics', 'Traffic quality & hygiene'], logos: ['lanecar', 'fccs'], tint: '#2a45e6' },
  { n: '02', title: 'Software', section: 'software', items: ['Software portfolio', 'Language Learning App', 'Architecture, security, status'], logos: ['lla', 'ems'], tint: '#7b4dff' },
  { n: '03', title: 'Hardware', section: 'hardware', items: ['Epson Connect fleet · 15 devices', 'Scan & Email Print activity', 'Fleet watchlist'], logos: [], tint: '#0fa3c9' },
  { n: '04', title: 'Outlook', section: 'outlook', items: ['2027 priorities', 'Proposed sequencing', 'Sources & data notes'], logos: [], tint: '#f5ab1b' },
];

export function Contents() {
  return (
    <Slide section="00" sectionLabel="Contents" title={<>What’s <em>inside</em></>} lede="Four parts, one story: the platforms exist, the instruments are switched on, and 2027 is about launch and housekeeping.">
      <div className="row" style={{ gap: 24, height: '100%' }}>
        {PANELS.map((p, i) => {
          const [a, b] = rangeOf(p.section);
          return (
            <Reveal key={p.n} delay={0.1 + i * 0.1} style={{ flex: 1 }}>
              <div className="panel" style={{ height: 700, padding: 0, display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: 250, position: 'relative', background: `linear-gradient(160deg, ${p.tint}, ${p.tint}00 85%), var(--panel2)`, padding: '28px 32px' }}>
                  <div className="label" style={{ color: '#fff', opacity: 0.85 }}>
                    Part {p.n} · p. {String(a).padStart(2, '0')}–{String(b).padStart(2, '0')}
                  </div>
                  <div className="big" style={{ fontSize: 190, position: 'absolute', left: 28, bottom: -22, color: '#fff', opacity: 0.95 }}>{p.n}</div>
                </div>
                <div style={{ padding: '30px 32px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 className="h3" style={{ fontSize: 50 }}>{p.title}</h3>
                  <div className="col" style={{ gap: 14, marginTop: 24 }}>
                    {p.items.map((it) => (
                      <div key={it} className="p" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <span className="dot" style={{ background: 'var(--gold)', width: 8, height: 8 }} />
                        {it}
                      </div>
                    ))}
                  </div>
                  {p.logos.length ? <div style={{ marginTop: 'auto' }}><Logos items={p.logos} height={50} /></div> : null}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Slide>
  );
}

/* ====================================================== 03 EXEC SUMMARY */
export function Summary() {
  const impl = LLA_STATUS.filter((s) => s.state === 'implemented').length;
  const cards: { brand: BrandKey | null; name: string; big: string; unit: string; verdict: string; tone: string; points: string[] }[] = [
    {
      brand: 'lanecar', name: 'La Necar website', big: fmt(LN.totals.clicks), unit: 'search clicks', verdict: 'Softened in H2', tone: 'gold',
      points: [`H2 clicks fell ${Math.abs(LN.halves.clicksChangePct)}% vs H1`, `Brand searches drive ${((LN.queries.brandClicks / LN.totals.clicks) * 100).toFixed(1)}% of all clicks`, `Better snippets on 6 pages ≈ +${LN.upliftClicks} clicks`],
    },
    {
      brand: 'fccs', name: 'FCCS website', big: fmt(FC.totals.activeUsers), unit: 'active users', verdict: 'Reach with noise', tone: 'blue',
      points: [`${fmt(FC.totals.views)} views · ${fmt(FC.totals.sessions)} sessions`, `~${FC.cloudPct.toFixed(0)}% of city-attributed users from cloud hubs`, 'No key events configured in GA4'],
    },
    {
      brand: 'lla', name: 'Language Learning App', big: `${impl}/${LLA_STATUS.length}`, unit: 'workstreams implemented', verdict: 'Built, launch pending', tone: 'mint',
      points: ['Learner + Admin modules, EN/ES', 'AWS plan prepared; not yet deployed', 'Content, UAT and release still pending'],
    },
    {
      brand: null, name: 'Hardware fleet', big: fmt(HW.fleet.total), unit: 'Epson devices', verdict: 'Reliable, needs housekeeping', tone: 'rose',
      points: [`${fmt(HW.scan.pages)} pages scanned · ${HW.scan.successPct}% success`, `Email Print: ${HW.email.printedPct.toFixed(0)}% printed, ${HW.email.expiredPct.toFixed(0)}% expired`, `${HW.fleet.total - HW.devicesWithScans} devices with no 2026 scans`],
    },
  ];
  const toneCol = (t: string) => (t === 'gold' ? 'gold' : t === 'mint' ? 'mint' : t === 'rose' ? 'rose' : 'blue');
  return (
    <Slide section="00" sectionLabel="Executive summary" title={<>The year, <em>in one page</em></>} lede="Honest scorecard across the four areas IT owns.">
      <div className="row" style={{ gap: 24 }}>
        {cards.map((c, i) => (
          <Reveal key={c.name} delay={0.1 + i * 0.1} style={{ flex: 1 }}>
            <div className="panel accent" style={{ height: 540, display: 'flex', flexDirection: 'column' }}>
              <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', height: 52 }}>
                <div className="label">{c.name}</div>
                {c.brand ? <Logos items={[c.brand]} height={44} /> : null}
              </div>
              <div className="big" style={{ fontSize: 112, marginTop: 18 }}>{c.big}</div>
              <div className="p" style={{ marginTop: 6 }}>{c.unit}</div>
              <div style={{ margin: '22px 0 20px' }}><span className={`tag ${toneCol(c.tone)}`}>{c.verdict}</span></div>
              <div className="col" style={{ gap: 12 }}>
                {c.points.map((t) => (
                  <div key={t} className="p" style={{ fontSize: 20, display: 'flex', gap: 10 }}>
                    <span style={{ color: 'var(--gold)' }}>›</span>
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.6}>
        <div className="panel" style={{ marginTop: 24, padding: '24px 34px', display: 'flex', alignItems: 'center', gap: 28 }}>
          <div className="label gold" style={{ flex: 'none' }}>Bottom line</div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 38, lineHeight: 1.15 }}>
            2026 was a <em className="gold">build-and-instrument</em> year. 2027 is about launch, measurement and housekeeping.
          </div>
        </div>
      </Reveal>
    </Slide>
  );
}

/* ======================================================= 04 BY THE NUMBERS */
export function Numbers() {
  const impl = LLA_STATUS.filter((s) => s.state === 'implemented').length;
  const { P } = useReport();
  const bigs = [
    { v: LN.totals.clicks, l: 'Search clicks', s: 'La Necar website · 12 months' },
    { v: FC.totals.activeUsers, l: 'Active users', s: 'FCCS website · Jan 1 – Dec 7' },
    { v: FC.totals.views, l: 'Page views', s: 'FCCS website' },
    { v: HW.scan.pages, l: 'Pages scanned', s: 'Scan to Cloud · 10 active devices' },
  ];
  const rings = [
    { v: (impl / LLA_STATUS.length) * 100, d: 0, big: `${impl}/${LLA_STATUS.length}`, l: 'LLA workstreams implemented', c: P.mint },
    { v: HW.scan.successPct, d: 1, big: `${HW.scan.successPct}%`, l: `Scan success · ${fmt(HW.scan.completed)} of ${fmt(HW.scan.jobs)}`, c: P.blue },
    { v: HW.email.printedPct, d: 1, big: `${HW.email.printedPct.toFixed(0)}%`, l: `Email Print delivered · ${HW.email.printed} of ${HW.email.received}`, c: P.gold },
    { v: (HW.devicesWithScans / HW.fleet.total) * 100, d: 0, big: `${HW.devicesWithScans}/${HW.fleet.total}`, l: 'Devices with scan activity', c: P.cyan },
  ];
  return (
    <Slide section="00" sectionLabel="By the numbers" title={<>2026, <em>by the numbers</em></>}>
      <div className="row" style={{ gap: 24 }}>
        {bigs.map((b, i) => (
          <Reveal key={b.l} delay={0.1 + i * 0.1} style={{ flex: 1 }}>
            <div style={{ borderTop: '3px solid var(--gold)', paddingTop: 22 }}>
              <div className="big" style={{ fontSize: 150 }}><CountUp to={b.v} delay={0.2 + i * 0.1} /></div>
              <div style={{ fontSize: 28, fontWeight: 600, marginTop: 14 }}>{b.l}</div>
              <div className="p" style={{ fontSize: 19, marginTop: 4 }}>{b.s}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="row" style={{ gap: 24, marginTop: 44 }}>
        {rings.map((r, i) => (
          <Reveal key={r.l} delay={0.5 + i * 0.1} style={{ flex: 1 }}>
            <div className="panel" style={{ display: 'flex', gap: 26, alignItems: 'center', padding: '28px 26px' }}>
              <Donut segments={[{ value: r.v, color: r.c }]} total={100} size={170} thickness={24} delay={0.5 + i * 0.1}>
                <div className="big" style={{ fontSize: 44 }}>{r.big}</div>
              </Donut>
              <div className="p" style={{ fontSize: 21 }}>{r.l}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}

/* ============================================================== DIVIDERS */
export function Divider({
  n, title, subtitle, items, logos,
}: { n: string; title: ReactNode; subtitle: string; items: string[]; logos?: BrandKey[] }) {
  const { index, total } = useSlideMeta();
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div className="r26-ghost" style={{ right: 70, top: 90, fontSize: 880 }}>{n}</div>
      <div style={{ position: 'absolute', left: 112, top: 56 }} className="r26-eyebrow"><i /> <b>Part {n}</b></div>
      {logos ? <div style={{ position: 'absolute', right: 112, top: 56 }}><Logos items={logos} /></div> : null}
      <div style={{ position: 'absolute', left: 112, top: 330, width: 1100 }}>
        <Reveal><div className="label gold" style={{ fontSize: 22 }}>Part {n}</div></Reveal>
        <Reveal delay={0.15}>
          <h2 style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: 190, lineHeight: 0.95, letterSpacing: '-0.02em', margin: '18px 0 0' }}>{title}</h2>
        </Reveal>
        <Reveal delay={0.3}><p style={{ fontSize: 30, lineHeight: 1.4, color: 'var(--ink2)', margin: '30px 0 0', maxWidth: 820 }}>{subtitle}</p></Reveal>
        <Reveal delay={0.45}>
          <div className="row" style={{ gap: 12, marginTop: 36, flexWrap: 'wrap' }}>
            {items.map((i) => <span key={i} className="tag">{i}</span>)}
          </div>
        </Reveal>
      </div>
      <div style={{ position: 'absolute', left: 112, right: 112, bottom: 0 }}><Foot index={index} total={total} /></div>
    </div>
  );
}

export const DividerWeb = () => <Divider n="01" title={<>Web <em className="gold">presence</em></>} subtitle="How people find and use the La Necar and FCCS websites, and what to fix." items={['La Necar · Search Console', 'FCCS · Google Analytics 4']} logos={['lanecar', 'fccs']} />;
export const DividerSoftware = () => <Divider n="02" title={<>Soft<em className="gold">ware</em></>} subtitle="The applications IT builds and maintains, and where each one stands at year-end." items={['Language Learning App', 'EMS / Fleet platform', 'Websites']} logos={['lla', 'ems']} />;
export const DividerHardware = () => <Divider n="03" title={<>Hard<em className="gold">ware</em></>} subtitle="The Epson Connect fleet: fifteen printers and scanners across our offices." items={['15 devices', 'Scan to Cloud', 'Email Print']} />;
export const DividerOutlook = () => <Divider n="04" title={<>Out<em className="gold">look</em></>} subtitle="Proposed priorities for 2027, for management review." items={['Launch', 'Measure', 'Housekeeping']} />;


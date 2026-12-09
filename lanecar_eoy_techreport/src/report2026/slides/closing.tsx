import { Foot, Logos, Reveal, Slide, useSlideMeta } from '../components/kit';
import { FC, HW, LN } from '../data';
import { fmt } from '../theme';

/* ================================================================ ROADMAP */
const LANES = [
  { k: 'Now', sub: 'Q1 2027', tone: 'gold' },
  { k: 'Next', sub: 'Q2 2027', tone: 'blue' },
  { k: 'Later', sub: 'H2 2027', tone: 'mint' },
];
const TRACKS: { name: string; items: string[][] }[] = [
  {
    name: 'Web',
    items: [
      ['Redirect 404s; unpublish template pages', 'Define GA4 key events; filter bot traffic'],
      [`Rewrite titles and snippets on ${LN.underperformers.length} top-5 pages (≈ +${LN.upliftClicks} clicks)`, 'Tag newsletter and QR links'],
      ['Content for non-brand demand (healthcare, pharma logistics)', 'Refresh or retire seasonal pages'],
    ],
  },
  {
    name: 'Software',
    items: [
      ['Approve brand and domain; confirm GitHub repos', 'Source official EN/ES curricula'],
      ['AWS build: persistent media, clean database', 'HTTPS, monitoring, backups'],
      ['UAT, content population, production release', 'Supply 2026 status for EMS / Fleet'],
    ],
  },
  {
    name: 'Hardware',
    items: [
      ['On-site check of 5 printers with expiring jobs', 'Set up Scan to Cloud on the new Union City printer'],
      ['Monthly Epson log export', 'Decide fate of 2 inactive devices'],
      ['Consider fleet-wide print and copy tracking'],
    ],
  },
];

export function Roadmap() {
  return (
    <Slide section="04" sectionLabel="Outlook" title={<>2027 <em>priorities</em></>} lede="Proposed sequencing for management review. Timing is indicative and depends on approvals and content.">
      <div className="row" style={{ paddingLeft: 190, gap: 20, marginBottom: 16 }}>
        {LANES.map((l) => (
          <div key={l.k} style={{ flex: 1 }} className="row">
            <span className={`tag ${l.tone}`} style={{ fontSize: 17 }}>{l.k} · {l.sub}</span>
          </div>
        ))}
      </div>
      <div className="col" style={{ gap: 20 }}>
        {TRACKS.map((t, r) => (
          <div key={t.name} className="row" style={{ gap: 20, height: 200 }}>
            <Reveal delay={0.1 + r * 0.12} style={{ width: 170, flex: 'none' }}>
              <div style={{ height: 200, display: 'flex', alignItems: 'center' }}>
                <div className="h3" style={{ fontSize: 52 }}>{t.name}</div>
              </div>
            </Reveal>
            {t.items.map((cell, c) => (
              <Reveal key={c} delay={0.2 + r * 0.12 + c * 0.08} style={{ flex: 1 }}>
                <div className="panel" style={{ height: 200, padding: '22px 26px' }}>
                  <div className="col" style={{ gap: 12 }}>
                    {cell.map((x) => (
                      <div key={x} className="row" style={{ gap: 10, fontSize: 21, lineHeight: 1.3 }}>
                        <span style={{ color: 'var(--gold)' }}>›</span><span>{x}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        ))}
      </div>
    </Slide>
  );
}

/* ================================================================ SOURCES */
export function Sources() {
  const rows: [string, string, string][] = [
    ['La Necar website', `Google Search Console · ${LN.period.start} → ${LN.period.end}`, 'Search data only (clicks, impressions, CTR, position). Not visits. Page list merged across slash variants. Queries are privacy-filtered.'],
    ['FCCS website', 'Google Analytics 4 · 1 Jan → 7 Dec 2026', 'Users, sessions, views. Key events not configured. City-level geography only; cloud-hub flag is indicative.'],
    ['Language Learning App', 'IT status report · as of 7 Dec 2026', 'Status is the developer’s own. The 119-test result is from an earlier audit. AWS plan is a proposal.'],
    ['EMS / Fleet platform', '2025 year-end report', 'Carried forward. No 2026 update was in the source pack.'],
    ['Epson fleet', 'Epson Connect portal · logs read 7 Dec 2026', `Cloud services only (Scan to Cloud, Email Print). Scan log keeps the latest 200 entries per device; Email Print log starts 7 Oct. Dates in Pacific Time.`],
  ];
  return (
    <Slide section="05" sectionLabel="Appendix" title={<>Sources &amp; <em>data notes</em></>} lede="Where every figure comes from, and what each source cannot tell us.">
      <Reveal>
        <div className="panel" style={{ height: 520, padding: '10px 34px' }}>
          <table className="tbl" style={{ fontSize: 19 }}>
            <thead><tr><th style={{ padding: '22px 0 12px' }}>Area</th><th style={{ textAlign: 'left' }}>Source &amp; window</th><th style={{ textAlign: 'left' }}>Read with care</th></tr></thead>
            <tbody>
              {rows.map(([a, b, c]) => (
                <tr key={a}>
                  <td style={{ fontWeight: 600, verticalAlign: 'top', padding: '14px 0', width: 250 }}>{a}</td>
                  <td style={{ textAlign: 'left', whiteSpace: 'normal', verticalAlign: 'top', padding: '14px 18px', width: 440 }}>{b}</td>
                  <td style={{ textAlign: 'left', whiteSpace: 'normal', verticalAlign: 'top', padding: '14px 0 14px 18px', color: 'var(--ink2)' }}>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      <Reveal delay={0.2}>
        <div className="row" style={{ gap: 24, marginTop: 24 }}>
          <div className="panel" style={{ flex: 1, padding: '22px 30px', height: 176 }}>
            <div className="label gold">No year-over-year</div>
            <p className="p" style={{ fontSize: 19, marginTop: 10 }}>The 2025 report used WordPress site statistics; 2026 uses Search Console and GA4. The measures differ, so we do not compare them.</p>
          </div>
          <div className="panel" style={{ flex: 1, padding: '22px 30px', height: 176 }}>
            <div className="label gold">Reproducible</div>
            <p className="p" style={{ fontSize: 19, marginTop: 10 }}>Figures are generated from the raw exports by <span className="mono">npm run data:2026</span>. Refresh the files and rebuild to update this report.</p>
          </div>
        </div>
      </Reveal>
      <span style={{ display: 'none' }}>{fmt(FC.totals.views)}{HW.fleet.total}</span>
    </Slide>
  );
}

/* ================================================================ CLOSING */
export function Closing() {
  const { index, total } = useSlideMeta();
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div className="r26-ghost" style={{ right: 60, bottom: -60, fontSize: 560 }}>2026</div>
      <div style={{ position: 'absolute', left: 112, top: 72 }}><Logos items={['lanecar', 'fccs']} height={64} /></div>
      <div style={{ position: 'absolute', left: 112, top: 340 }}>
        <Reveal><div className="label gold" style={{ fontSize: 22 }}>End of report</div></Reveal>
        <Reveal delay={0.15}>
          <h2 style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: 220, lineHeight: 0.95, letterSpacing: '-0.02em', margin: '18px 0 0' }}>
            Thank <em className="gold">you</em>
          </h2>
        </Reveal>
        <Reveal delay={0.3}>
          <p style={{ fontSize: 30, color: 'var(--ink2)', margin: '30px 0 0', maxWidth: 820, lineHeight: 1.4 }}>Questions, corrections and requests for deeper cuts of any figure are welcome.</p>
        </Reveal>
        <Reveal delay={0.45}>
          <div className="row" style={{ gap: 14, marginTop: 36 }}>
            <span className="tag gold" style={{ fontSize: 20, textTransform: 'none', letterSpacing: '0.04em' }}>dev@lanecarlogistics.com</span>
            <span className="tag" style={{ fontSize: 20 }}>IT Department</span>
          </div>
        </Reveal>
      </div>
      <div style={{ position: 'absolute', left: 112, right: 112, bottom: 0 }}><Foot index={index} total={total} /></div>
    </div>
  );
}

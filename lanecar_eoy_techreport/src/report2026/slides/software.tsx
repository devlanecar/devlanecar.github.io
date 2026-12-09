import { Check, Minus } from 'lucide-react';
import { Donut, Legend, Reveal, Slide } from '../components/kit';
import type { BrandKey } from '../components/kit';
import { FC, LN } from '../data';
import {
  EMS_2025, LLA_ACCESS, LLA_ACHIEVEMENTS, LLA_ADMIN_MODULES, LLA_AWS, LLA_CHALLENGES, LLA_LAYERS, LLA_LEARNER_MODULES, LLA_META,
  LLA_QA, LLA_SECURITY, LLA_STATUS, LLA_TOOLING,
} from '../lla';
import type { LlaState } from '../lla';
import { fmt, useReport } from '../theme';

const count = (s: LlaState[]) => LLA_STATUS.filter((x) => s.includes(x.state)).length;

/* ============================================================ PORTFOLIO */
export function Portfolio() {
  const impl = count(['implemented']);
  const cards: { brand: BrandKey; name: string; kind: string; tag: string; tone: string; facts: [string, string][]; dashed?: boolean }[] = [
    {
      brand: 'lla', name: 'Language Learning App', kind: 'Web learning platform', tag: 'Built · launch pending', tone: 'mint',
      facts: [['Workstreams', `${impl} of ${LLA_STATUS.length} done`], ['Roles', 'Learner · Admin'], ['Languages', 'English · Spanish']],
    },
    {
      brand: 'lanecar', name: 'La Necar website', kind: 'Corporate website', tag: 'Live · monitored', tone: 'blue',
      facts: [['Search clicks', fmt(LN.totals.clicks)], ['Unique pages seen', String(LN.pages.length)], ['Countries reached', String(LN.totals.countriesWithImpressions)]],
    },
    {
      brand: 'fccs', name: 'FCCS website', kind: 'Community services website', tag: 'Live · monitored', tone: 'blue',
      facts: [['Active users', fmt(FC.totals.activeUsers)], ['Page views', fmt(FC.totals.views)], ['Key events', 'None configured']],
    },
    {
      brand: 'ems', name: 'EMS / Fleet platform', kind: 'Enterprise management system', tag: '2026 update pending', tone: 'gold', dashed: true,
      facts: [['Stack', 'Next.js · MySQL'], ['Last reported', 'Dec 2025'], ['Progress then', EMS_2025.progress.map((p) => p[1]).join(' / ') + '%']],
    },
  ];
  return (
    <Slide section="02" sectionLabel="Software" title={<>The <em>portfolio</em></>} lede="Four digital products under IT’s care, with year-end status for each.">
      <div className="row" style={{ gap: 24 }}>
        {cards.map((c, i) => (
          <Reveal key={c.name} delay={0.1 + i * 0.1} style={{ flex: 1 }}>
            <div className="panel" style={{ height: 700, display: 'flex', flexDirection: 'column', borderStyle: c.dashed ? 'dashed' : 'solid' }}>
              <div style={{ height: 210, borderRadius: 18, background: 'var(--panel2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="r26-chip" style={{ height: 130, padding: '16px 24px', borderRadius: 24 }}>
                  <img src={`/brand/${c.brand === 'lla' ? 'lla-logo' : c.brand === 'ems' ? 'ems-fleet-logo' : c.brand === 'fccs' ? 'fccs-logo' : 'lanecar-logo'}.png`} alt={c.name} style={{ maxWidth: 220 }} />
                </div>
              </div>
              <div style={{ height: 176, marginTop: 24 }}>
                <div className="label">{c.kind}</div>
                <h3 className="h3" style={{ marginTop: 8, fontSize: 46 }}>{c.name}</h3>
                <div style={{ marginTop: 16 }}><span className={`tag ${c.tone}`}>{c.tag}</span></div>
              </div>
              <div className="col" style={{ gap: 0, marginTop: 'auto' }}>
                {c.facts.map(([k, v]) => (
                  <div key={k} className="row" style={{ justifyContent: 'space-between', padding: '14px 0', borderTop: '1px solid var(--line)', fontSize: 20 }}>
                    <span className="muted">{k}</span><b>{v}</b>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}

/* =========================================================== LLA OVERVIEW */
export function LlaOverview() {
  const { P } = useReport();
  const segs = [
    { v: count(['implemented']), c: P.mint, l: 'Implemented' },
    { v: count(['prepared', 'submitted']), c: P.gold, l: 'Prepared / submitted' },
    { v: count(['confirm', 'evaluate']), c: P.violet, l: 'Needs confirmation' },
    { v: count(['pending']), c: P.blue, l: 'Pending' },
  ];
  return (
    <Slide section="02" sectionLabel="Software · Language Learning App" title={<>Built, not yet <em>launched</em></>} logos={['lla']}
      lede={`Stage: ${LLA_META.stage}. Prepared by ${LLA_META.preparedBy}, ${LLA_META.role}.`}>
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ width: 560 }}>
          <div className="panel accent" style={{ height: 700 }}>
            <div className="label">Year-end status · {LLA_STATUS.length} workstreams</div>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '30px 0 34px' }}>
              <Donut size={300} thickness={44} gap={3} segments={segs.map((s) => ({ value: s.v, color: s.c }))}>
                <div className="big" style={{ fontSize: 100 }}>{segs[0].v}<span style={{ fontSize: 50, color: 'var(--ink3)' }}>/{LLA_STATUS.length}</span></div>
                <div className="label">implemented</div>
              </Donut>
            </div>
            <Legend items={segs.map((s) => ({ color: s.c, label: s.l, value: s.v }))} />
          </div>
        </Reveal>
        <Reveal delay={0.2} style={{ flex: 1 }}>
          <div className="panel" style={{ height: 700 }}>
            <div className="label" style={{ marginBottom: 20 }}>What was delivered in 2026</div>
            <div className="col" style={{ gap: 0 }}>
              {LLA_ACHIEVEMENTS.map((a, i) => (
                <div key={a} className="row" style={{ gap: 18, alignItems: 'center', padding: '13px 0', borderTop: i ? '1px solid var(--line)' : 'none' }}>
                  <span className="mono" style={{ color: 'var(--gold-ink)', fontSize: 18, width: 34 }}>{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ fontSize: 23, lineHeight: 1.25 }}>{a}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ============================================================ LLA MODULES */
function ModuleList({ title, tone, rows }: { title: string; tone: string; rows: [string, string][] }) {
  return (
    <div className="panel" style={{ height: 700, padding: '24px 34px' }}>
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h3 className="h3" style={{ fontSize: 44 }}>{title}</h3>
        <span className={`tag ${tone}`}>{rows.length} modules</span>
      </div>
      {rows.map(([n, d], i) => (
        <div key={n} className="row" style={{ gap: 18, padding: '5px 0', borderTop: '1px solid var(--line)', alignItems: 'center' }}>
          <span className="mono" style={{ width: 34, color: 'var(--gold-ink)', fontSize: 18 }}>{String(i + 1).padStart(2, '0')}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 21, fontWeight: 600 }}>{n}</div>
            <div className="p" style={{ fontSize: 16 }}>{d}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
export function LlaModules() {
  return (
    <Slide section="02" sectionLabel="Software · Language Learning App" title={<>Two sides, <em>one platform</em></>} logos={['lla']}
      lede="Learners study and practice. Administrators build and monitor. Both run on the same API.">
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ flex: 1 }}><ModuleList title="Learner" tone="mint" rows={LLA_LEARNER_MODULES} /></Reveal>
        <Reveal delay={0.2} style={{ flex: 1 }}><ModuleList title="Administration" tone="gold" rows={LLA_ADMIN_MODULES} /></Reveal>
      </div>
    </Slide>
  );
}

/* ====================================================== LLA ARCHITECTURE */
export function LlaArchitecture() {
  const links = ['REST · JSON · JWT', 'JPA · SQL'];
  return (
    <Slide section="02" sectionLabel="Software · Language Learning App" title={<>Architecture &amp; <em>hosting plan</em></>} logos={['lla']}
      lede="Three layers today. The AWS plan below is a proposal, not a completed deployment.">
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ width: 960 }}>
          <div className="panel" style={{ height: 700 }}>
            <div className="label" style={{ marginBottom: 18 }}>Application stack</div>
            {LLA_LAYERS.map((l, i) => (
              <div key={l.id}>
                <div className="row" style={{ gap: 24, padding: '14px 22px', borderRadius: 18, background: 'var(--panel2)', border: '1px solid var(--line)' }}>
                  <div style={{ width: 190, flex: 'none' }}>
                    <div className="label gold">Layer {i + 1}</div>
                    <div className="h3" style={{ fontSize: 40, marginTop: 6 }}>{l.name}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>{l.tech.map((t) => <span key={t} className="tag blue">{t}</span>)}</div>
                    <p className="p" style={{ fontSize: 17, marginTop: 8 }}>{l.role}</p>
                  </div>
                </div>
                {i < links.length ? (
                  <div className="row" style={{ justifyContent: 'center', alignItems: 'center', gap: 12, height: 36 }}>
                    <span style={{ color: 'var(--gold)', fontSize: 26 }}>↕</span><span className="label">{links[i]}</span>
                  </div>
                ) : null}
              </div>
            ))}
            <div className="label" style={{ margin: '14px 0 8px' }}>Tooling</div>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>{LLA_TOOLING.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          </div>
        </Reveal>
        <Reveal delay={0.2} style={{ flex: 1 }}>
          <div className="panel" style={{ height: 700, borderStyle: 'dashed' }}>
            <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div className="label">Proposed AWS hosting</div>
              <span className="tag gold">Proposed</span>
            </div>
            {LLA_AWS.map(([k, v]) => (
              <div key={k} className="row" style={{ justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderTop: '1px solid var(--line)', gap: 16 }}>
                <span className="muted" style={{ fontSize: 20 }}>{k}</span>
                <b style={{ fontSize: 20, textAlign: 'right' }}>{v}</b>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ============================================================ LLA ACCESS */
export function LlaAccess() {
  const cell = (v: string) =>
    v === 'yes' ? <Check size={22} color="var(--mint)" strokeWidth={3} /> : v === 'no' ? <Minus size={22} color="var(--ink3)" /> : <span className="tag" style={{ fontSize: 12, padding: '2px 10px' }}>{v}</span>;
  return (
    <Slide section="02" sectionLabel="Software · Language Learning App" title={<>Access, security &amp; <em>quality</em></>} logos={['lla']}
      lede="Role-based access keeps authoring with administrators and practice with learners.">
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ width: 930 }}>
          <div className="panel" style={{ height: 700, padding: '24px 30px' }}>
            <table className="tbl" style={{ fontSize: 19 }}>
              <thead><tr><th>Capability</th><th style={{ textAlign: 'center' }}>Administrator</th><th style={{ textAlign: 'center' }}>Learner</th></tr></thead>
              <tbody>
                {LLA_ACCESS.map(([n, a, l]) => (
                  <tr key={n}>
                    <td style={{ padding: '5px 0' }}>{n}</td>
                    <td style={{ textAlign: 'center', padding: '5px 0' }}><div style={{ display: 'flex', justifyContent: 'center' }}>{cell(a)}</div></td>
                    <td style={{ textAlign: 'center', padding: '5px 0' }}><div style={{ display: 'flex', justifyContent: 'center' }}>{cell(l)}</div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <div className="col" style={{ flex: 1, gap: 24 }}>
          <Reveal delay={0.2}>
            <div className="panel" style={{ height: 290 }}>
              <div className="label">Security controls in place</div>
              <div className="col" style={{ gap: 10, marginTop: 14 }}>
                {LLA_SECURITY.map((s) => (
                  <div key={s} className="row" style={{ gap: 12, alignItems: 'center', fontSize: 20 }}><Check size={22} color="var(--mint)" strokeWidth={3} />{s}</div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="panel accent" style={{ height: 386 }}>
              <div className="row" style={{ gap: 22, alignItems: 'center' }}>
                <div className="big" style={{ fontSize: 104 }}>{LLA_QA.tests}</div>
                <div className="p" style={{ fontSize: 20 }}>backend tests passing in a previous audit</div>
              </div>
              <p className="p" style={{ fontSize: 18, marginTop: 8 }}>{LLA_QA.note}</p>
              <div className="label gold" style={{ marginTop: 18 }}>Still required</div>
              <div className="col" style={{ gap: 6, marginTop: 8, fontSize: 19 }}>{LLA_QA.outstanding.map((o) => <div key={o}>› {o}</div>)}</div>
            </div>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ============================================================ LLA STATUS */
const STATE_META: Record<LlaState, { label: string; tone: string; color: (P: ReturnType<typeof useReport>['P']) => string }> = {
  implemented: { label: 'Implemented', tone: 'mint', color: (P) => P.mint },
  prepared: { label: 'Prepared', tone: 'gold', color: (P) => P.gold },
  submitted: { label: 'Submitted', tone: 'gold', color: (P) => P.gold },
  confirm: { label: 'Confirm', tone: 'blue', color: (P) => P.violet },
  evaluate: { label: 'Evaluate', tone: 'blue', color: (P) => P.violet },
  pending: { label: 'Pending', tone: 'blue', color: (P) => P.blue },
};
export function LlaStatus() {
  const { P } = useReport();
  const done = LLA_STATUS.filter((s) => s.state === 'implemented');
  const rest = LLA_STATUS.filter((s) => s.state !== 'implemented');
  return (
    <Slide section="02" sectionLabel="Software · Language Learning App" title={<>Year-end <em>status board</em></>} logos={['lla']}
      lede={`As of ${LLA_META.asOf}: everything on the left is built; everything on the right stands between us and launch.`}>
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ flex: 1 }}>
          <div className="panel" style={{ height: 700 }}>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}><div className="label">Delivered</div><span className="tag mint">{done.length} implemented</span></div>
            {done.map((s) => (
              <div key={s.name} className="row" style={{ gap: 16, alignItems: 'center', padding: '14px 0', borderTop: '1px solid var(--line)', fontSize: 21 }}>
                <Check size={24} color={P.mint} strokeWidth={3} />{s.name}
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.2} style={{ flex: 1 }}>
          <div className="panel" style={{ height: 700 }}>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: 12 }}><div className="label">Remaining</div><span className="tag gold">{rest.length} open</span></div>
            {rest.map((s) => (
              <div key={s.name} className="row" style={{ gap: 14, alignItems: 'center', padding: '6px 0', borderTop: '1px solid var(--line)' }}>
                <span className="dot" style={{ background: STATE_META[s.state].color(P) }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 21 }}>{s.name}</div>
                  {s.note ? <div className="p" style={{ fontSize: 16 }}>{s.note}</div> : null}
                </div>
                <span className={`tag ${STATE_META[s.state].tone}`}>{STATE_META[s.state].label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ======================================================== LLA CHALLENGES */
export function LlaChallenges() {
  const tone = { addressed: 'mint', progress: 'gold', open: 'blue' } as const;
  const label = { addressed: 'Addressed', progress: 'In progress', open: 'Open' } as const;
  return (
    <Slide section="02" sectionLabel="Software · Language Learning App" title={<>Challenges, <em>and how we met them</em></>} logos={['lla']}
      lede="Eight obstacles, three resolved. The open items are decisions and content, not code.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: '1fr 1fr', gap: 24, height: 700 }}>
        {LLA_CHALLENGES.map((c, i) => (
          <Reveal key={c.name} delay={0.05 + i * 0.07}>
            <div className="panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <span className="mono" style={{ color: 'var(--gold-ink)', fontSize: 22 }}>{String(i + 1).padStart(2, '0')}</span>
                <span className={`tag ${tone[c.status]}`}>{label[c.status]}</span>
              </div>
              <h3 className="h3" style={{ fontSize: 34, marginTop: 14 }}>{c.name}</h3>
              <p className="p" style={{ fontSize: 19, marginTop: 14 }}>{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}


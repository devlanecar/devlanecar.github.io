import { CountUp, Donut, Foot, Logos, Reveal, Slide, useSlideMeta } from '../components/kit';
import type { BrandKey } from '../components/kit';
import { APP_USAGE, FC, HW, LN, TABLET_RATE } from '../data';
import { LLA_STATUS } from '../lla';
import { pageOf, rangeOf } from '../outline';
import type { SectionId } from '../outline';
import { fmt, useReport } from '../theme';

const implemented = LLA_STATUS.filter((workstream) => workstream.state === 'implemented').length;

export function Cover() {
  return (
    <div className="r26-cover">
      <div className="r26-cover-frame">
        <img className="r26-cover-artwork" src="/images/report-2026-approved-cover.png" width={1344} height={756}
          fetchPriority="high" alt="A handheld tablet showing User Adoption with a luminous sweep of light" />
        <div className="r26-cover-caption-patch" aria-hidden="true"><span className="r26-ghost">2026</span></div>
        <p className="r26-cover-caption">Software, Hardware and IT Administration</p>
        <div className="r26-cover-transcript">
          <p>Four Corners Community Services and La Necar Logistics</p>
          <h1>IT Year-End Report 2026</h1>
          <p>January to December 2026</p>
        </div>
      </div>
    </div>
  );
}

type SectionPhoto = Exclude<SectionId, 'front' | 'appendix'>;

const SECTION_ARTWORK: Record<SectionPhoto, string> = {
  web: '/images/report-2026-web-trend-color.webp',
  software: '/images/report-2026-software-studio.webp',
  hardware: '/images/report-2026-hardware-workstation.webp',
  services: '/images/report-2026-services.webp',
  outlook: '/images/report-2026-outlook-cutout.webp',
};

const CONTENTS: { n: string; title: string; section: SectionPhoto; items: string[]; planned?: string[] }[] = [
  { n: '01', title: 'Websites', section: 'web', items: ['FCCS website', 'La Necar website', 'Traffic quality and opportunities'] },
  { n: '02', title: 'Web Apps', section: 'software', items: ['Scimik', 'Chepperd360'], planned: ['Language Learning App', 'FCCS Interactive Games Hub', 'IT Help Desk Center'] },
  { n: '03', title: 'Hardware', section: 'hardware', items: ['Tablets', 'Device support and training', 'Printer and scanner inventory', 'Scan to Cloud and Email Print', 'Printer maintenance priorities'] },
  { n: '04', title: '3rd Party Services', section: 'services', items: ['13-service directory', 'Google Workspace and 2FA', 'Ooma Office', 'NordLayer and cloud hosting', 'Support and security'] },
];

export function Contents() {
  return (
    <Slide section="00" sectionLabel="Report guide" title="Content">
      <div className="r26-contents">
        {CONTENTS.map((section, index) => {
          const [first, last] = rangeOf(section.section);
          return (
            <Reveal key={section.n} delay={0.1 + index * 0.1}>
              <div className="panel r26-contents-card">
                <div className="r26-ghost" aria-hidden="true">{section.n}</div>
                <img className="r26-contents-photo" src={SECTION_ARTWORK[section.section]} alt="" />
                <h3 className="h3">{section.title}</h3>
                <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
                {section.planned && <div className="r26-contents-planned">
                  <div className="label">Planned 2027 rollouts</div>
                  <ul>{section.planned.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>}
                <div className="label r26-contents-pages">Pages {first} to {last}</div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Slide>
  );
}

function Sparkline({ values, color }: { values: number[]; color: string }) {
  const high = Math.max(1, ...values);
  const points = values.map((value, index) => [
    7 + index / Math.max(1, values.length - 1) * 406,
    102 - value / high * 88,
  ]);
  const [endX, endY] = points.at(-1)!;
  return (
    <svg viewBox="0 0 420 110" className="r26-sparkline" aria-hidden="true">
      <polyline points={points.map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke={color}
        strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={endX} cy={endY} r={4} fill={color} />
    </svg>
  );
}

export function Summary() {
  const { P, exporting } = useReport();
  const { chepperd, scimik } = APP_USAGE;
  const auditTotal = chepperd.events + scimik.events;
  const scan = HW.scan;
  const print = HW.email;
  const metrics = [
    { label: 'FCCS active users', value: fmt(FC.totals.activeUsers), detail: `${fmt(FC.totals.sessions)} sessions` },
    { label: 'La Necar search clicks', value: fmt(LN.totals.clicks), detail: `${fmt(LN.totals.impressions)} impressions · ${LN.totals.ctr}% CTR` },
    { label: 'Pages scanned on printer', value: fmt(scan.pages), detail: `${fmt(scan.jobs)} jobs · ${scan.successPct}% completed` },
    { label: 'Learning app workstreams', value: `${implemented}/${LLA_STATUS.length}`, detail: 'Implemented · launch pending' },
  ];
  const apps = [
    { name: 'Scimik', value: scimik.events, color: P.blue, href: `#${pageOf('scimik-usage')}` },
    { name: 'Chepperd360', value: chepperd.events, color: P.mint, href: `#${pageOf('chepperd-usage')}` },
  ];
  const outcomes = [
    { label: 'Printed', value: print.printed, color: P.blue },
    { label: 'Expired', value: print.expired, color: P.gold },
    { label: 'Cancelled', value: print.cancelled, color: P.ink3 },
    { label: 'Error or in progress', value: print.error + print.inProgress, color: P.rose },
  ];
  return (
    <Slide section="00" sectionLabel="Executive dashboard" title="The year in one page">
      <div className="r26-dashboard">
        <div className="r26-dashboard-kpis">
          {metrics.map(({ label, value, detail }, i) => (
            <Reveal key={label} delay={i * 0.08}>
              <section className="panel r26-dashboard-kpi">
                <h3 className="label">{label}</h3>
                <strong>{value}</strong>
                <p>{detail}</p>
              </section>
            </Reveal>
          ))}
        </div>
        <div className="r26-dashboard-charts">
          <Reveal delay={0.2}>
            <section className="panel r26-dashboard-chart">
              <h3 className="h3">Website trends</h3>
              <div className="r26-trend">
                <div><strong>FCCS</strong><span>Weekly new users</span></div>
                <Sparkline values={FC.weekly.map((week) => week.n)} color={P.blue} />
              </div>
              <div className="r26-trend">
                <div><strong>La Necar</strong><span>Monthly search clicks</span></div>
                <Sparkline values={LN.monthly.filter((month) => !month.partial).map((month) => month.clicks)} color={P.mint} />
              </div>
              <p className="p r26-chart-note">Independent scales. La Necar shows complete months.</p>
            </section>
          </Reveal>
          <Reveal delay={0.28}>
            <section className="panel r26-dashboard-chart r26-audit-summary">
              <h3 className="h3">Application audit activity</h3>
              <div className="r26-audit-content">
                <Donut size={288} thickness={42} gap={5}
                  segments={apps.map((app) => ({ ...app, label: `View ${app.name} audit details` }))}>
                  <strong className="big">{fmt(auditTotal)}</strong>
                  <span className="label">Logged events</span>
                </Donut>
                <div className="r26-chart-legend">
                  {apps.map((app) => {
                    const label = <><span><i className="dot" style={{ background: app.color }} />{app.name}</span><strong>{fmt(app.value)}</strong></>;
                    return exporting ? <div key={app.name}>{label}</div>
                      : <a key={app.name} href={app.href} aria-label={`View ${app.name} audit breakdown`}>{label}</a>;
                  })}
                </div>
              </div>
              <p className="p r26-chart-note">September to 8 December · export windows vary by app.</p>
            </section>
          </Reveal>
          <Reveal delay={0.36}>
            <section className="panel r26-dashboard-chart r26-print-summary">
              <h3 className="h3">Email Print outcomes</h3>
              <div className="r26-print-result"><strong>{print.printedPct}%</strong><span>printed</span></div>
              <div className="r26-print-stack" aria-hidden="true">
                {outcomes.map((item) => <span key={item.label} style={{ flex: item.value, background: item.color }} />)}
              </div>
              <div className="r26-chart-legend">
                {outcomes.map((item) => (
                  <div key={item.label}><span><i className="dot" style={{ background: item.color }} />{item.label}</span><strong>{fmt(item.value)}</strong></div>
                ))}
              </div>
              <p className="p r26-chart-note">{fmt(print.received)} jobs · 7 October to 7 December</p>
            </section>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

export function Numbers() {
  const { P } = useReport();
  const { chepperd, scimik } = APP_USAGE;
  const auditTotal = chepperd.events + scimik.events;
  const totals = [
    { value: FC.totals.views, label: 'Page views', source: 'FCCS website' },
    { value: LN.totals.clicks, label: 'Search clicks', source: 'La Necar website' },
    { value: TABLET_RATE, decimals: 2, suffix: '%', label: 'Tablet distribution', source: 'FCCS hardware' },
    { value: HW.scan.pages, label: 'Pages scanned on printer', source: 'Epson Scan to Cloud' },
  ];
  const rings = [
    { value: scimik.events / auditTotal * 100, number: fmt(scimik.events), label: 'Scimik', detail: 'Logged audit events', color: P.mint },
    { value: chepperd.events / auditTotal * 100, number: fmt(chepperd.events), label: 'Chepperd360', detail: 'Logged audit events', color: P.violet },
    { value: HW.scan.successPct, number: HW.scan.successPct + '%', label: 'Scan Jobs', detail: 'Completed in Epson Scan to Cloud', color: P.blue },
    { value: HW.email.printedPct, number: HW.email.printedPct + '%', label: 'Print Jobs', detail: 'Printed via Epson Email Print', color: P.gold },
  ];
  return (
    <Slide section="03" sectionLabel="Key totals and rates" title="2026 by the numbers">
      <div className="r26-number-grid">
        {totals.map((metric, i) => (
          <Reveal key={metric.label} delay={0.1 + i * 0.1}>
            <div className="panel r26-number-card">
              <div className="label">{metric.source}</div>
              <div className="big"><CountUp to={metric.value} decimals={metric.decimals} suffix={metric.suffix} delay={0.2 + i * 0.1} /></div>
              <h3 className="h3">{metric.label}</h3>
            </div>
          </Reveal>
        ))}
        {rings.map((metric, i) => (
          <Reveal key={metric.label} delay={0.4 + i * 0.1}>
            <div className="panel r26-number-card r26-rate-card">
              <Donut segments={[{ value: metric.value, color: metric.color }]} total={100} size={178} thickness={20} delay={0.4 + i * 0.1}>
                <div className="big">{metric.number}</div>
              </Donut>
              <div><h3 className="h3">{metric.label}</h3><p className="p">{metric.detail}</p></div>
            </div>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}

function Divider({ n, title, subtitle, photo, logos }: { n: string; title: string; subtitle: string; photo: SectionPhoto; logos?: BrandKey[] }) {
  const { index, total } = useSlideMeta();
  const artwork = SECTION_ARTWORK[photo];
  return (
    <div className="r26-divider r26-divider--pictured" data-section={photo}>
      <img className="r26-divider-echo" src={artwork} alt="" aria-hidden="true" />
      <div className="r26-ghost" aria-hidden="true">{n}</div>
      <img className="r26-divider-photo" src={artwork} alt="" />
      {logos ? <div className="r26-divider-logos"><Logos items={logos} /></div> : null}
      <div className="r26-divider-copy">
        <Reveal><div className="label">Part {n}</div></Reveal>
        <Reveal delay={0.15}><h2>{title}</h2></Reveal>
        <Reveal delay={0.3}><p className="p">{subtitle}</p></Reveal>
      </div>
      <Foot index={index} total={total} />
    </div>
  );
}

export const DividerWeb = () => <Divider n="01" photo="web" title="Websites" subtitle="FCCS website engagement and La Necar search performance." logos={['fccs', 'lanecar']} />;
export const DividerSoftware = () => <Divider n="02" photo="software" title="Web Apps" subtitle="Business applications, observed usage, and the technology stack." logos={['chepperd', 'scimik']} />;
export const DividerHardware = () => <Divider n="03" photo="hardware" title="Hardware" subtitle="Printers, scanners, tablet distribution and device support." />;
export const DividerServices = () => <Divider n="04" photo="services" title="3rd Party Services" subtitle="Accounts, communications, infrastructure and support." />;
export const DividerOutlook = () => <Divider n="05" photo="outlook" title="Outlook" subtitle="Industry trends, 2027 priorities and project budgets." />;

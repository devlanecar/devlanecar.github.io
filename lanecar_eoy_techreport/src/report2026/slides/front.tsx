import type { ReactNode } from 'react';
import { CountUp, Donut, Foot, Logos, Reveal, Slide, useSlideMeta } from '../components/kit';
import type { BrandKey } from '../components/kit';
import { APP_USAGE, FC, HW, LN } from '../data';
import { LLA_STATUS } from '../lla';
import { rangeOf } from '../outline';
import type { SectionId } from '../outline';
import { fmt, useReport } from '../theme';

const implemented = LLA_STATUS.filter((workstream) => workstream.state === 'implemented').length;

export function Cover() {
  return (
    <div className="r26-cover">
      <div className="r26-ghost" aria-hidden="true">2026</div>
      <div className="r26-cover-copy">
        <Logos items={['fccs', 'lanecar']} height={68} />
        <div className="r26-cover-heading">
          <Reveal>
            <div className="label">Four Corners Community Services and La Necar Logistics</div>
          </Reveal>
          <Reveal delay={0.2}>
            <h1>IT Year-End<br />Report 2026</h1>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="p">Website analytics, business applications, and IT operations</p>
          </Reveal>
        </div>
        <div className="label">January to December 2026</div>
      </div>
      <img className="r26-cover-photo" src="/images/it-report-2026-cover.png" alt="Illustrative IT workstation with a monitor, scanner, and network equipment" />
    </div>
  );
}

const CONTENTS: { n: string; title: string; section: SectionId; items: string[] }[] = [
  { n: '01', title: 'Website analytics', section: 'web', items: ['FCCS website', 'La Necar website', 'Traffic quality and opportunities'] },
  { n: '02', title: 'Software', section: 'software', items: ['Applications and usage', 'Technical stack and integrations', 'Language Learning App'] },
  { n: '03', title: 'Hardware', section: 'hardware', items: ['Printer and scanner inventory', 'Scan to Cloud and Email Print', 'Printer maintenance priorities'] },
  { n: '04', title: 'Outlook', section: 'outlook', items: ['2027 priorities', 'Challenges and budget proposal', 'IT team'] },
];

export function Contents() {
  return (
    <Slide section="00" sectionLabel="Report guide" title="Contents">
      <div className="r26-contents">
        {CONTENTS.map((section, index) => {
          const [first, last] = rangeOf(section.section);
          return (
            <Reveal key={section.n} delay={0.1 + index * 0.1}>
              <div className="panel r26-contents-card">
                <div className="r26-ghost" aria-hidden="true">{section.n}</div>
                <h3 className="h3">{section.title}</h3>
                <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <div className="label">Pages {first} to {last}</div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Slide>
  );
}

interface DashboardMetric {
  title: string;
  number: string;
  unit: string;
  detail: string;
}

export function Summary() {
  const { chepperd, scimik } = APP_USAGE;
  const groups: { title: string; metrics: DashboardMetric[] }[] = [
    {
      title: 'Website analytics',
      metrics: [
        { title: 'FCCS website', number: fmt(FC.totals.activeUsers), unit: 'active users',
          detail: fmt(FC.totals.sessions) + ' sessions · ' + fmt(FC.totals.views) + ' views · ' + FC.notFound.sharePct + '% of views were 404s' },
        { title: 'La Necar website', number: fmt(LN.totals.clicks), unit: 'search clicks',
          detail: fmt(LN.totals.impressions) + ' impressions · ' + LN.totals.ctr + '% CTR · ' + LN.halves.clicksChangePct + '% H2 clicks vs. H1' },
        { title: 'Measurement', number: '0', unit: 'configured FCCS key events',
          detail: 'Prioritize tracking for forms and service inquiries.' },
      ],
    },
    {
      title: 'Applications',
      metrics: [
        { title: 'Chepperd360', number: fmt(chepperd.events), unit: 'audit events',
          detail: chepperd.activeDays + ' logged days · ' + chepperd.features[0].label + ' led with ' + fmt(chepperd.features[0].events) + ' events.' },
        { title: 'Scimik', number: fmt(scimik.events), unit: 'audit events',
          detail: scimik.activeDays + ' logged days · ' + scimik.features[0].label + ' led with ' + fmt(scimik.features[0].events) + ' events.' },
        { title: 'Language Learning App', number: implemented + '/' + LLA_STATUS.length, unit: 'workstreams implemented',
          detail: 'Launch pending. HR Management has no separate usage export.' },
      ],
    },
    {
      title: 'Printers & scanners',
      metrics: [
        { title: 'Scan to Cloud', number: fmt(HW.scan.pages), unit: 'pages scanned',
          detail: fmt(HW.scan.jobs) + ' jobs · ' + HW.scan.successPct + '% completed' },
        { title: 'Email Print', number: HW.email.printedPct + '%', unit: 'of jobs printed',
          detail: HW.email.printed + ' of ' + HW.email.received + ' printed · ' + HW.email.expired + ' expired' },
        { title: 'Registered inventory', number: HW.devicesWithScans + '/' + HW.inventory.total, unit: 'devices logged scans',
          detail: HW.devicesNoEpsonActivity + ' devices recorded neither Epson cloud service.' },
      ],
    },
  ];
  return (
    <Slide section="00" sectionLabel="Executive dashboard" title="The year in one page"
      lede="Audit activity covers the supplied September to December exports. Website and printer windows are listed in the appendix.">
      <div className="r26-dashboard">
        {groups.map((group, i) => (
          <Reveal key={group.title} delay={0.08 * i}>
            <section className="panel r26-dashboard-group">
              <h3 className="h3">{group.title}</h3>
              {group.metrics.map((metric) => (
                <div className="r26-dashboard-metric" key={metric.title}>
                  <div className="label">{metric.title}</div>
                  <div className="r26-dashboard-value"><strong>{metric.number}</strong><span>{metric.unit}</span></div>
                  <p className="p">{metric.detail}</p>
                </div>
              ))}
            </section>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.35}>
        <div className="r26-dashboard-decision">
          <strong>2027 decision</strong>
          <span>Set a dedicated budget for special IT projects, including hardware, connectivity, and server work.</span>
        </div>
      </Reveal>
    </Slide>
  );
}

export function Numbers() {
  const { P } = useReport();
  const totals = [
    { value: FC.totals.activeUsers, label: 'Active users', source: 'FCCS website' },
    { value: FC.totals.views, label: 'Page views', source: 'FCCS website' },
    { value: LN.totals.clicks, label: 'Search clicks', source: 'La Necar website' },
    { value: HW.scan.pages, label: 'Pages scanned', source: 'Epson Scan to Cloud' },
  ];
  const rings = [
    { value: implemented / LLA_STATUS.length * 100, number: implemented + '/' + LLA_STATUS.length, label: 'LLA workstreams implemented', color: P.mint },
    { value: HW.scan.successPct, number: HW.scan.successPct + '%', label: 'Scan jobs completed', color: P.blue },
    { value: HW.email.printedPct, number: HW.email.printedPct + '%', label: 'Email Print jobs printed', color: P.gold },
    { value: HW.devicesWithScans / HW.inventory.total * 100, number: HW.devicesWithScans + '/' + HW.inventory.total, label: 'Devices with scan activity', color: P.cyan },
  ];
  return (
    <Slide section="00" sectionLabel="Key totals and rates" title="2026 by the numbers">
      <div className="r26-number-grid">
        {totals.map((metric, i) => (
          <Reveal key={metric.label} delay={0.1 + i * 0.1}>
            <div className="panel r26-number-card">
              <div className="label">{metric.source}</div>
              <div className="big"><CountUp to={metric.value} delay={0.2 + i * 0.1} /></div>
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
              <div className="p">{metric.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}

function Divider({ n, title, subtitle, logos }: { n: string; title: ReactNode; subtitle: string; logos?: BrandKey[] }) {
  const { index, total } = useSlideMeta();
  return (
    <div className="r26-divider">
      <div className="r26-ghost" aria-hidden="true">{n}</div>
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

export const DividerWeb = () => <Divider n="01" title="Website analytics" subtitle="FCCS website engagement and La Necar search performance." logos={['fccs', 'lanecar']} />;
export const DividerSoftware = () => <Divider n="02" title="Software" subtitle="Business applications, observed usage, and the technical stack." logos={['chepperd', 'scimik']} />;
export const DividerHardware = () => <Divider n="03" title="Hardware" subtitle="Epson printers and scanners, Scan to Cloud, and Email Print." />;
export const DividerOutlook = () => <Divider n="04" title="Outlook" subtitle="2027 priorities, IT resourcing, and the FCCS and La Necar teams." />;

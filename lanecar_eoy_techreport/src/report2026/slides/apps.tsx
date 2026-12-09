import { Logos, Reveal, Slide } from '../components/kit';
import type { BrandKey } from '../components/kit';
import { APP_USAGE, MONTH_SHORT } from '../data';
import { LLA_STATUS } from '../lla';
import { fmt, useEntered } from '../theme';

const { chepperd, scimik } = APP_USAGE;
const implemented = LLA_STATUS.filter((item) => item.state === 'implemented').length;
const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

const portfolio: { name: string; brand?: BrandKey; area: string; status: string; facts: [string, string][] }[] = [
  {
    name: 'Chepperd360', brand: 'chepperd', area: 'FCCS operations', status: 'Activity recorded in the 2026 audit export.',
    facts: [['Logged events', fmt(chepperd.events)], ['Days with events', fmt(chepperd.activeDays)], ['Most logged feature', chepperd.features[0].label]],
  },
  {
    name: 'Scimik', brand: 'scimik', area: 'La Necar operations', status: 'Activity recorded in the 2026 audit export.',
    facts: [['Logged events', fmt(scimik.events)], ['Days with events', fmt(scimik.activeDays)], ['Most logged feature', scimik.features[0].label]],
  },
  {
    name: 'Language Learning App', area: 'Learning platform', status: 'Implementation in progress. Production launch pending.',
    facts: [['Workstreams implemented', implemented + ' of ' + LLA_STATUS.length], ['Roles', 'Learner and admin'], ['Languages', 'English and Spanish']],
  },
  {
    name: 'HR Management', area: 'People operations', status: 'Listed in the portfolio. Separate delivery and usage figures were unavailable.',
    facts: [['Related usage evidence', 'Scimik HR onboarding']],
  },
];

export function Portfolio() {
  return (
    <Slide section="02" sectionLabel="Software" title="Application portfolio">
      <div className="r26-portfolio">
        {portfolio.map((app, i) => (
          <Reveal key={app.name} delay={0.1 + i * 0.1}>
            <article className="panel r26-portfolio-card">
              <div>{app.brand ? <Logos items={[app.brand]} height={92} /> : null}</div>
              <div><div className="label">{app.area}</div><h3 className="h3">{app.name}</h3></div>
              <p className="p">{app.status}</p>
              <dl>
                {app.facts.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
              </dl>
            </article>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}

function AppActivity({ brand, name, notes }: { brand: 'chepperd' | 'scimik'; name: string; notes: string }) {
  const report = APP_USAGE[brand];
  const entered = useEntered(220);
  const max = Math.max(...report.months.map((month) => month.events));
  const firstMonth = report.start.slice(0, 7);
  const lastMonth = report.end.slice(0, 7);
  return (
    <Slide section="02" sectionLabel="Software · Audit activity" title={name} logos={[brand]}
      lede={date.format(new Date(report.start)) + ' to ' + date.format(new Date(report.end)) + ' 2026 (UTC) · ' + fmt(report.events) + ' events on ' + report.activeDays + ' days'}>
      <div className="r26-usage-grid">
        <Reveal>
          <section className="panel r26-usage-panel">
            <h3 className="h3">Activity by feature</h3>
            <table className="tbl r26-usage-table">
              <thead><tr><th>Feature</th><th>Events</th><th>Share</th><th>Days logged</th></tr></thead>
              <tbody>{report.features.map((item) => {
                const share = item.events / report.events * 100;
                return <tr key={item.label}><td>{item.label}</td><td>{fmt(item.events)}</td><td>{share < 0.1 ? '<0.1%' : `${fmt(share, 1)}%`}</td><td>{item.activeDays}</td></tr>;
              })}</tbody>
            </table>
          </section>
        </Reveal>
        <Reveal delay={0.18}>
          <section className="panel r26-usage-panel r26-usage-detail">
            <h3 className="h3">Events by month</h3>
            <div className="r26-usage-chart">
              {report.months.map(({ month, events }) => {
                const partial = month === lastMonth || month === firstMonth;
                return (
                  <div key={month} className="r26-usage-month">
                    <div className="r26-usage-track">
                      <div className="r26-usage-bar" data-partial={partial} style={{ height: (entered ? events / max * 100 : 0) + '%' }} />
                    </div>
                    <strong>{fmt(events)}</strong>
                    <span>{MONTH_SHORT[Number(month.slice(5)) - 1]}{partial ? '*' : ''}</span>
                  </div>
                );
              })}
            </div>
            <p className="p r26-usage-note">* First and last months are partial. Logged events include batch and system activity.</p>
            <div className="r26-usage-actions">
              {report.actions.map(({ label, events }) => <div key={label}><strong>{fmt(events)}</strong><span>{label}</span></div>)}
            </div>
            <p className="p r26-usage-note">{notes}</p>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

export const ChepperdActivity = () => <AppActivity brand="chepperd" name="Chepperd360" notes="Intake version events can repeat for one record. The app interface also shows background jobs, AI settings, and Asset Library." />;
export const ScimikActivity = () => <AppActivity brand="scimik" name="Scimik" notes="ISP and SDR imports may log many records per batch. The app interface shows Resource Hub, HR, and communications controls." />;

const technology: { title: string; groups: { label: string; items: string[] }[] }[] = [
  {
    title: 'Development',
    groups: [
      { label: 'Programming languages', items: ['PHP, Java, Python, JavaScript'] },
      { label: 'Stack', items: ['LAMP Stack, Next.js'] },
      { label: 'Relational databases', items: ['MySQL, PostgreSQL'] },
      { label: 'Access control', items: ['Role-based access control (RBAC)', 'Attribute-based access control (ABAC)'] },
    ],
  },
  {
    title: 'Platforms & integrations',
    groups: [
      { label: 'Cloud platforms', items: ['AWS, Google Cloud Platform (GCP), Vercel'] },
      { label: 'AI', items: ['Claude via AWS Bedrock', 'Gemini via Vertex AI', 'Llama on AWS'] },
      { label: 'Storage, data & identity', items: ['Cloudflare R2 buckets', 'TiDB', 'Didit identity verification'] },
    ],
  },
  {
    title: 'Reusable software modules',
    groups: [
      { label: 'Document processing', items: ['File optimizer algorithms', 'Machine-learning file parsers', 'Background workers'] },
      { label: 'Operations', items: ['Cost-route optimizer'] },
      { label: 'Folder managers', items: ['Asset Library in Chepperd360', 'Resource Hub in Scimik'] },
    ],
  },
];

export function Technology() {
  return (
    <Slide section="02" sectionLabel="Software" title="Technical stack"
      lede="Portfolio inventory of languages, platforms, integrations, controls, and reusable modules.">
      <div className="r26-technology">
        {technology.map((column, i) => (
          <Reveal key={column.title} delay={0.1 + i * 0.1}>
            <section className="panel r26-technology-panel">
              <h3 className="h3">{column.title}</h3>
              {column.groups.map((group) => (
                <div key={group.label}>
                  <div className="label">{group.label}</div>
                  <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              ))}
            </section>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}

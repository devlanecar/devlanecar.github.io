import { Logos, Reveal, Slide } from '../components/kit';
import type { BrandKey } from '../components/kit';
import { APP_USAGE, MONTH_SHORT } from '../data';
import { LLA_STATUS } from '../lla';
import { fmt, useEntered } from '../theme';

const { chepperd, scimik } = APP_USAGE;
const implemented = LLA_STATUS.filter((item) => item.state === 'implemented').length;
const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

const portfolio: { name: string; brand: BrandKey; area: string; status: string; facts: [string, string][] }[] = [
  {
    name: 'Scimik', brand: 'scimik', area: 'La Necar operations', status: 'Activity recorded in the 2026 audit export.',
    facts: [['Logged events', fmt(scimik.events)], ['Days with events', fmt(scimik.activeDays)], ['Most logged feature', scimik.features[0].label]],
  },
  {
    name: 'Chepperd360', brand: 'chepperd', area: 'FCCS operations', status: 'Activity recorded in the 2026 audit export.',
    facts: [['Logged events', fmt(chepperd.events)], ['Days with events', fmt(chepperd.activeDays)], ['Most logged feature', chepperd.features[0].label]],
  },
];

export function Portfolio() {
  return (
    <Slide section="02" sectionLabel="Web Apps" title="Web app portfolio">
      <div className="r26-portfolio">
        {portfolio.map((app, i) => (
          <Reveal key={app.name} delay={0.1 + i * 0.1}>
            <article className="panel r26-portfolio-card">
              <div><Logos items={[app.brand]} height={92} /></div>
              <div><div className="label">{app.area}</div><h3 className="h3">{app.name}</h3></div>
              <p className="p">{app.status}</p>
              <dl>
                {app.facts.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
              </dl>
            </article>
          </Reveal>
        ))}
        <Reveal delay={0.3}>
          <article className="panel r26-portfolio-card">
            <div />
            <div><div className="label">Learning platform</div><h3 className="h3">Language Learning App</h3></div>
            <p className="p">Implementation in progress. Production launch pending.</p>
            <div className="r26-portfolio-other">
              <h3 className="h3">IT Help Desk</h3>
              <h3 className="h3">FCCS Interactive Games Hub</h3>
            </div>
          </article>
        </Reveal>
      </div>
    </Slide>
  );
}

const workInProgress = [
  { name: 'Chepperd360', brand: 'chepperd', items: ['QA integrations completion', 'Behavior Catalog', 'Mentor’s Access'] },
  { name: 'Scimik', brand: 'scimik', items: ['Operations Audit Integrations', 'Mobile App Deployment'] },
] as const;

export function InProgress() {
  return (
    <Slide section="02" sectionLabel="Web Apps" title="In Progress">
      <div className="r26-in-progress">
        {workInProgress.map(({ name, brand, items }, i) => (
          <Reveal key={brand} delay={0.1 * i}>
            <section className="panel r26-progress-card">
              <header>
                <Logos items={[brand]} height={68} />
                <h3 className="h3">{name}</h3>
              </header>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}

const yearEndStatuses = [
  { name: 'Scimik', status: 'In use', tone: 'mint', evidence: `${fmt(scimik.events)} audit events across ${scimik.activeDays} days. Resource Hub and intake imports logged.`, next: 'Review adoption in Q1.' },
  { name: 'Chepperd360', status: 'In use', tone: 'mint', evidence: `${fmt(chepperd.events)} audit events across ${chepperd.activeDays} days. Webhook activity recorded.`, next: 'Review adoption in Q1.' },
  { name: 'Language Learning App', status: 'Launch pending', tone: 'gold', evidence: `${implemented} of ${LLA_STATUS.length} workstreams implemented, including learner and admin tools in English and Spanish.`, next: 'Complete acceptance testing and target a Q1 release.' },
  { name: 'FCCS Interactive Games Hub', status: 'Rollout planned', tone: 'gold', evidence: 'Developed accessible member games and tested functionality.', next: 'Introduce the hub to members in Q2.' },
  { name: 'IT Help Desk Center', status: 'Rollout planned', tone: 'gold', evidence: 'Built a central place for staff to request technical support.', next: 'Roll out the help desk in the second half of 2027.' },
  { name: 'IT Forms', status: 'Restored', tone: 'blue', evidence: 'Restored the WordPress site, preserved form references and improved navigation and search.', next: 'Continue monitoring and maintenance.' },
] as const;

export function AppStatusBoard() {
  return (
    <Slide section="02" sectionLabel="Web Apps" title="Year-end status board">
      <Reveal className="r26-status-board">
        <section className="panel">
          <table aria-label="Year-end app status and 2027 follow-up">
            <thead><tr><th scope="col">Application</th><th scope="col">Year-end status</th><th scope="col">2026 progress</th><th scope="col">2027 follow-up</th></tr></thead>
            <tbody>{yearEndStatuses.map(({ name, status, tone, evidence, next }) => (
              <tr key={name}>
                <th scope="row">{name}</th><td><span className={`tag ${tone}`}>{status}</span></td><td>{evidence}</td><td>{next}</td>
              </tr>
            ))}</tbody>
          </table>
        </section>
      </Reveal>
    </Slide>
  );
}

const activityFeatureNames: Record<string, string> = {
  Intake: 'Intake Wizard',
  Members: 'Intake Wizard',
  'Sign-in & sessions': 'Authentication',
  'User governance': 'User administration',
  'Accounts & access': 'Account access',
  'IT & intake integrations': 'Webhook',
};

function AppActivity({ brand, name, notes }: { brand: 'chepperd' | 'scimik'; name: string; notes: string }) {
  const report = APP_USAGE[brand];
  const features = [...new Set(report.features
    .filter(({ label }) => label !== 'Other logged activity' && label !== 'ISP & SDR imports')
    .map(({ label }) => activityFeatureNames[label] ?? label))];
  const entered = useEntered(220);
  const max = Math.max(...report.months.map((month) => month.events));
  const firstMonth = report.start.slice(0, 7);
  const lastMonth = report.end.slice(0, 7);
  return (
    <Slide section="02" sectionLabel="Web Apps · Audit activity" title={name} logos={[brand]}
      lede={date.format(new Date(report.start)) + ' to ' + date.format(new Date(report.end)) + ' 2026 UTC · ' + fmt(report.events) + ' events on ' + report.activeDays + ' days'}>
      <div className="r26-usage-grid">
        <Reveal>
          <section className="panel r26-usage-panel r26-used-features">
            <h3 className="h3">Top Features Used</h3>
            <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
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

const sharedApplicationStack = 'Next.js, TypeScript, Tailwind CSS, Drizzle ORM, MySQL';

const applicationDetails = {
  scimik: {
    name: 'Scimik',
    features: [
      ['Transport operations', 'Driver workflows, fleet and vehicle records, mileage, and customer service trips.'],
      ['Intake and member services', 'Intake alerts, ISP and SDR imports, member health, and incident reporting.'],
      ['Operations and administration', 'Finance, HR onboarding, tech support, operations reporting, issues, and archive.'],
      ['Resource Hub', 'Folder and resource management with file optimization, background processing, and attribute-based access.'],
    ],
    access: 'Role-based access (RBAC) separates department workflows. Attribute-based access (ABAC) scopes Resource Hub resources.',
  },
  chepperd: {
    name: 'Chepperd360',
    features: [
      ['Member and intake records', 'Member management, intake records, status changes, document versions, and guardian management.'],
      ['Care team workflows', 'Assessments, attendance, teams, reports, analytics, and behavior support.'],
      ['Governance and service operations', 'User access, incident handling, training, IT support, and issues.'],
      ['Asset Library', 'Managed folders use file optimization, background workers, and attribute-based access.'],
    ],
    access: 'Role-based access (RBAC) gates workflows and administration. Attribute-based access (ABAC) scopes Asset Library folders and files.',
  },
} as const;

function ApplicationFeatures({ app }: { app: keyof typeof applicationDetails }) {
  const details = applicationDetails[app];
  const log = APP_USAGE[app];
  return (
    <Slide section="02" sectionLabel="Web Apps · Features and roles" title={details.name} logos={[app]}>
      <div className="r26-app-details">
        <Reveal>
          <section className="panel r26-app-feature-panel">
            <h3 className="h3">Product features</h3>
            <dl>
              {details.features.map(([feature, body]) => (
                <div key={feature}><dt>{feature}</dt><dd>{body}</dd></div>
              ))}
            </dl>
            <div className="r26-app-stack"><div className="label">Application stack</div><p className="p">{sharedApplicationStack}</p></div>
          </section>
        </Reveal>
        <Reveal delay={0.15}>
          <section className="panel r26-app-feature-panel">
            <h3 className="h3">System Roles</h3>
            <table className="tbl r26-usage-table">
              <thead><tr><th>Role</th><th>Logged events</th></tr></thead>
              <tbody>{log.roles.map(({ label, events }) => <tr key={label}><td>{label}</td><td>{fmt(events)}</td></tr>)}</tbody>
            </table>
            <p className="p r26-role-note">{details.access}</p>
            {log.unlabeledEvents ? <p className="p r26-role-note">{fmt(log.unlabeledEvents)} events had no role label.</p> : null}
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

export const ScimikFeatures = () => <ApplicationFeatures app="scimik" />;
export const ChepperdFeatures = () => <ApplicationFeatures app="chepperd" />;

const integrations = {
  scimik: [
      ['Communications', 'Twilio automated voice and live call bridge were enabled in the supplied dashboard view. SMS, MMS, and emergency calling were off.'],
      ['Dispatch and service controls', 'Dispatch cadence is configurable. The integrations panel includes Webhook Controls, Google Workspace, LiveKit, and Resource Hub.'],
      ['Audit evidence', 'The log records Resource Hub events and ISP and SDR imports. Communication settings show configuration at the time of the screenshot.'],
  ],
  chepperd: [
      ['Intake webhooks', 'Webhook configuration and logs are available. Audit events include payload views and historical backfill batches.'],
      ['Background jobs', 'The dashboard can read priority folders and optimize stored files. Jobs can run on demand, once on a schedule, or on a repeating interval.'],
      ['AI and file access', 'AI settings and job logs sit beside worker controls. Asset Library combines file processing with attribute-based access.'],
  ],
} as const;

function ApplicationIntegrations({ app }: { app: keyof typeof integrations }) {
  const { name } = applicationDetails[app];
  return (
    <Slide section="02" sectionLabel={`Web Apps · ${name}`} title={`${name} integrations`} logos={[app]}>
      <div className="r26-integrations">
        <Reveal>
          <section className="panel r26-integration-detail">
            <h3 className="h3">Configuration and activity</h3>
            <dl>{integrations[app].map(([topic, description]) => <div key={topic}><dt>{topic}</dt><dd>{description}</dd></div>)}</dl>
          </section>
        </Reveal>
        <Reveal delay={0.1}>
          <figure className="panel r26-integration-screen">
            <img src={`/images/report-2026-${app}-integrations.webp`} alt={`${name} integrations dashboard`} />
            <figcaption>{app === 'scimik' ? 'Communications and dispatch configuration' : 'Background jobs, webhooks, AI settings and logs'}</figcaption>
          </figure>
        </Reveal>
      </div>
    </Slide>
  );
}

export const ScimikIntegrations = () => <ApplicationIntegrations app="scimik" />;
export const ChepperdIntegrations = () => <ApplicationIntegrations app="chepperd" />;

const technology: { title: string; groups: { label: string; items: string[] }[] }[] = [
  {
    title: 'Development',
    groups: [
      { label: 'Programming languages', items: ['PHP, Java, Python, JavaScript'] },
      { label: 'Scimik and Chepperd360', items: [sharedApplicationStack] },
      { label: 'Other stack', items: ['LAMP Stack'] },
      { label: 'Relational databases', items: ['MySQL, PostgreSQL'] },
      { label: 'Scimik and Chepperd360 access', items: ['Role-based access control (RBAC)', 'Attribute-based access control (ABAC)'] },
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
    <Slide section="02" sectionLabel="Web Apps" title="Technology Stack"
      lede="Shared platforms, application stacks, controls, and modules.">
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

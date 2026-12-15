import { ArrowRight, BookOpen, Cloud, Cpu, Globe2, PanelsTopLeft, Plug, Printer, Server, Wifi, Zap } from 'lucide-react';
import { Foot, Logos, Reveal, Slide, useSlideMeta } from '../components/kit';
import { APP_USAGE, HW, LN } from '../data';

const LANES = [['Q1', 'Release and repair'], ['Q2', 'Measure and improve'], ['H2', 'Review and refine']];
const TRACKS = [
  {
    name: 'Websites', icon: Globe2,
    items: [
      ['Redirect 404s and unpublish template pages', 'Set up GA4 events for inquiries and forms'],
      ['Rewrite snippets on ' + LN.underperformers.length + ' high-ranking pages', 'Tag newsletter and QR links'],
      ['Create content for healthcare logistics searches', 'Refresh or retire seasonal pages'],
    ],
  },
  {
    name: 'Web Apps', icon: PanelsTopLeft,
    items: [
      ['Run acceptance testing and release the learning app', 'Review adoption of Scimik and Chepperd360', 'Operations Audit Integration'],
      ['Implement system maintenance policies', 'Introduce FCCS Games Hub for members, with Coloring Studio, Music Maker, Memory Match, Picture Bingo, and Puzzle World', 'Mobile App Deployment'],
      ['Automate database schema and file backups', 'Roll out the help desk system'],
    ],
  },
  {
    name: 'Hardware', icon: Printer,
    items: [
      ['Check printers with expiring email jobs', 'Configure Scan to Cloud on the new Union City printer'],
      ['Review monthly Epson exports', 'Review ' + HW.devicesNoEpsonActivity + ' devices with no cloud activity'],
      ['Assess tracking for local printing and copying'],
    ],
  },
];

export function Roadmap() {
  return (
    <Slide section="05" sectionLabel="Outlook" title="2027 priorities">
      <div className="r26-plan">
        {LANES.map(([period, title], column) => (
          <Reveal key={period} delay={column * 0.12}>
            <section className="panel r26-plan-phase">
              <div className="r26-plan-heading"><span>{period}</span><h3 className="h3">{title}</h3></div>
              {TRACKS.map(({ name, icon: Icon, items }, row) => items[column].length > 0 && (
                <div className="r26-plan-work" key={name} style={{ gridRow: row + 2 }}>
                  <Icon aria-hidden="true" size={32} />
                  <div>
                    <div className="label">{name}</div>
                    <ul>{items[column].map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
              ))}
            </section>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}

const CHALLENGES = [
  { icon: Cpu, title: 'Hardware costs', text: 'Special projects can exceed the capacity of existing equipment and require higher-spec hardware.' },
  { icon: Wifi, title: 'Connectivity costs', text: 'Reliable connectivity is an ongoing cost for operations, deployments, and remote support.' },
  { icon: Server, title: 'Server management', text: 'Multiple configurations and maintenance windows can require work outside regular office hours.' },
  { icon: BookOpen, title: 'Curriculum and content', text: 'The Language Learning App needs licensed, structured English and Spanish curricula and lesson content before launch.' },
];

export function Challenges() {
  return (
    <Slide section="05" sectionLabel="Outlook" title="Challenges">
      <div className="r26-challenges-grid">
        {CHALLENGES.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.09}>
            <section className="panel r26-challenge">
              <Icon size={42} aria-hidden="true" />
              <h3 className="h3">{title}</h3>
              <p className="p">{text}</p>
            </section>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}

const DEVELOPMENT_COSTS = [
  { icon: Cpu, title: 'Hardware', detail: 'Workstations and test devices' },
  { icon: Cloud, title: 'Cloud', detail: 'Compute, storage, and test environments' },
  { icon: Wifi, title: 'Data', detail: 'Internet and mobile connectivity' },
  { icon: Server, title: 'Servers', detail: 'Setup, maintenance, and issue resolution' },
  { icon: Plug, title: 'Third-party services', detail: 'Licences, APIs, and test services' },
  { icon: Zap, title: 'Power', detail: 'Electricity and backup power' },
];

const BUDGET_STEPS = [
  ['Scope the work', 'Estimate costs against the project’s goals and milestones.'],
  ['Approve the budget', 'Agree on funding and assign a team at kickoff.'],
  ['Build and test', 'Provide resources and track one-time and recurring costs.'],
  ['Review at staging', 'Check delivery readiness and confirm ongoing costs.'],
];

export function ProjectBudget() {
  return (
    <Slide section="05" sectionLabel="Outlook · Budget proposal"
      title={<span className="r26-budget-title"><span>WHAT WE RECOMMEND:</span> EACH SOFTWARE PROJECT NEED ITS BUDGET</span>}>
      <div className="r26-project-budget">
        <Reveal>
          <section className="panel r26-development-costs">
            <div className="r26-development-heading">
              <h3 className="h3">Costs before staging</h3>
              <p className="p">Budget project expenses alongside staff time.</p>
            </div>
            <ul>
              {DEVELOPMENT_COSTS.map(({ icon: Icon, title, detail }) => (
                <li key={title}>
                  <Icon size={42} aria-hidden="true" />
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
        <ol className="r26-budget-flow" aria-label="Project budget workflow">
          {BUDGET_STEPS.map(([title, detail], i) => (
            <li key={title}>
              <Reveal delay={0.12 + i * 0.08}>
                <div className="panel r26-budget-step">
                  <h3 className="h3">{title}</h3>
                  <p className="p">{detail}</p>
                </div>
              </Reveal>
              {i < BUDGET_STEPS.length - 1 ? <ArrowRight size={26} aria-hidden="true" /> : null}
            </li>
          ))}
        </ol>
        <Reveal delay={0.44}>
          <div className="r26-budget-outcome">
            <strong>Why it matters</strong>
            <span>It protects delivery time, makes testing reliable, and makes pilot phase pitching factual.</span>
          </div>
        </Reveal>
      </div>
    </Slide>
  );
}

const TEAMS = [
  { title: 'FCCS team', logo: 'fccs' as const, members: ['Michael Agbozo', 'Prince Awagah', 'Okikiolajesu Oyinlola', 'Ahmed Umoru'] },
  { title: 'La Necar team', logo: 'lanecar' as const, members: ['Ricardo Carrasco', 'Oluwole Fasakin'] },
];

export function Team() {
  return (
    <Slide section="05" sectionLabel="Outlook" title="IT team">
      <div className="r26-technology">
        <Reveal>
          <section className="panel r26-team">
            <div className="r26-team-logo" />
            <h3 className="h3">Leadership</h3>
            <dl>
              <div><dt>Team Lead</dt><dd>Elizabeth Youkedebah</dd></div>
              <div><dt>Personal Assistant</dt><dd>Stephenie Depreye</dd></div>
            </dl>
          </section>
        </Reveal>
        {TEAMS.map((team, i) => (
          <Reveal key={team.title} delay={0.15 + i * 0.15}>
            <section className="panel r26-team">
              <div className="r26-team-logo"><Logos items={[team.logo]} height={74} /></div>
              <h3 className="h3">{team.title}</h3>
              <ul>{team.members.map((member) => <li key={member}>{member}</li>)}</ul>
            </section>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}

export function Sources() {
  const { chepperd, scimik } = APP_USAGE;
  const rows = [
    ['FCCS website', 'Google Analytics 4, 1 Jan to 7 Dec 2026', 'Counts users, sessions and page views from the GA4 export.'],
    ['La Necar website', 'Google Search Console, ' + LN.period.start + ' to ' + LN.period.end, 'Property and page totals use different aggregation. Query data is privacy-filtered.'],
    ['Chepperd360', 'Audit export, ' + chepperd.start + ' to ' + chepperd.end + ' UTC', 'Events grouped by module. Repeated versions, batch work, and system activity can add multiple events per record.'],
    ['Scimik', 'Audit export, ' + scimik.start + ' to ' + scimik.end + ' UTC', 'Events grouped by audited feature. Import batches can produce many record-level events. Interface screenshots confirm feature labels.'],
    ['Language Learning App', 'IT status report, 7 Dec 2026', 'The AWS architecture is proposed. The 119 passing tests were reported by an earlier audit.'],
    ['Epson devices', 'Epson Connect logs read 7 Dec 2026', 'Scan to Cloud retains the last 200 entries per device. Email Print begins 7 Oct. Times are Pacific. Local printing and copying are outside the export.'],
    ['Service operations and hardware', '2026 Annual IT Performance and Digital Transformation Report, 11 Dec snapshot', 'Service, email, 2FA, Ooma, VPN and tablet figures are point-in-time. VPN capacity is theoretical.'],
  ];
  return (
    <Slide section="06" sectionLabel="Appendix" title="Sources and data notes">
      <Reveal>
        <div className="panel r26-sources">
          <table className="tbl">
            <thead><tr><th>Full scope</th><th>Source and window</th><th>Interpretation</th></tr></thead>
            <tbody>{rows.map(([area, source, notes]) => (
              <tr key={area}><td>{area}</td><td>{source}</td><td>{notes}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="p r26-source-note">The 2025 website figures used WordPress statistics. This report uses GA4 and Search Console. App audit events measure logging volume and days with activity.</p>
      </Reveal>
    </Slide>
  );
}

export function Closing() {
  const { index, total } = useSlideMeta();
  const artwork = '/images/report-2026-closing-lit-robot.webp';
  return (
    <div className="r26-divider r26-divider--pictured r26-closing">
      <img className="r26-divider-echo" src={artwork} alt="" aria-hidden="true" />
      <div className="r26-ghost" aria-hidden="true">2026</div>
      <img
        className="r26-divider-photo"
        src={artwork}
        alt="Service robot with the message ‘Care comes first in accessible transport’ on its screen"
      />
      <div className="r26-divider-logos"><Logos items={['fccs', 'lanecar']} height={64} /></div>
      <div className="r26-divider-copy">
        <Reveal><h2>Thank you</h2></Reveal>
        <Reveal delay={0.2}><p className="p">IT Department</p></Reveal>
      </div>
      <Foot index={index} total={total} />
    </div>
  );
}

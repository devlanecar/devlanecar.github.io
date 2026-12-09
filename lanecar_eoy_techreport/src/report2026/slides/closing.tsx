import { Foot, Logos, Reveal, Slide, useSlideMeta } from '../components/kit';
import { APP_USAGE, HW, LN } from '../data';

const LANES = ['Q1 2027', 'Q2 2027', 'Second half of 2027'];
const TRACKS = [
  {
    name: 'Websites',
    items: [
      ['Redirect 404s and unpublish template pages', 'Configure GA4 key events and review automated traffic'],
      ['Rewrite snippets on ' + LN.underperformers.length + ' high-ranking pages', 'Tag newsletter and QR links'],
      ['Create content for healthcare and pharma logistics searches', 'Refresh or retire seasonal pages'],
    ],
  },
  {
    name: 'Software',
    items: [
      ['Approve the learning app brand and domain', 'Source official English and Spanish curricula'],
      ['Prepare AWS hosting, persistent media, monitoring, and backups', 'Confirm audit reporting for both operational apps'],
      ['Run acceptance testing and release the learning app', 'Track delivery and adoption of HR Management'],
    ],
  },
  {
    name: 'Hardware',
    items: [
      ['Check printers with expiring email jobs', 'Configure Scan to Cloud on the new Union City printer'],
      ['Review monthly Epson exports', 'Review ' + HW.devicesNoEpsonActivity + ' devices with no cloud activity'],
      ['Assess tracking for local printing and copying'],
    ],
  },
];

export function Roadmap() {
  return (
    <Slide section="04" sectionLabel="Outlook" title="2027 priorities" lede="Proposed timing is subject to approvals and content readiness.">
      <div className="r26-roadmap">
        <div />
        {LANES.map((lane) => <div key={lane} className="label">{lane}</div>)}
        {TRACKS.map((track, row) => (
          <div key={track.name} className="r26-roadmap-row">
            <h3 className="h3">{track.name}</h3>
            {track.items.map((items, column) => (
              <Reveal key={LANES[column]} delay={0.1 + row * 0.1 + column * 0.06}>
                <ul className="panel">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        ))}
      </div>
    </Slide>
  );
}

const CHALLENGES = [
  ['Hardware costs', 'High-end hardware needed for special projects is a substantial cost when existing equipment cannot support the workload.'],
  ['Connectivity costs', 'Reliable connectivity is an ongoing expense for day-to-day operations, deployments, and remote support.'],
  ['Server management', 'Multiple server configurations and scheduled maintenance can require extended or late-night hours outside the standard workday.'],
];

export function Budget() {
  return (
    <Slide section="04" sectionLabel="Outlook" title="Challenges and funding">
      <div className="r26-technology">
        {CHALLENGES.map(([title, text], i) => (
          <Reveal key={title} delay={i * 0.12}>
            <section className="panel r26-challenge">
              <h3 className="h3">{title}</h3>
              <p className="p">{text}</p>
            </section>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.4}>
        <section className="panel r26-budget">
          <div className="label">Proposition</div>
          <h3 className="h3">Set a dedicated budget for special IT projects</h3>
          <p className="p">Plan for hardware, connectivity, server administration, and after-hours implementation when each project is approved.</p>
        </section>
      </Reveal>
    </Slide>
  );
}

const TEAMS = [
  { title: 'FCCS team', logo: 'fccs' as const, members: ['Michael Agbozo', 'Prince Awagah', 'Okikiolajesu Oyinlola', 'Ahmed Umoru'] },
  { title: 'La Necar team', logo: 'lanecar' as const, members: ['Ricardo Carrasco', 'Oluwole Fasakin'] },
];

export function Team() {
  return (
    <Slide section="04" sectionLabel="Outlook" title="IT team">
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
    ['FCCS website', 'Google Analytics 4, 1 Jan to 7 Dec 2026', 'Counts users, sessions and views. No key events configured. City-level cloud traffic is indicative.'],
    ['La Necar website', 'Google Search Console, ' + LN.period.start + ' to ' + LN.period.end, 'Search impressions and clicks measure search activity. Page variants were merged. Query data is privacy-filtered.'],
    ['Chepperd360', 'Audit export, ' + chepperd.start + ' to ' + chepperd.end + ' UTC', 'Events grouped by module. Repeated versions, batch work, and system activity can add multiple events per record.'],
    ['Scimik', 'Audit export, ' + scimik.start + ' to ' + scimik.end + ' UTC', 'Events grouped by audited feature. Import batches can produce many record-level events. Interface screenshots confirm feature labels.'],
    ['Language Learning App', 'IT status report, 7 Dec 2026', 'The AWS architecture is proposed. The 119 passing tests were reported by an earlier audit.'],
    ['Epson devices', 'Epson Connect logs read 7 Dec 2026', 'Scan to Cloud retains the last 200 entries per device. Email Print begins 7 Oct. Times are Pacific. Local printing and copying are outside the export.'],
  ];
  return (
    <Slide section="05" sectionLabel="Appendix" title="Sources and data notes">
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
  return (
    <div className="r26-divider r26-closing">
      <div className="r26-ghost" aria-hidden="true">2026</div>
      <div className="r26-divider-logos"><Logos items={['fccs', 'lanecar']} height={64} /></div>
      <div className="r26-divider-copy">
        <Reveal><h2>Thank you</h2></Reveal>
        <Reveal delay={0.2}><p className="p">IT Department</p></Reveal>
        <Reveal delay={0.35}><a href="mailto:dev@lanecarlogistics.com">dev@lanecarlogistics.com</a></Reveal>
      </div>
      <Foot index={index} total={total} />
    </div>
  );
}

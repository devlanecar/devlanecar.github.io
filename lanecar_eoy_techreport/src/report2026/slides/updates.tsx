import { ArrowDown, BookOpen, Gamepad2, Globe2, MapPin, ShieldCheck, Workflow } from 'lucide-react';
import { Reveal, Slide } from '../components/kit';
import { ReportBars } from '../components/report-bars';

const PROJECTS = [
  {
    icon: Workflow, title: 'Chepperd360 and the QA Portal',
    text: 'The integration brings QA operations into Chepperd360 with shared permissions and reporting.',
    detail: 'Functional tests and production-readiness assessments supported the integration.',
  },
  {
    icon: Gamepad2, title: 'FCCS Interactive Games Hub',
    text: 'Development focused on accessibility, simplified interfaces, multiplayer support and stability. The team tested game functionality.',
    detail: 'Member rollout is listed in the 2027 priorities.',
  },
  {
    icon: Globe2, title: 'Chepperd Forms',
    text: 'After a website compromise, IT investigated the environment, restored WordPress, preserved form references and improved navigation and search.',
    detail: '152 pages published. 150 original pages preserved.',
  },
];

export function ProjectDelivery() {
  return (
    <Slide section="02" sectionLabel="Web Apps" title="Internal project delivery">
      <div className="r26-project-layout">
      <div className="r26-ops-cards">
        {PROJECTS.map(({ icon: Icon, title, text, detail }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <section className="panel r26-ops-panel">
              <Icon size={36} aria-hidden="true" />
              <h3 className="h3">{title}</h3><p className="p">{text}</p>
              <p className="r26-ops-note">{detail}</p>
              {i === 0 && <ol className="r26-project-flow" aria-label="Integrated QA workflow">
                <li>Attendance and member management<ArrowDown size={22} aria-hidden="true" /></li>
                <li>QA Behavior and ISP outcomes<ArrowDown size={22} aria-hidden="true" /></li>
                <li>Approvals and automated reporting</li>
              </ol>}
              {i === 1 && <ul className="r26-project-games" aria-label="Games for members">
                {['Coloring Studio', 'Music Maker', 'Memory Match', 'Picture Bingo', 'Puzzle World'].map(game => <li key={game}>{game}</li>)}
              </ul>}
              {i === 2 && <ReportBars title="Recovery indicators" max={160} colorful rows={[
                { label: 'Pages published', values: [152] },
                { label: 'Original pages preserved', values: [150] },
              ]} />}
            </section>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.28}>
        <div className="r26-ops-callout">
          <p><strong>IT Help Desk Center</strong> centralizes technical support. <strong>FCCS and La Necar websites</strong> received development, maintenance and operational support.</p>
        </div>
      </Reveal>
      </div>
    </Slide>
  );
}

const TRAINING = [
  ['Device management', 'Guidance on appropriate use and handling of organization devices.'],
  ['Digital reporting', 'Reporting systems, procedures and workflows used in daily operations.'],
  ['Two-factor authentication', 'Requirements, enrollment and troubleshooting.'],
  ['Implementation updates', 'New systems, features, improvements and work in progress.'],
  ['Technical insights', 'Practical guidance and recommendations on IT initiatives.'],
  ['Staff engagement', 'Help understanding system changes and technology requirements.'],
];

export function HardwareTraining() {
  return (
    <Slide section="03" sectionLabel="Hardware · Staff enablement" title="Device support and staff training"
      lede="Four in-service sessions, one at each FCCS center.">
      <div className="r26-ops-split">
        <Reveal>
          <section className="panel r26-ops-panel">
            <h3 className="h3">What staff practiced</h3>
            <dl className="r26-ops-definitions r26-training-topics">
              {TRAINING.map(([area, activity]) => <div key={area}><dt>{area}</dt><dd>{activity}</dd></div>)}
            </dl>
          </section>
        </Reveal>
        <Reveal delay={0.1}>
          <section className="panel r26-ops-panel">
            <BookOpen size={36} aria-hidden="true" />
            <h3 className="h3">Where IT supported staff</h3>
            <div className="r26-report-stat"><strong>4</strong><span>in-service sessions across FCCS</span></div>
            <ol className="r26-training-sites" aria-label="Locations with one training session">
              {['Hackensack', 'Glen Gardner', 'Union City', 'Oxford'].map((site) => (
                <li key={site}><MapPin size={20} aria-hidden="true" />{site}</li>
              ))}
            </ol>
            <p className="p">IT also joined drivers’ meetings to share implementation updates and explain why 2FA setup matters.</p>
            <p className="p">Support covered Lenovo tablets, computers, printer configuration and staff access. Tablets go to mentors for digital reporting and daily operations.</p>
            <p className="r26-ops-note">The sessions supported digital literacy, cybersecurity awareness, responsible device use and adoption of new systems.</p>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

const AI_LEADERS = [
  {
    name: 'Dario Amodei', company: 'Anthropic CEO', label: 'Dwarkesh Podcast · February 2026',
    point: 'Amodei distinguished the share of code an agent writes from whether it can take responsibility for the entire engineering job.',
    url: 'https://www.dwarkesh.com/p/dario-amodei-2',
  },
  {
    name: 'Ryan Lopopolo', company: 'OpenAI engineering', label: 'OpenAI engineering case study · February 2026',
    point: 'His Codex team shifted engineering time toward clear requirements, test environments and fast feedback for agents.',
    url: 'https://openai.com/index/harness-engineering/',
  },
  {
    name: 'Sundar Pichai', company: 'Alphabet and Google CEO', label: 'Alphabet earnings call · July 2026',
    point: 'Pichai highlighted Antigravity as a development environment built around agents that can work across a project.',
    url: 'https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2026/',
  },
];

export function IndustryTrends() {
  return (
    <Slide section="05" sectionLabel="Outlook" title="Industry Trends" lede="From AI suggestions to delegated development work.">
      <div className="r26-industry-layout">
        <div className="r26-ops-split r26-industry-split">
          <Reveal>
            <section className="panel r26-ops-panel r26-industry-chart">
              <div className="r26-report-stat"><strong>39.7</strong><span>percentage-point gap between coding tools and automated workflows</span></div>
              <ReportBars title="How developers use AI at work" max={100} unit="%" colorful rows={[
                { label: 'AI coding assistants or coding agents', values: [65.9] },
                { label: 'General-purpose AI chat', values: [62.5] },
                { label: 'AI agents or automated workflows', values: [26.2] },
                { label: 'Internal company AI tools', values: [17.8] },
              ]} />
              <p className="r26-ops-note">17,464 respondents. Multiple selections were allowed, so shares overlap.</p>
              <a href="https://survey.stackoverflow.co/2026/ai/data" target="_blank" rel="noreferrer">2026 Stack Overflow Developer Survey</a>
            </section>
          </Reveal>
          <Reveal delay={0.1}>
            <section className="r26-industry-leaders" aria-label="Perspectives from AI leaders">
              {AI_LEADERS.map(({ name, company, label, point, url }) => (
                <article key={name}>
                  <h3>{name} <span>{company}</span></h3>
                  <p>{point}</p>
                  <a href={url} target="_blank" rel="noreferrer">{label}</a>
                </article>
              ))}
            </section>
          </Reveal>
        </div>
        <div className="r26-ops-callout r26-industry-takeaway">
          <p><strong>What to try next</strong> Use an agent to take one website accessibility fix or app regression from ticket to pull request. Require passing checks and human approval. Compare review time and defects with the team’s usual workflow.</p>
        </div>
      </div>
    </Slide>
  );
}

const MILESTONES = [
  ['Q1', 'Review 2FA enrollment and exceptions, suspended accounts, VPN access and subscriptions.'],
  ['Q2', 'Strengthen cloud monitoring and backups. Review licence use and opportunities to optimize.'],
  ['Q3', 'Continue system development, integrations, automation and staff training.'],
  ['Q4', 'Consolidate annual analytics and expenditure, and prepare the 2028 plan.'],
];
const TARGETS = [
  ['2FA enforcement', '100% of eligible accounts'],
  ['2FA enrollment', '100% of eligible active accounts'],
  ['Subscription and access reviews', 'Quarterly'],
  ['Service performance reporting', 'Monthly'],
  ['Backup and recovery testing', 'Quarterly'],
  ['Staff training and digital transformation', 'Continued participation and development'],
];

export function OperatingRoadmap() {
  return (
    <Slide section="05" sectionLabel="Outlook" title="Proposed operating roadmap" lede="Planning targets for 2027, subject to approval.">
      <div className="r26-ops-split r26-ops-equal">
        <Reveal>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Quarterly priorities</h3>
            <dl className="r26-ops-definitions r26-quarter-timeline">
              {MILESTONES.map(([period, text]) => <div key={period}><dt>{period}</dt><dd>{text}</dd></div>)}
            </dl>
            <p className="r26-ops-note">Review costs, licence use, renewals, unused accounts and potential savings across all 13 services. Annual expenditure totals are unavailable in the source.</p>
          </section>
        </Reveal>
        <Reveal delay={0.12}>
          <section className="panel r26-ops-panel">
            <ShieldCheck size={36} aria-hidden="true" />
            <h3 className="h3">Proposed targets</h3>
            <dl className="r26-ops-definitions r26-target-grid">
              {TARGETS.map(([name, target]) => <div key={name}><dt>{name}</dt><dd>{target}</dd></div>)}
            </dl>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

const CORRECTIVE_MEASURES = [
  ['Phishing incident', 'Introduced mandatory 2FA and a 90-day reset policy.'],
  ['Outstanding 2FA enrollment', 'Monitor enrollment and provide authentication support.'],
  ['Employee-dependent phone accounts', 'Moved numbers to department ownership.'],
  ['Website compromise', 'Recovered and redeveloped Chepperd Forms.'],
  ['Fragmented QA workflows', 'Integrated QA workflows into Chepperd360.'],
  ['Limited historical analytics', 'Consolidate available exports and records.'],
  ['VPN accountability', 'Review access and actual device utilization.'],
  ['Incomplete centralized reporting', 'Establish regular performance reporting.'],
];
const OPERATING_RATES = [
  { label: 'Active email accounts', values: [97.54] },
  { label: '2FA enforcement', values: [99.18] },
  { label: '2FA enrollment', values: [77.87] },
  { label: 'Tablet distribution', values: [60.27] },
];

export function OperatingReview() {
  return (
    <Slide section="05" sectionLabel="Outlook" title="Operational measures and follow-up">
      <div className="r26-ops-split">
        <Reveal>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Corrective measures</h3>
            <dl className="r26-ops-definitions r26-corrective-actions">
              {CORRECTIVE_MEASURES.map(([challenge, response]) => (
                <div key={challenge}><dt>{challenge}</dt><dd>{response}</dd></div>
              ))}
            </dl>
          </section>
        </Reveal>
        <Reveal delay={0.1}>
          <section className="panel r26-ops-panel">
            <h3 className="h3">11 December snapshot</h3>
            <ReportBars title="Operational rates" rows={OPERATING_RATES} max={100} unit="%" colorful />
            <p className="p">Security, communications and continuity improved alongside website recovery, accessibility, software delivery and staff training.</p>
            <p className="r26-ops-note">Each rate measures a distinct operational area. The 2027 plan focuses on security, reliability, lower operating costs and digital transformation.</p>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

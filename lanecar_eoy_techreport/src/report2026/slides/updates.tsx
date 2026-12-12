import { ArrowUpRight, BookOpen, FileText, Gamepad2, Globe2, MapPin, Megaphone, MessagesSquare, ShieldCheck } from 'lucide-react';
import { Donut, Reveal, Slide } from '../components/kit';
import { ReportBars } from '../components/report-bars';
import { TABLET_RATE } from '../data';
import { useReport } from '../theme';

const PROJECTS = [
  {
    icon: Gamepad2, title: 'FCCS Interactive Games Hub',
    text: 'Development focused on accessibility, simplified interfaces, multiplayer support and stability. The team tested game functionality.',
    detail: 'Member rollout is listed in the 2027 priorities.',
  },
  {
    icon: Globe2, title: 'IT Forms',
    text: 'After a website compromise, IT investigated the environment, restored WordPress, preserved form references and improved navigation and search.',
    detail: '152 pages published. 150 original pages preserved.',
  },
];

export function ProjectDelivery() {
  return (
    <Slide section="02" sectionLabel="Web Apps" title="Extra Project Delivery">
      <div className="r26-project-layout">
      <div className="r26-ops-cards">
        <Reveal>
          <section className="panel r26-ops-panel r26-lead-magnet">
            <h3 className="h3">La Necar lead magnet</h3>
            <p className="p">A transport resource for families and caregivers, with a downloadable plan, a video and a way to contact La Necar.</p>
            <a href="https://connect.lanecarlogisticsllc.com/" target="_blank" rel="noreferrer">connect.lanecarlogisticsllc.com <ArrowUpRight size={21} aria-hidden="true" /></a>
            <img src="/images/report-2026-lanecar-lead-magnet.webp" alt="La Necar Behavior in IDD Transit landing page with a downloadable plan and video" />
          </section>
        </Reveal>
        {PROJECTS.map(({ icon: Icon, title, text, detail }, i) => (
          <Reveal key={title} delay={(i + 1) * 0.08}>
            <section className="panel r26-ops-panel">
              <Icon size={36} aria-hidden="true" />
              <h3 className="h3">{title}</h3><p className="p">{text}</p>
              <p className="r26-ops-note">{detail}</p>
              {i === 0 && <ul className="r26-project-games" aria-label="Games for members">
                {['Coloring Studio', 'Music Maker', 'Memory Match', 'Picture Bingo', 'Puzzle World'].map(game => <li key={game}>{game}</li>)}
              </ul>}
              {i === 1 && <ReportBars title="Recovery indicators" max={160} colorful rows={[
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

const TRAINING_SITES = [
  ['Hackensack', 'hackensack'],
  ['Glen Gardner', 'glen-gardner'],
  ['Union City', 'union-city'],
  ['Oxford', 'oxford'],
] as const;

export function HardwareTraining() {
  return (
    <Slide section="03" sectionLabel="Hardware · Staff enablement" title="Device support and staff training"
      lede="Four in-service sessions, one at each FCCS center.">
      <div className="r26-ops-split r26-training-layout">
        <Reveal>
          <section className="panel r26-ops-panel">
            <h3 className="h3">What staff practiced</h3>
            <dl className="r26-ops-definitions r26-training-topics">
              {TRAINING.map(([area, activity]) => <div key={area}><dt>{area}</dt><dd>{activity}</dd></div>)}
            </dl>
          </section>
        </Reveal>
        <Reveal delay={0.1}>
          <section className="panel r26-ops-panel r26-training-overview">
            <BookOpen size={36} aria-hidden="true" />
            <h3 className="h3">Where IT supported staff</h3>
            <div className="r26-report-stat"><strong>4</strong><span>in-service sessions across FCCS</span></div>
            <ol className="r26-training-sites" aria-label="Locations with one training session">
              {TRAINING_SITES.map(([name, slug]) => (
                <li key={slug}>
                  <img src={`/images/report-2026-training-${slug}.webp`} alt="" />
                  <MapPin size={20} aria-hidden="true" />
                  <span>{name}</span>
                </li>
              ))}
            </ol>
            <a className="r26-training-map-credit" href="https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Transportation_LargeScale/MapServer" target="_blank" rel="noreferrer">Map data from the U.S. Census Bureau</a>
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
    name: 'Satya Nadella', company: 'Microsoft CEO', label: 'Earnings call · October 2026',
    quote: 'helping clinicians spend less time on administrative work and more time with patients',
    context: 'On automating documentation for patient encounters.',
    url: 'https://www.microsoft.com/en-us/Investor/events/fy-2027/earnings-fy-2027-q1',
  },
  {
    name: 'Sundar Pichai', company: 'Alphabet and Google CEO', label: 'Gemini for business · December 2026',
    quote: 'team minis handle continuous coordination work across teammates and systems',
    context: 'On using AI for recurring tasks such as onboarding and pipeline reports.',
    url: 'https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/',
  },
  {
    name: 'Yamini Rangan', company: 'HubSpot CEO', label: 'Spring Spotlight · April 2026',
    quote: 'It then generates personalized messages that our BDR teams, as well as our reps can use in terms of outreach',
    context: 'On giving sales teams outreach drafts based on prospect intent.',
    url: 'https://ir.hubspot.com/static-files/fab900bc-96d8-4978-8568-97f0c32c1b72',
  },
];

const AI_WORKFLOWS = [
  { app: 'Scimik', status: 'Gemini on Vertex AI', icon: FileText, text: 'Extract data from files, draft documents in the background and summarize Resource Hub content when needed.', metric: 'Track processing time and corrections per document.' },
  { app: 'Chepperd360', status: 'Claude on AWS Bedrock', icon: MessagesSquare, text: 'Parse incoming files, run background tasks and assist with messaging.', metric: 'Track background job completion and edits to drafts.' },
  { app: 'Marketing automation', status: 'Proposed pilot', icon: Megaphone, text: 'Draft follow-ups to La Necar campaign inquiries. Delivery can be automated, with optional staff review.', metric: 'Compare time to first response and qualified inquiries.' },
];

export function IndustryTrends() {
  const { P } = useReport();
  return (
    <Slide section="05" sectionLabel="Outlook" title="Industry Trends" lede="Where AI can improve day-to-day productivity.">
      <div className="r26-industry-layout">
        <div className="r26-ops-split r26-industry-split">
          <Reveal>
            <section className="panel r26-ops-panel r26-industry-workflows">
              <h3 className="h3">AI in our workflows</h3>
              <ul>{AI_WORKFLOWS.map(({ app, status, icon: Icon, text, metric }) => (
                <li key={app}>
                  <Icon size={30} aria-hidden="true" />
                  <div>
                    <h4>{app} <span>{status}</span></h4>
                    <p>{text}</p>
                    <p className="r26-industry-metric">{metric}</p>
                  </div>
                </li>
              ))}</ul>
            </section>
          </Reveal>
          <Reveal delay={0.1}>
            <section className="r26-industry-leaders" aria-label="Executive perspectives on AI productivity">
              {AI_LEADERS.map(({ name, company, label, quote, context, url }) => (
                <article key={name}>
                  <h3>{name} <span>{company}</span></h3>
                  <blockquote>“{quote}”</blockquote>
                  <p>{context} <a href={url} target="_blank" rel="noreferrer">{label}</a></p>
                </article>
              ))}
            </section>
          </Reveal>
        </div>
        <div className="r26-ops-callout r26-industry-benchmark">
          <Donut segments={[{ value: 85, color: P.mint }]} total={100} size={100} thickness={12}>
            <strong>85%</strong>
          </Donut>
          <div>
            <p><strong>Faster campaign execution</strong> was reported by 85% of marketing and product users in OpenAI’s enterprise survey.</p>
            <a href="https://openai.com/index/the-state-of-enterprise-ai-2025-report/" target="_blank" rel="noreferrer">OpenAI’s State of Enterprise AI · 2025</a>
          </div>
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
            <p className="r26-ops-note">Review costs, licence use, renewals, unused accounts and potential savings across the service directory. Annual expenditure totals are unavailable in the source.</p>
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
  ['Website compromise', 'Recovered and redeveloped IT Forms.'],
  ['Fragmented QA workflows', 'Connected QA workflows through Chepperd360 webhooks.'],
  ['Limited historical analytics', 'Consolidate available exports and records.'],
  ['VPN accountability', 'Review access and actual device utilization.'],
  ['Incomplete centralized reporting', 'Establish regular performance reporting.'],
];
const OPERATING_RATES = [
  { label: 'Active email accounts', values: [97.54] },
  { label: '2FA enforcement', values: [99.18] },
  { label: '2FA enrollment', values: [77.87] },
  { label: 'Tablet distribution', values: [TABLET_RATE] },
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

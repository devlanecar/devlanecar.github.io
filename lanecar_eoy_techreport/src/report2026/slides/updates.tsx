import { BookOpen, Code2, Gamepad2, Globe2, LifeBuoy, Search, ShieldCheck, Workflow } from 'lucide-react';
import { Reveal, Slide } from '../components/kit';
import { FC } from '../data';

const PROJECTS = [
  {
    icon: Workflow, title: 'Chepperd360 and the QA Portal',
    text: 'The integration brings QA operations, attendance, member management, QA Behavior and ISP outcomes into a shared workflow. Work also covered permissions, approvals, integrations and automated reporting.',
    detail: 'Functional tests and production-readiness assessments supported the integration.',
  },
  {
    icon: Gamepad2, title: 'FCCS Interactive Games Hub',
    text: 'Coloring Studio, Music Maker and Puzzle World offer accessible recreation. Work included simplified interfaces, accessibility, multiplayer functionality, stability and functional testing.',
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
      <div className="r26-ops-cards">
        {PROJECTS.map(({ icon: Icon, title, text, detail }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <section className="panel r26-ops-panel">
              <Icon size={36} aria-hidden="true" />
              <h3 className="h3">{title}</h3><p className="p">{text}</p>
              <p className="r26-ops-note">{detail}</p>
            </section>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.28}>
        <div className="r26-ops-callout">
          <p><strong>IT Help Desk Center</strong> centralizes technical support. <strong>FCCS and La Necar websites</strong> received development, maintenance and operational support.</p>
        </div>
      </Reveal>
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
            <dl className="r26-ops-definitions">
              {TRAINING.map(([area, activity]) => <div key={area}><dt>{area}</dt><dd>{activity}</dd></div>)}
            </dl>
          </section>
        </Reveal>
        <Reveal delay={0.1}>
          <section className="panel r26-ops-panel">
            <BookOpen size={36} aria-hidden="true" />
            <h3 className="h3">Where IT supported staff</h3>
            <p className="p">Hackensack, Glen Gardner, Union City and Oxford hosted in-service sessions. IT also joined drivers’ meetings on other occasions to share implementation updates and explain why 2FA setup matters.</p>
            <p className="p">Support covered Lenovo tablets, computers, printer configuration and staff access. Tablets go to mentors for digital reporting and daily operations.</p>
            <p className="r26-ops-note">The sessions supported digital literacy, cybersecurity awareness, responsible device use and adoption of new systems.</p>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

const AI_TRENDS = [
  {
    icon: Search, title: 'Finding websites through AI search',
    trend: 'Google Search Console now reports visibility and clicks from generative AI features. Useful, original website content and sound SEO still matter.',
    practice: 'Publish clear FCCS service and intake answers and La Necar coverage FAQs. Track AI search clicks alongside completed inquiries.',
    signal: `${FC.aiSessions} FCCS sessions came from ChatGPT in the 2026 export. That is a separate referral channel.`,
    sources: [
      ['Google Search Central', 'https://developers.google.com/search/blog/2026/05/a-new-resource-for-optimizing'],
      ['Search Console updates', 'https://developers.google.com/search/blog/2026/12/search-generative-ai-insights'],
    ],
  },
  {
    icon: Code2, title: 'AI in web app development',
    trend: '65.9% of respondents to the 2026 Stack Overflow AI-usage question use AI coding assistants or coding agents at work.',
    practice: 'Use AI to draft tests for Chepperd360 approvals and Games Hub keyboard navigation. Review the code and run the tests before release.',
    signal: 'Track how many regressions reach production and how long reviews take.',
    sources: [
      ['Stack Overflow Developer Survey', 'https://survey.stackoverflow.co/2026/ai/data'],
      ['DORA research', 'https://dora.dev/capabilities/working-in-small-batches/'],
    ],
  },
  {
    icon: LifeBuoy, title: 'Help Desk answers from approved guides',
    trend: 'A focused AI assistant can draft an answer from approved documents. Human review and pre-release testing help catch wrong or unsafe answers.',
    practice: 'Pilot answers for printer setup and 2FA enrollment. Link to the guide used, and route account changes and personal information to staff.',
    signal: 'Measure correct answers and handoffs using a small set of real support questions with personal details removed.',
    sources: [['NIST AI 600-1', 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf']],
  },
];

export function IndustryTrends() {
  return (
    <Slide section="05" sectionLabel="Outlook" title="Industry Trends" lede="How AI is changing website discovery and web app development.">
      <div className="r26-ops-cards r26-trend-cards">
        {AI_TRENDS.map(({ icon: Icon, title, trend, practice, signal, sources }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <section className="panel r26-ops-panel">
              <Icon size={36} aria-hidden="true" />
              <h3 className="h3">{title}</h3>
              <p className="p">{trend}</p>
              <div className="r26-trend-idea"><div className="label">Where to try it</div><p className="p">{practice}</p></div>
              <p className="r26-ops-note">{signal}</p>
              <div className="r26-trend-sources">
                {sources.map(([label, url]) => <a key={url} href={url} target="_blank" rel="noreferrer">{label}</a>)}
              </div>
            </section>
          </Reveal>
        ))}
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
            <dl className="r26-ops-definitions">
              {MILESTONES.map(([period, text]) => <div key={period}><dt>{period}</dt><dd>{text}</dd></div>)}
            </dl>
            <p className="r26-ops-note">Review costs, licence use, renewals, unused accounts and potential savings across all 13 services. Annual expenditure totals are unavailable in the source.</p>
          </section>
        </Reveal>
        <Reveal delay={0.12}>
          <section className="panel r26-ops-panel">
            <ShieldCheck size={36} aria-hidden="true" />
            <h3 className="h3">Proposed targets</h3>
            <dl className="r26-ops-definitions">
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
  ['Active email accounts', '97.54%'],
  ['2FA enforcement', '99.18%'],
  ['2FA enrollment', '77.87%'],
  ['Tablet distribution', '60.27%'],
];

export function OperatingReview() {
  return (
    <Slide section="05" sectionLabel="Outlook" title="Operational measures and follow-up">
      <div className="r26-ops-split">
        <Reveal>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Corrective measures</h3>
            <dl className="r26-ops-definitions">
              {CORRECTIVE_MEASURES.map(([challenge, response]) => (
                <div key={challenge}><dt>{challenge}</dt><dd>{response}</dd></div>
              ))}
            </dl>
          </section>
        </Reveal>
        <Reveal delay={0.1}>
          <section className="panel r26-ops-panel">
            <h3 className="h3">11 December snapshot</h3>
            <dl className="r26-ops-definitions">
              {OPERATING_RATES.map(([area, rate]) => <div key={area}><dt>{area}</dt><dd>{rate}</dd></div>)}
            </dl>
            <p className="p">Security, communications and continuity improved alongside website recovery, accessibility, software delivery and staff training.</p>
            <p className="r26-ops-note">Each rate measures a distinct operational area. The 2027 plan focuses on security, reliability, lower operating costs and digital transformation.</p>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

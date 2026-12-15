import { Reveal, ScreenshotSlide, Slide } from '../components/kit';
import type { BrandKey } from '../components/kit';

type Workstream = readonly [label: string, start: string, end?: string];

interface AppSection {
  name: string;
  screenshot: string;
  alt: string;
  logo?: BrandKey;
  from: string;
  to: string;
  note?: string;
  workstreams: readonly Workstream[];
}

const apps = {
  scimik: {
    name: 'Scimik', screenshot: 'scimik', logo: 'scimik',
    alt: 'Scimik intake analytics with membership totals, locations, status and import history',
    from: '2026-01', to: '2026-12',
    workstreams: [
      ['HR feature and ride route meetings', '2026-01'],
      ['Cost-route optimizer', '2026-02'],
      ['Intake Wizard', '2026-03', '2026-04'],
      ['Customer Service Tools', '2026-05', '2026-06'],
      ['Permissions and RBAC', '2026-07', '2026-08'],
      ['Integrations', '2026-09', '2026-11'],
      ['Resource Hub and ABAC', '2026-11'],
      ['System optimization', '2026-11', '2026-12'],
    ],
  },
  chepperd: {
    name: 'Chepperd360', screenshot: 'chepperd', logo: 'chepperd',
    alt: 'Chepperd360 members dashboard with the intake queue, member status and location directory',
    from: '2026-05', to: '2026-12', note: 'Early dates estimated',
    workstreams: [
      ['UX Workflow Meetings', '2026-05', '2026-06'],
      ['Schema Redesign', '2026-06', '2026-07'],
      ['Intake Wizard', '2026-07', '2026-08'],
      ['Department Components', '2026-08', '2026-10'],
      ['Asset Library', '2026-10', '2026-11'],
      ['ABAC', '2026-11'],
      ['Background Worker', '2026-11'],
      ['Operational audit activity', '2026-12'],
    ],
  },
  lla: {
    name: 'Language Learning App', screenshot: 'lingualearn',
    alt: 'LinguaLearn learner dashboard with lessons, quizzes, flashcards, progress and daily XP',
    from: '2026-08', to: '2026-12', note: 'Indicative dates',
    workstreams: [
      ['Learner dashboard', '2026-08', '2026-09'],
      ['English and Spanish lessons', '2026-09', '2026-10'],
      ['Quizzes', '2026-10', '2026-11'],
      ['Vocabulary flashcards', '2026-11'],
      ['Progress, XP and streaks', '2026-11', '2026-12'],
      ['Deployment planning', '2026-12'],
    ],
  },
  helpDesk: {
    name: 'IT Help Desk', screenshot: 'help-desk',
    alt: 'IT Help Desk support portal showing My Requests with ticket categories, priorities and statuses',
    from: '2025-07', to: '2026-02', note: 'Indicative dates',
    workstreams: [
      ['Support portal and My Requests', '2025-07', '2025-08'],
      ['Portal and email intake', '2025-09', '2025-10'],
      ['Ticket categories, priority and status', '2025-10', '2025-11'],
      ['Request notifications', '2025-11', '2025-12'],
      ['Resources, news, policies and directory', '2025-12', '2026-01'],
      ['English and Spanish interface', '2026-01', '2026-02'],
    ],
  },
  games: {
    name: 'FCCS Interactive Games Hub', screenshot: 'fccs-games',
    alt: 'FCCS Interactive Games Hub homepage with six activities, My Creations, accessibility and audio settings',
    from: '2025-03', to: '2026-11', note: 'Indicative dates',
    workstreams: [
      ['Games Hub and navigation', '2025-03', '2025-05'],
      ['Coloring Studio and My Creations', '2025-05', '2025-08'],
      ['Music Maker', '2025-08', '2025-11'],
      ['Memory Match and Picture Bingo', '2025-11', '2026-02'],
      ['Puzzle World', '2026-02', '2026-05'],
      ['Life Skills', '2026-05', '2026-08'],
      ['Multiplayer support and stability', '2026-06', '2026-09'],
      ['Accessibility, audio and testing', '2026-08', '2026-11'],
    ],
  },
} satisfies Record<string, AppSection>;

const monthLabel = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
const dateLabel = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });

function monthIndex(value: string) {
  const [year, month] = value.split('-').map(Number);
  return year * 12 + month - 1;
}

function Timeline({ app }: { app: AppSection }) {
  const first = monthIndex(app.from);
  const count = monthIndex(app.to) - first + 1;
  const months = Array.from({ length: count }, (_, index) => {
    const month = first + index;
    return new Date(Date.UTC(Math.floor(month / 12), month % 12));
  });
  const years = [...new Set(months.map((month) => month.getUTCFullYear()))];
  const scale = { gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` };
  const track = { ...scale, backgroundSize: `${100 / count}% 100%` };

  return (
    <Slide section="02" sectionLabel={`Web Apps · ${app.name}`} title="Current Timeline" logos={app.logo ? [app.logo] : undefined}>
      <Reveal className="r26-app-timeline">
        <figure className="panel r26-timeline-panel" aria-label={`${app.name}, ${dateLabel.format(months[0])} to ${dateLabel.format(months[count - 1])}`}>
          <div className="r26-timeline-head" aria-hidden="true">
            <span className="label">Workstream</span>
            <div>
              <div className="r26-timeline-axis" style={scale}>
                {years.map((year) => (
                  <strong key={year} style={{ gridColumn: `span ${months.filter((month) => month.getUTCFullYear() === year).length}` }}>{year}</strong>
                ))}
              </div>
              <div className="r26-timeline-axis r26-timeline-months" style={scale}>
                {months.map((month) => <span key={month.getTime()}>{monthLabel.format(month)}</span>)}
              </div>
            </div>
          </div>
          <dl className="r26-timeline-rows">
            {app.workstreams.map(([label, start, end = start], index) => {
              const a = monthIndex(start) - first;
              const b = monthIndex(end) - first;
              const interval = end === start ? dateLabel.format(months[a]) : `${dateLabel.format(months[a])} to ${dateLabel.format(months[b])}`;
              const barLabel = a === b ? monthLabel.format(months[a]) : `${monthLabel.format(months[a])} to ${monthLabel.format(months[b])}`;
              const next = app.workstreams[index + 1];
              const nextStart = next ? monthIndex(next[1]) - first : count;
              const connects = nextStart < count && nextStart <= b + 1;
              const join = nextStart <= b ? nextStart + 0.5 : nextStart;
              return (
                <div className="r26-timeline-row" data-phase={Math.floor(3 * a / count)} key={label}>
                  <dt>{label}</dt>
                  <dd className="r26-timeline-track" style={track}>
                    <span className="sr-only">{interval}</span>
                    <span className="r26-timeline-bar" aria-hidden="true" title={interval} style={{ gridColumn: `${a + 1} / ${b + 2}` }}>{barLabel}</span>
                    {connects && <span className="r26-timeline-join" data-adjacent={nextStart > b} aria-hidden="true" style={{ left: `${100 * join / count}%` }} />}
                  </dd>
                </div>
              );
            })}
          </dl>
          {app.note && <figcaption>{app.note}</figcaption>}
        </figure>
      </Reveal>
    </Slide>
  );
}

function sectionSlides(app: AppSection) {
  return {
    Preview: () => <ScreenshotSlide src={`/images/report-2026-${app.screenshot}-app.webp`} alt={app.alt} />,
    Timeline: () => <Timeline app={app} />,
  };
}

export const ScimikSection = sectionSlides(apps.scimik);
export const ChepperdSection = sectionSlides(apps.chepperd);
export const LlaSection = sectionSlides(apps.lla);
export const HelpDeskSection = sectionSlides(apps.helpDesk);
export const GamesSection = sectionSlides(apps.games);

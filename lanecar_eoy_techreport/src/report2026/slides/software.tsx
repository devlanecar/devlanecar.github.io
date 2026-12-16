import { Reveal, Slide } from '../components/kit';
import {
  LLA_ACHIEVEMENTS, LLA_ADMIN_MODULES, LLA_AWS, LLA_LAYERS, LLA_LEARNER_MODULES, LLA_META,
  LLA_QA, LLA_SECURITY, LLA_STATUS, LLA_TOOLING, LLA_WORKFLOWS,
} from '../lla';
import type { LlaState } from '../lla';

const count = (s: LlaState[]) => LLA_STATUS.filter((x) => s.includes(x.state)).length;

export function LlaOverview() {
  const status = [
    { value: count(['implemented']), label: 'Implemented' },
    { value: count(['prepared', 'submitted']), label: 'Prepared / submitted' },
    { value: count(['confirm', 'evaluate']), label: 'Needs confirmation' },
    { value: count(['pending']), label: 'Pending' },
  ];
  return (
    <Slide section="02" sectionLabel="Web Apps · Language Learning App" title="Launch readiness"
      lede={LLA_META.stage} composition="readiness">
      <div className="r26-readiness-composition">
        <section className="r26-readiness-delivery">
          <h3 className="h3">What was delivered in 2026</h3>
          <ol>{LLA_ACHIEVEMENTS.map((achievement) => <li key={achievement}>{achievement}</li>)}</ol>
        </section>
        <div className="r26-readiness-visual">
          <figure className="r26-language-sign">
            <div className="r26-language-post" aria-hidden="true" />
            <p lang="es"><span>Español</span>Cada paso cuenta.</p>
            <p lang="en"><span>English</span>Every step counts.</p>
          </figure>
          <section className="r26-readiness-status">
            <h3 className="label">Year-end status · {LLA_STATUS.length} workstreams</h3>
            <dl>{status.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </section>
        </div>
      </div>
    </Slide>
  );
}

/* ============================================================ LLA MODULES */
function ModuleList({ title, tone, rows }: { title: string; tone: string; rows: [string, string][] }) {
  return (
    <div className="panel" style={{ height: 768, padding: '24px 34px' }}>
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h3 className="h3" style={{ fontSize: 44 }}>{title}</h3>
        <span className={`tag ${tone}`}>{rows.length} modules</span>
      </div>
      {rows.map(([n, d], i) => (
        <div key={n} className="row" style={{ gap: 18, padding: '5px 0', alignItems: 'center' }}>
          <span className="mono" style={{ width: 34, color: 'var(--gold-ink)', fontSize: 18 }}>{String(i + 1).padStart(2, '0')}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 21, fontWeight: 600 }}>{n}</div>
            <div className="p" style={{ fontSize: 16 }}>{d}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
export function LlaModules() {
  return (
    <Slide section="02" sectionLabel="Web Apps · Language Learning App" title={<>Two sides, <em>one platform</em></>}
      lede="Learner and administrator tools share one API.">
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ flex: 1 }}><ModuleList title="Learner" tone="mint" rows={LLA_LEARNER_MODULES} /></Reveal>
        <Reveal delay={0.2} style={{ flex: 1 }}><ModuleList title="Administration" tone="gold" rows={LLA_ADMIN_MODULES} /></Reveal>
      </div>
    </Slide>
  );
}

/* ====================================================== LLA ARCHITECTURE */
export function LlaArchitecture() {
  return (
    <Slide section="02" sectionLabel="Web Apps · Language Learning App" title="Architecture and hosting plan">
      <div className="r26-architecture">
        <Reveal>
          <section className="panel r26-architecture-panel">
            <h3 className="h3">Application stack</h3>
            <dl className="r26-architecture-layers">
              {LLA_LAYERS.map((layer) => (
                <div key={layer.id}>
                  <dt>{layer.name}</dt>
                  <dd>
                    <p>{layer.role}</p>
                    <p>{layer.tech.join(', ')}</p>
                  </dd>
                </div>
              ))}
            </dl>
            <dl className="r26-architecture-notes">
              <div>
                <dt>Layer interfaces</dt>
                <dd>The presentation layer calls the application over REST with JSON and JWT. The application uses JPA and SQL for data access.</dd>
              </div>
              <div>
                <dt>Tooling</dt>
                <dd>{LLA_TOOLING.join(', ')}</dd>
              </div>
            </dl>
          </section>
        </Reveal>
        <Reveal delay={0.2}>
          <section className="panel r26-architecture-panel">
            <h3 className="h3">Proposed AWS hosting</h3>
            <dl className="r26-architecture-hosting">
              {LLA_AWS.map(([area, service]) => (
                <div key={area}><dt>{area}</dt><dd>{service}</dd></div>
              ))}
            </dl>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ============================================================ LLA ACCESS */
export function LlaAccess() {
  return (
    <Slide section="02" sectionLabel="Web Apps · Language Learning App" title="Account security & quality" composition="account-quality">
      <div className="r26-quality-composition">
        <section className="r26-quality-portrait">
          <img src="/images/report-2026-account-security.webp" alt="Hardware security key and lock" />
          <p className="p">{LLA_QA.note}</p>
          <h3 className="h3">Still required</h3>
          <ul>{LLA_QA.outstanding.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section className="r26-quality-controls">
          <h3 className="h3">Security controls in place</h3>
          <ul>{LLA_SECURITY.map((control) => <li key={control}>{control}</li>)}</ul>
        </section>
        <section className="r26-quality-tested">
          <strong className="big">{LLA_QA.tests}</strong>
          <h3 className="h3">backend tests passing in a previous audit</h3>
        </section>
        <div className="panel r26-quality-table">
          <table className="tbl">
            <thead><tr><th>Workflow</th><th>Administrator</th><th>Learner</th></tr></thead>
            <tbody>
              {LLA_WORKFLOWS.map(([name, admin, learner]) => (
                <tr key={name}><th scope="row">{name}</th><td>{admin}</td><td>{learner}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Slide>
  );
}

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartTip, Donut, Legend, Logos, Reveal, Slide } from '../components/kit';
import { APP_USAGE, MONTH_SHORT } from '../data';
import { fmt, useReport } from '../theme';

const apps = [
  { id: 'chepperd', name: 'Chepperd360', accounts: 44, color: 'blue' },
  { id: 'scimik', name: 'Scimik', accounts: 40, color: 'mint' },
] as const;

const total = apps.reduce((sum, app) => sum + app.accounts, 0);
const auditDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const months = [...new Set(apps.flatMap(({ id }) => APP_USAGE[id].months.map(({ month }) => month)))].sort();
const monthlyEvents = months.map((month) => ({
  month: MONTH_SHORT[Number(month.slice(5)) - 1],
  chepperd: APP_USAGE.chepperd.months.find((entry) => entry.month === month)?.events ?? 0,
  scimik: APP_USAGE.scimik.months.find((entry) => entry.month === month)?.events ?? 0,
}));

export function Adoption() {
  const { P } = useReport();
  const axisText = { fill: P.ink3, fontSize: 17 };

  return (
    <Slide section="02" sectionLabel="Web Apps" title="User Adoption">
      <div className="r26-adoption">
        <Reveal className="r26-adoption-overview">
          <section className="panel r26-adoption-total">
            <h3 className="h3">Active accounts</h3>
            <div className="r26-adoption-donut">
              <Donut size={344} thickness={32} segments={apps.map(({ accounts, color }) => ({ value: accounts, color: P[color] }))}>
                <strong className="r26-adoption-count">{total}</strong>
                <span className="p">Across both apps</span>
              </Donut>
            </div>
            <Legend items={apps.map(({ accounts, color, name }) => ({
              color: P[color],
              label: name,
              value: `${fmt(100 * accounts / total, 1)}%`,
            }))} />
          </section>
        </Reveal>
        {apps.map((app, i) => (
          <Reveal className="r26-adoption-app" key={app.id} delay={0.08 * (i + 1)}>
            <section className="panel r26-adoption-kpi" aria-label={app.name}>
              <div className="r26-adoption-brand">
                <Logos items={[app.id]} height={68} />
                <h3>{app.name}</h3>
              </div>
              <div>
                <strong className="r26-adoption-count">{app.accounts}</strong>
                <p className="p">Active user accounts</p>
              </div>
            </section>
          </Reveal>
        ))}
        <Reveal className="r26-adoption-events" delay={0.15}>
          <section className="panel r26-adoption-chart-panel">
            <h3 className="h3">Monthly audit events</h3>
            <div className="r26-adoption-chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyEvents} barGap={5} barCategoryGap="25%" margin={{ top: 15, right: 6, bottom: 0, left: 0 }} aria-label="Monthly audit events by app">
                  <CartesianGrid stroke={P.grid} vertical={false} />
                  <XAxis dataKey="month" tick={axisText} axisLine={false} tickLine={false} tickMargin={10} />
                  <YAxis width={60} tick={axisText} axisLine={false} tickLine={false} tickFormatter={(value: number) => fmt(value)} />
                  <Tooltip content={<ChartTip />} cursor={{ fill: P.track }} />
                  {apps.map((app) => <Bar key={app.id} dataKey={app.id} name={app.name} fill={P[app.color]} radius={[6, 6, 0, 0]} isAnimationActive={false} />)}
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="r26-adoption-note">Sep and Dec are partial. Includes batch and system activity.</p>
          </section>
        </Reveal>
        <Reveal className="r26-adoption-coverage" delay={0.22}>
          <section className="panel r26-adoption-days-panel">
            <h3 className="h3">Days with logged activity</h3>
            <dl>
              {apps.map((app) => {
                const { activeDays, start, end } = APP_USAGE[app.id];
                return (
                  <div key={app.id}>
                    <dt><span style={{ background: P[app.color] }} />{app.name}</dt>
                    <dd><strong>{activeDays}</strong><span>{auditDate.format(new Date(start))} to {auditDate.format(new Date(end))}</span></dd>
                  </div>
                );
              })}
            </dl>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

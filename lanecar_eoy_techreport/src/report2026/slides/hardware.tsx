import { Crown, Medal, Printer, Sparkles, Trophy, Zap } from 'lucide-react';
import type { ReactNode } from 'react';
import { Bar, ComposedChart, Line, Tooltip, XAxis, YAxis, Cell } from 'recharts';
import { ChartTip, Donut, HBarList, Kpi, Legend, Reveal, Slide } from '../components/kit';
import { ReportBars } from '../components/report-bars';
import { FC, HW, LN } from '../data';
import { fmt, useReport } from '../theme';
import type { Palette } from '../theme';

const axisText = (P: Palette) => ({ fill: P.ink3, fontSize: 15, fontFamily: "Verdana, sans-serif" });
const statusColor = (P: Palette): Record<string, string> => ({ active: P.mint, quiet: P.gold, 'email-only': P.violet, dormant: P.rose });
const statusLabel: Record<string, string> = { active: 'Active', quiet: 'Quiet', 'email-only': 'Email only', dormant: 'No activity' };

/* ============================================================= INVENTORY */
export function HwInventory() {
  const { P } = useReport();
  const sc = statusColor(P);
  const modelCols = [P.blue, P.gold, P.mint, P.cyan, P.violet];
  return (
    <Slide section="03" sectionLabel="Hardware · Epson Connect" title="Printer and scanner inventory"
      lede={`Epson Connect inventory as of ${HW.asOf}.`}>
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ width: 470 }}>
          <div className="panel" style={{ height: 768 }}>
            <div className="label">By model</div>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '24px 0' }}>
              <Donut size={240} thickness={38} gap={3} segments={HW.inventory.models.map((m, i) => ({ value: m.count, color: modelCols[i] }))}>
                <div className="big" style={{ fontSize: 88 }}>{HW.inventory.total}</div>
                <div className="label">devices</div>
              </Donut>
            </div>
            <Legend items={HW.inventory.models.map((m, i) => ({ color: modelCols[i], label: <span>{m.model}<span className="faint" style={{ fontSize: 15 }}> · {m.info.split(' · ')[1]}</span></span>, value: `×${m.count}` }))} />
            <div className="label" style={{ margin: '26px 0 12px' }}>Status</div>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              {HW.inventory.statusCounts.map((s) => (
                <span key={s.status} className="tag" style={{ borderColor: sc[s.status], color: sc[s.status] }}>{statusLabel[s.status]} · {s.count}</span>
              ))}
            </div>
          </div>
        </Reveal>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gridTemplateRows: 'repeat(3, 1fr)', gap: 14, height: 768 }}>
          {HW.devices.map((d, i) => {
            const max = Math.max(...d.pages.map((p) => p ?? 0), 1);
            return (
              <Reveal key={d.serial} delay={0.05 + i * 0.04}>
                <div className="panel" style={{ height: '100%', padding: '16px 16px 14px', display: 'flex', flexDirection: 'column', borderRadius: 18 }}>
                  <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="mono" style={{ fontSize: 14, color: 'var(--ink3)' }}>{d.model}</span>
                    <span className="dot" style={{ background: sc[d.status] }} />
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.15, marginTop: 8, height: 42, overflow: 'hidden' }}>{d.location}</div>
                  <div className="big" style={{ fontSize: 46, marginTop: 'auto' }}>{fmt(d.totalPages)}</div>
                  <div className="row" style={{ alignItems: 'flex-end', gap: 3, height: 34, marginTop: 8 }}>
                    {d.pages.map((p, k) => (
                      <div key={k} style={{ flex: 1, height: p ? Math.max(3, (p / max) * 34) : 0, borderRadius: 2, background: sc[d.status] }} />
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Slide>
  );
}

/* ================================================================= SCAN */
export function HwScan() {
  const { P, exporting } = useReport();
  const top = HW.devices.slice(0, 6);
  const pm = HW.scan.peakMonth;
  return (
    <Slide section="03" sectionLabel="Hardware · Scan to Cloud" title={<>Scan <em>activity</em></>}
      lede="Epson Scan to Cloud activity only.">
      <div className="row" style={{ gap: 24 }}>
        <div style={{ flex: 1 }}><Kpi label="Scan jobs" value={HW.scan.jobs} size={100} /></div>
        <div style={{ flex: 1 }}><Kpi label="Pages" value={HW.scan.pages} delay={0.1} size={100} sub={`${HW.scan.pagesPerJob} pages per job`} /></div>
        <div style={{ flex: 1 }}><Kpi label="Success rate" value={HW.scan.successPct} decimals={1} suffix="%" delay={0.2} size={100} sub={`${HW.scan.failed} failed of ${fmt(HW.scan.jobs)}`} subTone="up" /></div>
        <div style={{ flex: 1 }}><Kpi label="Peak month" value={pm.pages} delay={0.3} size={100} sub={`${pm.label} · ${pm.activeDevices} devices active`} /></div>
      </div>
      <div className="row" style={{ gap: 24, marginTop: 24 }}>
        <Reveal delay={0.4} style={{ width: 1060 }}>
          <div className="panel" style={{ height: 510, padding: '24px 28px' }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div className="label">Pages per month · devices active</div>
              <div className="row" style={{ gap: 20, fontSize: 18 }}>
                <span className="row" style={{ gap: 8, alignItems: 'center' }}><span className="dot" style={{ background: P.blue }} />Pages</span>
                <span className="row" style={{ gap: 8, alignItems: 'center' }}><span className="dot" style={{ background: P.gold }} />Active devices</span>
              </div>
            </div>
            <ComposedChart width={1000} height={356} data={HW.monthly} margin={{ top: 22, right: 4, left: 4, bottom: 0 }}>

              <XAxis dataKey="label" tick={axisText(P)} axisLine={false} tickLine={false} />
              <YAxis yAxisId="l" tick={axisText(P)} axisLine={false} tickLine={false} width={54} />
              <YAxis yAxisId="r" orientation="right" domain={[0, 12]} tick={{ ...axisText(P), fill: P.goldInk }} axisLine={false} tickLine={false} width={34} />
              <Tooltip content={<ChartTip />} cursor={{ fill: P.track }} />
              <Bar yAxisId="l" dataKey="pages" name="Pages" radius={[8, 8, 0, 0]} isAnimationActive={!exporting}>
                {HW.monthly.map((m, i) => <Cell key={i} fill={m.partial ? P.blueSoft : P.blue} />)}
              </Bar>
              <Line yAxisId="r" type="monotone" dataKey="activeDevices" name="Active devices" stroke={P.gold} strokeWidth={3.5} dot={{ r: 5, fill: P.gold, strokeWidth: 0 }} isAnimationActive={!exporting} />
            </ComposedChart>
          </div>
        </Reveal>
        <Reveal delay={0.5} style={{ flex: 1 }}>
          <div className="panel" style={{ height: 510 }}>
            <div className="label" style={{ marginBottom: 22 }}>Busiest scanners · pages</div>
            <HBarList labelW={290} valueW={70} gap={16} barH={13} fontSize={18} color={P.gold}
              items={top.map((d) => ({ label: d.location, value: d.totalPages }))} />
          </div>
        </Reveal>
      </div>
      <div className="p" style={{ fontSize: 17, marginTop: 14 }}>
        H2 pages were {HW.scan.h2OverH1}× H1, but that partly reflects a new busy device (Hackensack Medical Center, from 12 Oct) and missing H1 history for Managers office. December is partial.
      </div>
    </Slide>
  );
}

/* ============================================================== HEATMAP */
export function HwHeatmap() {
  const { P } = useReport();
  const max = Math.max(...HW.devices.flatMap((d) => d.pages.map((p) => p ?? 0)));
  const sc = statusColor(P);
  return (
    <Slide section="03" sectionLabel="Hardware · Scan to Cloud" title={<>Device <em>activity map</em></>}
      lede="Pages by device and month. N/A indicates missing log data.">
      <Reveal>
        <div className="panel" style={{ height: 768, padding: '22px 30px' }}>
          <div className="row" style={{ paddingLeft: 340, paddingRight: 150, marginBottom: 6 }}>
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m) => (
              <div key={m} className="label" style={{ flex: 1, textAlign: 'center', fontSize: 14 }}>{m}</div>
            ))}
          </div>
          <div className="col" style={{ gap: 4 }}>
            {HW.devices.map((d) => (
              <div key={d.serial} className="row" style={{ alignItems: 'center', height: 34 }}>
                <div className="row" style={{ width: 340, alignItems: 'center', gap: 12, paddingRight: 14 }}>
                  <span className="dot" style={{ background: sc[d.status], width: 9, height: 9 }} />
                  <span style={{ fontSize: 19, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.location}</span>
                </div>
                <div className="row" style={{ flex: 1, gap: 4 }}>
                  {d.pages.map((p, i) => (
                    <div key={i} style={{ flex: 1, height: 32, borderRadius: 5, position: 'relative', overflow: 'hidden', background: 'var(--panel2)' }}>
                      {p === null ? <span className="r26-heat-missing">N/A</span> : null}
                      {p ? <div style={{ position: 'absolute', inset: 0, background: P.blue, opacity: 0.18 + 0.82 * Math.sqrt(p / max) }} /> : null}
                      {p && p / max > 0.28 ? <span className="mono" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: '#fff' }}>{p}</span> : null}
                    </div>
                  ))}
                </div>
                <div className="mono" style={{ width: 150, textAlign: 'right', fontSize: 20 }}>{fmt(d.totalPages)}</div>
              </div>
            ))}
          </div>
          <div className="row" style={{ gap: 26, marginTop: 18, fontSize: 16, alignItems: 'center' }}>
            <span className="label">Intensity</span>
            <div className="row" style={{ gap: 6 }} aria-hidden="true">
              {[0, 0.35, 0.65, 1].map((opacity) => <span key={opacity} style={{ width: 26, height: 14, background: P.blue, opacity: Math.max(opacity, 0.08) }} />)}
            </div>
            <span className="muted">0 to {max} pages</span>
          </div>
        </div>
      </Reveal>
    </Slide>
  );
}

/* ================================================================ EMAIL */
export function HwEmail() {
  const { P } = useReport();
  const E = HW.email;
  const parts = [
    { l: 'Printed', v: E.printed, c: P.mint },
    { l: 'Expired after 72h', v: E.expired, c: P.rose },
    { l: 'Cancelled', v: E.cancelled, c: P.gold },
    { l: 'Error', v: E.error, c: P.violet },
    { l: 'In progress', v: E.inProgress, c: P.cyan },
  ];
  const exp = HW.devices.filter((d) => d.emailExpired > 0).sort((a, b) => b.emailExpired - a.emailExpired);
  return (
    <Slide section="03" sectionLabel="Hardware · Email Print" title="Email Print outcomes"
      lede="7 Oct to 7 Dec 2026 · Jobs expire after 72 hours.">
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ width: 600 }}>
          <div className="panel" style={{ height: 768 }}>
            <div className="label">{E.received} jobs received</div>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '26px 0 28px' }}>
              <Donut size={300} thickness={44} gap={3} segments={parts.map((p) => ({ value: p.v, color: p.c }))}>
                <div className="big" style={{ fontSize: 96 }}>{E.printedPct.toFixed(0)}%</div>
                <div className="label">printed</div>
              </Donut>
            </div>
            <Legend items={parts.map((p) => ({ color: p.c, label: p.l, value: p.v }))} />
          </div>
        </Reveal>
        <Reveal delay={0.2} style={{ width: 600 }}>
          <div className="panel" style={{ height: 768 }}>
            <div className="label" style={{ marginBottom: 26 }}>Expired jobs by device</div>
            <HBarList labelW={250} valueW={60} gap={24} barH={14} fontSize={20} color={P.rose}
              items={exp.map((d) => ({ label: d.location, sub: `${d.emailExpired} of ${d.emailReceived} jobs`, value: d.emailExpired }))} />
          </div>
        </Reveal>
        <div className="col" style={{ flex: 1, gap: 24 }}>
          <Reveal delay={0.3}>
            <div className="panel" style={{ height: 372 }}>
              <div className="label gold">Reading the pattern</div>
              <p className="p" style={{ marginTop: 14, fontSize: 21 }}>
                <b>{E.expiredPct.toFixed(0)}%</b> of jobs expired unprinted. Oxford Office alone lost 47 of 55. That suggests printers that were offline or asleep when jobs arrived.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="panel" style={{ height: 372 }}>
              <div className="label">Zero printed</div>
              <p className="p" style={{ marginTop: 14, fontSize: 21 }}>
                Union City office and the Hackensack back office printer printed <b>none</b> of their email jobs (7 of 8 and 6 of 7 expired).
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ============================================================= WATCHLIST */
export function HwWatchlist() {
  const heavy = HW.devices.filter((d) => d.emailExpired >= 6).sort((a, b) => b.emailExpired - a.emailExpired);
  const quiet = HW.devices.filter((d) => d.status === 'quiet');
  const dormant = HW.devices.filter((d) => d.status === 'dormant');
  const dom = HW.devices.find((d) => /Domingo/.test(d.location));
  const Card = ({ k, tone, children, delay }: { k: string; tone: string; children: ReactNode; delay: number }) => (
    <Reveal delay={delay}>
      <div className="panel" style={{ height: '100%' }}>
        <span className={`tag ${tone}`}>{k}</span>
        <div className="col" style={{ gap: 9, marginTop: 16 }}>{children}</div>
      </div>
    </Reveal>
  );
  const Line = ({ a, b }: { a: ReactNode; b: ReactNode }) => (
    <div className="row" style={{ justifyContent: 'space-between', gap: 16, fontSize: 20, paddingBottom: 7 }}>
      <span>{a}</span><b className="mono" style={{ fontSize: 19, textAlign: 'right' }}>{b}</b>
    </div>
  );
  return (
    <Slide section="03" sectionLabel="Hardware · Epson Connect" title="Printer maintenance priorities"
      lede="On-site checks for Q1 2027.">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1.12fr 0.88fr', gap: 24, height: 768 }}>
        <Card k="Email jobs going unprinted" tone="rose" delay={0.1}>
          {heavy.map((d) => <Line key={d.serial} a={d.location} b={`${d.emailExpired}/${d.emailReceived} expired`} />)}
          <p className="p" style={{ fontSize: 17 }}>Check power-save, Wi-Fi and Epson Connect registration on each.</p>
        </Card>
        <Card k="Scanning went quiet" tone="gold" delay={0.2}>
          {quiet.map((d) => <Line key={d.serial} a={d.location} b={`last scan ${d.lastActive}`} />)}
          {dom ? <Line a={dom.location} b="no scans yet" /> : null}
          <p className="p" style={{ fontSize: 18 }}>Union City’s new printer may still need its Scan to Cloud destinations set up.</p>
        </Card>
        <Card k="No Epson activity in 2026" tone="blue" delay={0.3}>
          {dormant.map((d) => <Line key={d.serial} a={`${d.location} · ${d.model}`} b="none logged" />)}
          <p className="p" style={{ fontSize: 18 }}>Confirm whether to redeploy, repurpose or retire. Local printing is not logged, so “none” is not proof of non-use.</p>
        </Card>
        <Card k="Housekeeping" tone="mint" delay={0.4}>
          <Line a="Scan log depth" b="latest 200 / device" />
          <Line a="Email Print log starts" b="7 Oct 2026" />
          <Line a="Time zone of dates" b="Pacific" />
          <p className="p" style={{ fontSize: 18 }}>Export the Epson logs monthly so history is not lost to the 200-entry limit.</p>
        </Card>
      </div>
    </Slide>
  );
}

const TABLETS = [
  { location: 'Hackensack', assigned: 47, distributed: 27, pending: 0, rate: 57.45, color: '#184892' },
  { location: 'Glen Gardner', assigned: 6, distributed: 5, pending: 0, rate: 83.33, color: '#12a37c' },
  { location: 'Union City', assigned: 13, distributed: 10, pending: 10, rate: 76.92, color: '#cb3f3e' },
  { location: 'Oxford', assigned: 7, distributed: 2, pending: 0, rate: 28.57, color: '#f1b022' },
];
const TABLET_TOTAL = TABLETS.reduce((total, { assigned }) => total + assigned, 0);
const TABLET_DISTRIBUTED = TABLETS.reduce((total, { distributed }) => total + distributed, 0);
const TABLET_PENDING = TABLETS.reduce((total, { pending }) => total + pending, 0);
const TABLET_RATE = (100 * TABLET_DISTRIBUTED / TABLET_TOTAL).toFixed(2);

export function HwTablets() {
  return (
    <Slide section="03" sectionLabel="Hardware" title="Tablets" lede={`${TABLET_DISTRIBUTED} of ${TABLET_TOTAL} distributed across four FCCS centers.`}>
      <div className="r26-tablet-layout">
        <Reveal>
          <div className="r26-tablet-distribution">
            {TABLETS.map(({ location, assigned, distributed, pending, rate, color }) => (
              <section key={location} className="r26-tablet-location" style={{ backgroundColor: color }}>
                <h3>{location}</h3>
                <strong>{assigned}</strong>
                <div>{`${distributed} distributed · ${pending} reported pending`}</div>
                <b>{`Distribution rate · ${rate.toFixed(2)}%`}</b>
                <div className="r26-ops-meter" aria-hidden="true"><span style={{ width: `${rate}%` }} /></div>
              </section>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <section className="panel r26-tablet-summary">
            <ReportBars title="Distribution by location" max={50} series={['Distributed', 'Not recorded as distributed']}
              rows={TABLETS.map(({ location, assigned, distributed }) => ({ label: location, values: [distributed, assigned - distributed] }))} />
            <div>
              <h3 className="h3">Overall distribution</h3>
              <strong className="big">{`${TABLET_RATE}%`}</strong>
              <p className="p">{`${TABLET_DISTRIBUTED} recorded as distributed · ${TABLET_TOTAL - TABLET_DISTRIBUTED} not recorded as distributed (39.73%) · ${TABLET_PENDING} reported pending.`}</p>
              <p className="r26-ops-note">Tablets are allocated to mentors for digital reporting and daily work. The source records 10 pending at Union City alongside 13 total and 10 distributed. This does not reconcile. Reported pending is separate from undistributed inventory.</p>
            </div>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ============================================================ LEADERBOARD */
export function Leaderboard() {
  const peak = LN.peakDay;
  const sharp = [...LN.queries.brand].filter((q) => q.impressions >= 20).sort((a, b) => b.ctr - a.ctr)[0];
  const busiest = HW.devices[0];
  const home = FC.topPages[0];
  const items: { icon: ReactNode; k: string; big: string; line: string }[] = [
    { icon: <Trophy size={34} />, k: 'Best search day · La Necar', big: `${peak.c} clicks`, line: `${peak.d}, the single biggest day of the year` },
    { icon: <Crown size={34} />, k: 'Sharpest query', big: `${sharp.ctr}% CTR`, line: `“${sharp.q}” on ${sharp.impressions} impressions` },
    { icon: <Medal size={34} />, k: 'Most-read page · FCCS', big: fmt(home.views), line: 'views on the home page, ' + FC.homeSharePct + '% of all traffic' },
    { icon: <Zap size={34} />, k: 'Most reliable · Scan to Cloud', big: `${HW.scan.successPct}%`, line: `${fmt(HW.scan.completed)} of ${fmt(HW.scan.jobs)} jobs completed` },
    { icon: <Printer size={34} />, k: 'Busiest scanner', big: fmt(busiest.totalPages), line: `pages: ${busiest.location} (Jul–Oct only)` },
    { icon: <Sparkles size={34} />, k: 'Surprise referrer', big: `${FC.aiSessions}`, line: 'sessions sent to FCCS by ChatGPT' },
  ];
  return (
    <Slide section="03" sectionLabel="Interlude" title={<>The 2026 <em>leaderboard</em></>}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: '1fr 1fr', gap: 24, height: 768 }}>
        {items.map((it, i) => (
          <Reveal key={it.k} delay={0.08 + i * 0.09}>
            <div className="panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="label">{it.k}</div>
                <div className="r26-leaderboard-icon" aria-hidden="true">{it.icon}</div>
              </div>
              <div className="big" style={{ fontSize: 76, marginTop: 'auto' }}>{it.big}</div>
              <p className="p" style={{ fontSize: 21, marginTop: 12 }}>{it.line}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}

/* eslint-disable @typescript-eslint/no-explicit-any -- Recharts custom shape/tooltip props are untyped */
import { useId, useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import {
  Area, AreaChart, Bar, BarChart, Cell, ComposedChart, Line, ReferenceArea, ResponsiveContainer, Scatter, ScatterChart, Tooltip, Treemap, XAxis, YAxis,
} from 'recharts';
import { ChartTip, Donut, Foot, HBarList, Kpi, Legend, Reveal, Slide, useSlideMeta } from '../components/kit';
import { FC, LN, MONTH_SHORT } from '../data';
import { fmt, useReport } from '../theme';

const axisText = (P: { ink3: string }) => ({ fill: P.ink3, fontSize: 15, fontFamily: "Verdana, sans-serif" });
const monthTicks = (rows: { d: string }[]) => rows.filter((r, i) => i === 0 || r.d.endsWith('-01')).map((r) => r.d);

function WebsitePreview({ brand, alt }: { brand: 'fccs' | 'lanecar'; alt: string }) {
  const { index, total } = useSlideMeta();
  return (
    <div className="r26-slide r26-website-preview">
      <Reveal className="r26-website-frame" y={0}>
        <img src={`/images/report-2026-${brand}-website.webp`} alt={alt} />
      </Reveal>
      <Foot index={index} total={total} />
    </div>
  );
}

export const FcWebsite = () => <WebsitePreview brand="fccs" alt="FCCS website section on independent and inclusive living" />;
export const LnWebsite = () => <WebsitePreview brand="lanecar" alt="La Necar website showing its accessible vehicles, client testimonials and help center" />;

/* ===================================================== LA NECAR · SEARCH */
export function LnSearch() {
  const { P, exporting } = useReport();
  const full = LN.monthly.filter((m) => !m.partial);
  const maxM = Math.max(...full.map((m) => m.clicks));
  const peaks = full.filter((m) => m.clicks === maxM).map((m) => m.label).join(' & ');
  return (
    <Slide section="01" sectionLabel="Websites · La Necar" title="Search visibility" logos={['lanecar']} branded
      lede={`Google Web Search · ${LN.period.start} to ${LN.period.end}.`}>
      <div className="row" style={{ gap: 24 }}>
        <div style={{ flex: 1 }}><Kpi label="Clicks" value={LN.totals.clicks} sub={`Peak: ${peaks} (${maxM} each)`} size={104} /></div>
        <div style={{ flex: 1 }}><Kpi label="Impressions" value={LN.totals.impressions} delay={0.1} sub="Times the site appeared in results" size={104} /></div>
        <div style={{ flex: 1 }}><Kpi label="Click-through rate" value={LN.totals.ctr} decimals={1} suffix="%" delay={0.2} sub="Clicks ÷ impressions" size={104} /></div>
        <div style={{ flex: 1 }}><Kpi label="Average position" value={LN.totals.position} decimals={1} delay={0.3} sub="Impression-weighted" size={104} /></div>
      </div>
      <div className="row" style={{ gap: 24, marginTop: 24 }}>
        <Reveal delay={0.4} style={{ width: 1090 }}>
          <div className="panel" style={{ height: 530, padding: '24px 28px' }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div className="label">Daily activity · 7-day average</div>
              <div className="row" style={{ gap: 22, fontSize: 18 }}>
                <span className="row" style={{ gap: 8, alignItems: 'center' }}><span className="dot" style={{ background: P.blue }} />Impressions</span>
                <span className="row" style={{ gap: 8, alignItems: 'center' }}><span className="dot" style={{ background: P.gold }} />Clicks</span>
              </div>
            </div>
            <ComposedChart width={1030} height={446} data={LN.daily} margin={{ top: 22, right: 6, left: -14, bottom: 0 }}>


              <XAxis dataKey="d" ticks={monthTicks(LN.daily)} tickFormatter={(d: string) => MONTH_SHORT[Number(d.slice(5, 7)) - 1]} tick={axisText(P)} axisLine={false} tickLine={false} />
              <YAxis yAxisId="l" tick={axisText(P)} axisLine={false} tickLine={false} width={50} />
              <YAxis yAxisId="r" orientation="right" tick={{ ...axisText(P), fill: P.goldInk }} axisLine={false} tickLine={false} width={40} />
              <Tooltip content={<ChartTip />} />
              <Area yAxisId="l" type="monotone" dataKey="i7" name="Impressions" stroke={P.blue} strokeWidth={2.5} fill={P.blue} fillOpacity={0.24} isAnimationActive={!exporting} />
              <Line yAxisId="r" type="monotone" dataKey="c7" name="Clicks" stroke={P.gold} strokeWidth={3.5} dot={false} isAnimationActive={!exporting} />
            </ComposedChart>
          </div>
        </Reveal>
        <Reveal delay={0.5} style={{ flex: 1 }}>
          <div className="panel" style={{ height: 530, padding: '24px 28px' }}>
            <div className="label">Clicks by month</div>
            <BarChart width={520} height={295} data={LN.monthly} margin={{ top: 20, right: 0, left: -26, bottom: 0 }}>

              <XAxis dataKey="label" tick={axisText(P)} axisLine={false} tickLine={false} />
              <YAxis tick={axisText(P)} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTip />} cursor={{ fill: P.track }} />
              <Bar dataKey="clicks" name="Clicks" radius={[6, 6, 0, 0]} isAnimationActive={!exporting}>
                {LN.monthly.map((m, i) => <Cell key={i} fill={m.partial ? P.blueSoft : P.blue} />)}
              </Bar>
            </BarChart>
            <div className="row" style={{ gap: 24, marginTop: 10 }}>
              <div><div className="label">H1</div><div className="big" style={{ fontSize: 56 }}>{LN.halves.first.clicks}</div></div>
              <div style={{ alignSelf: 'center', fontSize: 36, color: 'var(--ink3)' }}>→</div>
              <div><div className="label">H2</div><div className="big" style={{ fontSize: 56 }}>{LN.halves.second.clicks}</div></div>
              <div className="down" style={{ alignSelf: 'flex-end', fontSize: 28, fontWeight: 600, paddingBottom: 6 }}>{LN.halves.clicksChangePct}%</div>
            </div>
            <div className="p" style={{ fontSize: 17, marginTop: 6 }}>Dec 2025 and Dec 2026 are partial months.</div>
          </div>
        </Reveal>
      </div>
    </Slide>
  );
}

/* =================================================== LA NECAR · AUDIENCE */
export function LnAudience() {
  const { P } = useReport();
  const regColors = [P.blue, P.gold, P.mint, P.cyan, P.violet, P.rose];
  const dev = LN.devices;
  const west = LN.regions.find((r) => r.name === 'West Africa')!;
  const total = LN.totals.clicks;
  return (
    <Slide section="01" sectionLabel="Websites · La Necar" title={<>Who finds <em>us</em></>} logos={['lanecar']}
      lede={`${LN.totals.countriesWithImpressions} countries saw results · ${LN.totals.countriesWithClicks} recorded clicks.`}>
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ width: 690 }}>
          <div className="panel" style={{ height: 768 }}>
            <div className="label" style={{ marginBottom: 26 }}>Top countries by clicks</div>
            <HBarList labelW={260} valueW={80} gap={24} barH={16} fontSize={22}
              items={LN.topCountries.map((c) => ({ label: c.name, sub: `${fmt(c.impressions)} impr · ${c.ctr.toFixed(1)}% CTR`, value: c.clicks }))} />
          </div>
        </Reveal>
        <Reveal delay={0.15} style={{ width: 480 }}>
          <div className="panel" style={{ height: 768 }}>
            <div className="label">Click share by region</div>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '26px 0 28px' }}>
              <Donut size={290} thickness={42} gap={3} segments={LN.regions.map((r, i) => ({ value: r.clicks, color: regColors[i % regColors.length] }))}>
                <div className="big" style={{ fontSize: 80 }}>{fmt(total)}</div>
                <div className="label">clicks</div>
              </Donut>
            </div>
            <Legend items={LN.regions.slice(0, 5).map((r, i) => ({ color: regColors[i], label: r.name, value: `${r.clickShare}%` }))} />
          </div>
        </Reveal>
        <div className="col" style={{ flex: 1, gap: 24 }}>
          <Reveal delay={0.3}>
            <div className="panel" style={{ height: 386 }}>
              <div className="label">Search performance by device</div>
              <div className="col" style={{ gap: 16, marginTop: 20 }}>
                {dev.map((d, i) => (
                  <div key={d.name}>
                    <div className="row" style={{ justifyContent: 'space-between', fontSize: 22 }}>
                      <span>{d.name}</span><span className="mono">{d.clicks} · {((d.clicks / total) * 100).toFixed(0)}%</span>
                    </div>
                    <div style={{ height: 12, borderRadius: 8, background: 'var(--panel2)', marginTop: 8 }}>
                      <div style={{ width: `${(d.clicks / total) * 100}%`, height: '100%', borderRadius: 8, background: [P.blue, P.gold, P.mint][i] }} />
                    </div>
                    <p className="p" style={{ fontSize: 16, marginTop: 6 }}>{fmt(d.impressions)} impressions · {d.ctr}% CTR · {fmt(d.position, 1)} avg. position</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="panel" style={{ height: 358 }}>
              <div className="label gold">Signal</div>
              <div className="h3" style={{ marginTop: 14, fontSize: 44 }}>West Africa clicks at <em className="gold">{(LN.westAfricaCtr / LN.usCtr).toFixed(1)}×</em> the U.S. rate</div>
              <p className="p" style={{ marginTop: 14, fontSize: 20 }}>
                {west.imprShare}% of impressions but {west.clickShare}% of clicks ({LN.westAfricaCtr}% CTR for Ghana and Nigeria vs {LN.usCtr}% in the U.S.). Likely navigational brand searches.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ================================================ LA NECAR · PAGES/QUERIES */
export function LnPages() {
  const { P } = useReport();
  const q = LN.queries;
  const itemized = q.listedClicks;
  return (
    <Slide section="01" sectionLabel="Websites · La Necar" title={<>Pages &amp; <em>queries</em></>} logos={['lanecar']}
      lede={`${LN.pageUrlEntries} URL entries grouped into ${LN.pages.length} pages.`}>
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ width: 960 }}>
          <div className="panel" style={{ height: 768 }}>
            <div className="label" style={{ marginBottom: 14 }}>Top pages</div>
            <table className="tbl r26-web-pages">
              <thead><tr><th>Page</th><th>Clicks</th><th>Impr.</th><th>CTR</th><th>Pos.</th></tr></thead>
              <tbody>
                {LN.pages.slice(0, 11).map((p) => (
                  <tr key={p.path}>
                    <td style={{ fontWeight: 600 }}>{p.label}</td>
                    <td className="mono">{p.clicks}</td>
                    <td className="mono">{fmt(p.impressions)}</td>
                    <td className="mono" style={{ color: p.ctr >= 5 ? P.mint : p.ctr < 3 && p.position <= 5 ? P.rose : P.ink }}>{p.ctr.toFixed(1)}%</td>
                    <td className="mono">{p.position.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p" style={{ fontSize: 17, marginTop: 12 }}>Red CTR = ranks in the top 5 but converts under 3%.</div>
          </div>
        </Reveal>
        <div className="col" style={{ flex: 1, gap: 24 }}>
          <Reveal delay={0.2}>
            <div className="panel" style={{ height: 430 }}>
              <div className="label gold">Brand queries</div>
              <div className="row" style={{ alignItems: 'baseline', gap: 16, marginTop: 8 }}>
                <div className="big" style={{ fontSize: 84 }}>{q.brandClicks}</div>
                <div className="p">clicks · {((q.brandClicks / LN.totals.clicks) * 100).toFixed(1)}% of all</div>
              </div>
              <table className="tbl" style={{ marginTop: 14, fontSize: 19 }}>
                <tbody>
                  {q.brand.slice(0, 4).map((b) => (
                    <tr key={b.q}><td>{b.q}</td><td className="mono">{b.clicks}</td><td className="mono">{b.ctr.toFixed(1)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="panel" style={{ height: 314 }}>
              <div className="label">What Google does not show</div>
              <p className="p" style={{ marginTop: 14 }}>
                Only <b>{itemized}</b> of <b>{LN.totals.clicks}</b> clicks are tied to an itemized query. The other {LN.totals.clicks - itemized} ({(((LN.totals.clicks - itemized) / LN.totals.clicks) * 100).toFixed(0)}%) are privacy-filtered, so non-brand demand is under-reported here.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

export function LnDemand() {
  const { P } = useReport();
  const groups = LN.pageGroups;
  const queryShare = fmt(LN.queries.listedClicks / LN.totals.clicks * 100, 1);
  return (
    <Slide section="01" sectionLabel="Websites · La Necar" title="Search demand by page group" logos={['lanecar']}
      lede={`${fmt(LN.pageTotals.impressions)} page impressions across ${LN.pages.length} URLs.`}>
      <div className="r26-demand-grid">
        <Reveal>
          <section className="panel r26-demand-panel">
            <h3 className="h3">Visibility by page group</h3>
            <div className="r26-demand-bars">
              <HBarList labelW={266} valueW={83} gap={26} barH={18} fontSize={23} color={P.blue}
                items={groups.map((group) => ({
                  label: group.label,
                  value: group.impressions,
                  sub: `${fmt(group.clicks)} clicks · ${fmt(group.clicks / group.impressions * 100, 1)}% CTR`,
                }))} />
            </div>
            <p className="p r26-chart-note">Page-level counts. Property-wide search totals use a different aggregation.</p>
          </section>
        </Reveal>
        <Reveal delay={0.15}>
          <section className="panel r26-demand-panel">
            <h3 className="h3">Service-related search terms</h3>
            <table className="tbl r26-demand-table">
              <thead><tr><th>Search term</th><th>Impressions</th><th>Clicks</th><th>Position</th></tr></thead>
              <tbody>{LN.queries.topServiceQueries.map((query) => (
                <tr key={query.q}><td>{query.q}</td><td>{fmt(query.impressions)}</td><td>{fmt(query.clicks)}</td><td>{fmt(query.position, 1)}</td></tr>
              ))}</tbody>
            </table>
            <div className="r26-demand-coverage">
              <div className="label">Query coverage</div>
              <p className="p">{fmt(LN.queries.listedClicks)} clicks appear in the query export, covering {queryShare}% of the property total. All listed clicks came from brand terms.</p>
            </div>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ================================================= LA NECAR · OPPORTUNITY */
const LABEL_POS: Record<string, 'above' | 'left' | 'right'> = {
  '/about': 'above', '/reviews': 'left', '/customized-solutions': 'above',
};
function Bubble(props: any) {
  const { cx, cy, payload } = props;
  const { P } = useReport();
  const r = Math.max(8, Math.sqrt(payload.impressions) * 0.85);
  const bad = payload.position <= 5 && payload.ctr < 3;
  const col = bad ? P.rose : P.blue;
  const label = payload.impressions >= 300 || payload.clicks >= 40;
  const pos = LABEL_POS[payload.path] ?? 'right';
  const tx = pos === 'above' ? cx : pos === 'left' ? cx - r - 8 : cx + r + 8;
  const ty = pos === 'above' ? cy - r - 10 : cy + 6;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={col} fillOpacity={0.35} stroke={col} strokeWidth={2} />
      {label ? <text x={tx} y={ty} fontSize={16} textAnchor={pos === 'above' ? 'middle' : pos === 'left' ? 'end' : 'start'} fill={P.ink} fontFamily="Verdana, sans-serif">{payload.label}</text> : null}
    </g>
  );
}

export function LnOpportunity() {
  const { P, exporting } = useReport();
  const home = LN.pages.find((p) => p.path === '/')!;
  const pts = LN.pages.filter((p) => p.impressions >= 150 && p.position <= 16 && p.path !== '/').map((p) => ({ ...p }));
  const yMax = Math.max(6, Math.ceil(Math.max(...pts.map((p) => p.ctr))));
  const under = LN.underperformers;
  const sc = LN.pages.filter((p) => p.path === '/springlogistics' || p.path === '/summer-logistics');
  const ghost = sc.reduce((s, p) => s + p.impressions, 0);
  const ghostClicks = sc.reduce((s, p) => s + p.clicks, 0);
  const top = LN.queries.topNonBrandByImpressions;
  const pharma = top.find((t) => /affordable secure pharmaceutical/.test(t.q));
  return (
    <Slide section="01" sectionLabel="Websites · La Necar" title={<>Where the <em>upside</em> is</>} logos={['lanecar']}
      lede="High-ranking pages with low click-through rates.">
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ width: 1060 }}>
          <div className="panel" style={{ height: 768, padding: '24px 28px' }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div className="label">Position vs CTR · bubble = impressions</div>
              <div className="row" style={{ gap: 20, fontSize: 17 }}>
                <span className="row" style={{ gap: 8, alignItems: 'center' }}><span className="dot" style={{ background: P.rose }} />Under-performing</span>
                <span className="row" style={{ gap: 8, alignItems: 'center' }}><span className="dot" style={{ background: P.blue }} />Other pages</span>
              </div>
            </div>
            <ScatterChart width={1000} height={648} margin={{ top: 20, right: 150, left: 0, bottom: 20 }}>

              <XAxis type="number" dataKey="position" name="Position" domain={[0, 16]} ticks={[0, 2, 4, 6, 8, 10, 12, 14, 16]} tick={axisText(P)} axisLine={false} tickLine={false} label={{ value: 'Average position (lower is better)', position: 'insideBottom', offset: -8, fill: P.ink3, fontSize: 15 }} />
              <YAxis type="number" dataKey="ctr" name="CTR %" domain={[0, yMax]} tick={axisText(P)} axisLine={false} tickLine={false} unit="%" />
              <ReferenceArea x1={0} x2={5} y1={0} y2={3} fill={P.rose} fillOpacity={0.14} />
              <Tooltip content={<ChartTip />} cursor={false} />
              <Scatter data={pts} shape={<Bubble />} isAnimationActive={!exporting} />
            </ScatterChart>
            <div className="p" style={{ fontSize: 16 }}>
              Home ({home.ctr.toFixed(1)}% CTR, position {home.position.toFixed(1)}, {fmt(home.impressions)} impressions) is off-scale and omitted. Pages beyond position 16 are not shown.
            </div>
          </div>
        </Reveal>
        <div className="col" style={{ flex: 1, gap: 20 }}>
          <Reveal delay={0.2}>
            <div className="panel" style={{ height: 344 }}>
              <div className="label gold">Snippet scenario</div>
              <div className="big" style={{ fontSize: 96, marginTop: 8 }}>+{LN.upliftClicks}</div>
              <p className="p" style={{ fontSize: 20, marginTop: 8 }}>
                clicks (+{LN.upliftPct}%) if {under.length} top-5 pages reached a 5% CTR: {under.map((u) => u.label).join(', ')}. Illustrative, not a forecast.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="panel" style={{ height: 192 }}>
              <div className="label">Ranked, never clicked</div>
              <p className="p" style={{ marginTop: 10, fontSize: 20 }}>
                {pharma ? <>“{pharma.q}”: {pharma.impressions} impressions at position {pharma.position}, <b>0 clicks</b>.</> : null}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="panel" style={{ height: 192 }}>
              <div className="label">Seasonal pages</div>
              <p className="p" style={{ marginTop: 10, fontSize: 20 }}>
                Spring and Summer Logistics pages: <b>{ghost}</b> impressions, <b>{ghostClicks}</b> clicks. Refresh or retire.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ====================================================== FCCS · OVERVIEW */
export function FcOverview() {
  const { P, exporting } = useReport();
  const T = FC.totals;
  const jan1 = Date.UTC(2026, 0, 1);
  const weekly = FC.weekly.map((w) => {
    const d = new Date(jan1 + (w.w - 1) * 7 * 86400000);
    return { ...w, d: d.toISOString().slice(0, 10), name: `Week of ${d.toISOString().slice(5, 10)}` };
  });
  const ticks = weekly.filter((w, i) => i === 0 || Number(w.d.slice(8, 10)) <= 7).map((w) => w.d);
  return (
    <Slide section="01" sectionLabel="Websites · FCCS" title="Audience and engagement" logos={['fccs']} branded
      lede={`Google Analytics 4, ${FC.period.start.replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3')} to ${FC.period.end.replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3')}.`}>
      <div className="row" style={{ gap: 24 }}>
        <div style={{ flex: 1 }}><Kpi label="Active users" value={T.activeUsers} sub={`${fmt(T.sessions)} sessions`} size={104} /></div>
        <div style={{ flex: 1 }}><Kpi label="New users" value={T.newUsers} delay={0.1} sub={`${((T.newUsers / T.activeUsers) * 100).toFixed(0)}% of active users`} size={104} /></div>
        <div style={{ flex: 1 }}><Kpi label="Engagement / user" value={T.engagementSeconds} suffix="s" delay={0.2} sub="Average active time" size={104} /></div>
        <div style={{ flex: 1 }}><Kpi label="Events" value={T.events} delay={0.3} sub={`${fmt(T.views)} page views`} size={104} /></div>
      </div>
      <div className="row" style={{ gap: 24, marginTop: 24 }}>
        <Reveal delay={0.4} style={{ width: 1150 }}>
          <div className="panel" style={{ height: 530, padding: '24px 28px' }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div className="label">Weekly users · new vs returning</div>
              <div className="row" style={{ gap: 22, fontSize: 18 }}>
                <span className="row" style={{ gap: 8, alignItems: 'center' }}><span className="dot" style={{ background: P.blue }} />New</span>
                <span className="row" style={{ gap: 8, alignItems: 'center' }}><span className="dot" style={{ background: P.mint }} />Returning</span>
              </div>
            </div>
            <AreaChart width={1090} height={446} data={weekly} margin={{ top: 22, right: 6, left: -10, bottom: 0 }}>

              <XAxis dataKey="d" ticks={ticks} tickFormatter={(d: string) => MONTH_SHORT[Number(d.slice(5, 7)) - 1]} tick={axisText(P)} axisLine={false} tickLine={false} />
              <YAxis tick={axisText(P)} axisLine={false} tickLine={false} width={50} />
              <Tooltip content={<ChartTip />} />
              <Area type="monotone" dataKey="n" name="New" stackId="1" stroke={P.blue} fill={P.blue} fillOpacity={0.55} strokeWidth={2} isAnimationActive={!exporting} />
              <Area type="monotone" dataKey="r" name="Returning" stackId="1" stroke={P.mint} fill={P.mint} fillOpacity={0.6} strokeWidth={2} isAnimationActive={!exporting} />
            </AreaChart>
          </div>
        </Reveal>
        <Reveal delay={0.5} style={{ flex: 1 }}>
          <div className="panel" style={{ height: 530, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="label" style={{ alignSelf: 'flex-start' }}>Returning visitors</div>
            <div style={{ marginTop: 22 }}>
              <Donut size={230} thickness={32} total={100} segments={[{ value: T.returningPct, color: P.mint }]}>
                <div className="big" style={{ fontSize: 66 }}>{T.returningPct}%</div>
              </Donut>
            </div>
            <p className="p" style={{ fontSize: 19, marginTop: 22, textAlign: 'center' }}>
              {fmt(T.returningUsers)} returning users. Peak day {FC.peakDay.date}: {FC.peakDay.new + FC.peakDay.returning} users.
            </p>
          </div>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ==================================================== FCCS · ACQUISITION */
export function FcAcquisition() {
  const { P } = useReport();
  const chCol: Record<string, string> = { Direct: P.blue, 'Organic search': P.gold, Email: P.mint, Social: P.cyan, 'AI assistants': P.violet, 'Referral & other': P.ink3 };
  const email = FC.channels.find((c) => c.name === 'Email');
  const direct = FC.channels.find((c) => c.name === 'Direct');
  return (
    <Slide section="01" sectionLabel="Websites · FCCS" title={<>How people <em>arrive</em></>} logos={['fccs']}
      lede={`${fmt(FC.totals.sessions)} sessions by source and medium.`}>
      <div className="r26-acquisition-grid">
        <Reveal>
          <div className="panel" style={{ height: 768 }}>
            <div className="label">Sessions by channel</div>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '24px 0' }}>
              <Donut size={290} thickness={42} gap={3} segments={FC.channels.map((c) => ({ value: c.sessions, color: chCol[c.name] }))}>
                <div className="big" style={{ fontSize: 72 }}>{fmt(FC.totals.sessions)}</div>
                <div className="label">sessions</div>
              </Donut>
            </div>
            <Legend items={FC.channels.map((c) => ({ color: chCol[c.name], label: c.name, value: `${fmt(c.sessions)} · ${c.share}%` }))} />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="panel" style={{ height: 768 }}>
            <div className="label" style={{ marginBottom: 26 }}>Top sources · sessions</div>
            <HBarList labelW={265} valueW={76} gap={26} barH={14} fontSize={19} color={P.gold}
              items={FC.sessionsBySource.map((s) => ({ label: s.name, value: s.sessions }))} />
          </div>
        </Reveal>
        <div className="r26-acquisition-notes">
          <Reveal delay={0.3}>
            <div className="panel" style={{ height: '100%' }}>
              <div className="label gold">ChatGPT referrals</div>
              <div className="big" style={{ fontSize: 110, marginTop: 8 }}>{FC.aiSessions}</div>
              <p className="p" style={{ fontSize: 20, marginTop: 8 }}>sessions attributed to ChatGPT.</p>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="panel" style={{ height: '100%' }}>
              <div className="label">Tracking gap</div>
              <p className="p" style={{ marginTop: 14, fontSize: 20 }}>
                <b>{direct?.share}%</b> of sessions are “direct”, which often means untagged links, QR codes or automated visits. Email (newsletter + Gmail) brought <b>{email ? fmt(email.sessions) : ''}</b> sessions.
              </p>
              <p className="p" style={{ marginTop: 14, fontSize: 20 }}>Tagging every newsletter and QR link would show what really works.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ======================================================== FCCS · CONTENT */
const SHORT: Record<string, string> = {
  'Home & landing': 'Home', 'Programs & services': 'Programs', 'About & team': 'About', 'Careers & staff': 'Careers', 'Contact & forms': 'Contact',
  'System & utility': 'System', Events: 'Events', 'Articles & resources': 'Articles', 'Template leftovers': 'Template',
};
function TreeCell(props: any) {
  const { x, y, width, height, name, size, value, index, colors, depth } = props;
  if (depth === 0) return null;
  const v = size ?? value;
  const full = width > 150 && height > 80 && String(name).length * 13 < width - 30;
  const big = width > 150 && height > 80;
  const mid = !big && width >= 90 && height >= 60;
  const short = SHORT[name] ?? name;
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} shapeRendering="crispEdges" fill={colors[index % colors.length]} fillOpacity={0.88} />
      {big ? (
        <>
          <text x={x + 20} y={y + 38} fill="#ffffff" fontSize={22} fontWeight={600} fontFamily="Verdana, sans-serif">{full ? name : short}</text>
          <text x={x + 20} y={y + 68} fill="#ffffff" fillOpacity={0.85} fontSize={19} fontFamily="Verdana, sans-serif">{fmt(v)} views</text>
        </>
      ) : null}
      {mid ? (
        <>
          <text x={x + 14} y={y + 32} fill="#ffffff" fontSize={18} fontWeight={600} fontFamily="Verdana, sans-serif">{short}</text>
          <text x={x + 14} y={y + 54} fill="#ffffff" fillOpacity={0.85} fontSize={15} fontFamily="Verdana, sans-serif">{fmt(v)}</text>
        </>
      ) : null}
    </g>
  );
}

function ContentTreemap() {
  const { P, exporting } = useReport();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [expanded, setExpanded] = useState(false);
  const colors = [P.blue, '#2f8f83', '#7b4dff', '#0a86c7', '#b3720c', '#4a5aa8', '#a43c63', '#53607f'];
  const data = FC.groups.map((group) => ({ name: group.label, size: group.views }));
  const chart = (width?: number, height?: number) => (
    <Treemap width={width} height={height} data={data} dataKey="size" aspectRatio={1}
      isAnimationActive={false} content={<TreeCell colors={colors} />} />
  );
  return (
    <div className="panel r26-treemap-panel">
      <div className="label">Views by content group</div>
      {!exporting && (
        <button className="r26-treemap-expand" type="button" ref={trigger} aria-label="Expand FCCS content treemap"
          title="Expand treemap" onClick={() => { dialog.current?.showModal(); setExpanded(true); }}>
          <Maximize2 size={24} />
        </button>
      )}
      {chart(870, 660)}
      {!exporting && (
        <dialog ref={dialog} className="r26-dialog" aria-labelledby={titleId}
          onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') { event.preventDefault(); event.currentTarget.close(); }
          }}
          onClose={() => { setExpanded(false); trigger.current?.focus(); }}>
          <div className="r26-dialog-inner">
            <div className="r26-dialog-head">
              <h3 className="h3" id={titleId}>FCCS views by content group</h3>
              <button className="r26-btn icon" type="button" aria-label="Close treemap" autoFocus onClick={() => dialog.current?.close()}><X size={22} /></button>
            </div>
            <div className="r26-dialog-chart">
              {expanded ? <ResponsiveContainer width="100%" height="100%">{chart()}</ResponsiveContainer> : null}
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}

export function FcContent() {
  const { P } = useReport();
  return (
    <Slide section="01" sectionLabel="Websites · FCCS" title={<>What they <em>read</em></>} logos={['fccs']}
      lede={`${fmt(FC.totals.views)} views across ${FC.totals.pageTitles} page titles.`}>
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ width: 920 }}>
          <ContentTreemap />
        </Reveal>
        <Reveal delay={0.2} style={{ flex: 1 }}>
          <div className="panel" style={{ height: 768 }}>
            <div className="label" style={{ marginBottom: 12 }}>Top pages</div>
            <table className="tbl" style={{ fontSize: 19 }}>
              <thead><tr><th>Page</th><th>Views</th><th>Users</th><th>Bounce</th></tr></thead>
              <tbody>
                {FC.topPages.slice(0, 10).map((p) => (
                  <tr key={p.title}>
                    <td style={{ fontWeight: 600, maxWidth: 330, overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.title.length > 34 ? `${p.title.slice(0, 33)}…` : p.title}</td>
                    <td className="mono">{fmt(p.views)}</td>
                    <td className="mono">{fmt(p.users)}</td>
                    <td className="mono" style={{ color: p.bounce >= 50 ? P.rose : P.ink }}>{p.bounce}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="p" style={{ fontSize: 17, marginTop: 14 }}>The home page alone is {FC.homeSharePct}% of all views. Bounce = share of sessions that were not engaged.</p>
          </div>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ====================================================== FCCS · QUALITY */
export function FcQuality() {
  const { P } = useReport();
  const nf = FC.notFound!;
  const eap = FC.highBounce.find((h) => /employee assistance/i.test(h.title));
  const tour = FC.highBounce.find((h) => /tour request/i.test(h.title));
  const cards = [
    { k: '404s', big: fmt(nf.views), sub: `“Page not found” views (${nf.sharePct}% of all), ${nf.bounce}% bounce`, fix: 'Redirect map for old URLs', tone: 'rose' },
    { k: 'Template leftovers', big: String(FC.demoPages.count), sub: 'placeholder pages still live (Samsung, Alcatel, Cart, Walking Shoe…)', fix: 'Unpublish and noindex', tone: 'gold' },
    { k: 'Chat-widget titles', big: fmt(FC.chatTitle.users), sub: '“N new message” logged as a page title, polluting page reports', fix: 'Exclude from reports', tone: 'blue' },
    { k: 'Key events', big: '0', sub: 'conversions configured in GA4, so form and tour requests are invisible', fix: 'Define 4–5 key events', tone: 'mint' },
  ];
  return (
    <Slide section="01" sectionLabel="Websites · FCCS" title={<>Traffic <em>quality</em> &amp; hygiene</>} logos={['fccs']}
      lede="Reporting gaps and site fixes.">
      <div className="row" style={{ gap: 24 }}>
        <Reveal style={{ width: 800 }}>
          <div className="panel" style={{ height: 768 }}>
            <div className="label">Top cities by active users</div>
            <div style={{ marginTop: 22 }}>
              <HBarList labelW={190} valueW={70} gap={14} barH={13} fontSize={21}
                items={FC.cities.slice(0, 10).map((c) => ({ label: c.name, value: c.users, color: P.blue }))} />
            </div>
            <div className="panel" style={{ marginTop: 20, padding: '16px 22px', background: 'var(--panel2)', boxShadow: 'none' }}>
              <p className="p" style={{ fontSize: 19, marginTop: 8 }}>
                Key pages with high bounce rates: {eap ? `Employee Assistance Program ${eap.bounce}%` : ''}{tour ? `, Tour Request Form ${tour.bounce}%` : ''}.
              </p>
            </div>
          </div>
        </Reveal>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 24, height: 768 }}>
          {cards.map((c, i) => (
            <Reveal key={c.k} delay={0.2 + i * 0.1}>
              <div className="panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div className="label">{c.k}</div>
                <div className="big" style={{ fontSize: 96, marginTop: 10 }}>{c.big}</div>
                <p className="p" style={{ fontSize: 19, marginTop: 8 }}>{c.sub}</p>
                <div style={{ marginTop: 'auto' }}><span className={`tag ${c.tone}`}>Fix · {c.fix}</span></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Slide>
  );
}

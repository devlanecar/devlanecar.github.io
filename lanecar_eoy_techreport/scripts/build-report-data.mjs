#!/usr/bin/env node
/**
 * build-report-data.mjs
 * ---------------------------------------------------------------------------
 * Reads the raw 2026 exports in  eoy_2026_techreport/source-data/  and writes
 *   src/report2026/data.generated.ts
 *
 * Run:  npm run data:2026
 *
 * Nothing in the generated file is typed by hand: every figure in the report
 * that comes from an export is computed here, so refreshing the CSVs and
 * re-running this script refreshes the whole report.
 * ---------------------------------------------------------------------------
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { refreshAppUsage } from './build-app-usage.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'eoy_2026_techreport', 'source-data');
const OUT = path.join(ROOT, 'src', 'report2026', 'data.generated.ts');

// ---------- helpers ---------------------------------------------------------
const read = (...p) => fs.readFileSync(path.join(SRC, ...p), 'utf8').replace(/\r\n/g, '\n').replace(/^\uFEFF/, '');

/** Parse CSV records, including quoted commas, escaped quotes and multiline cells. */
function splitCsvRows(text) {
  const rows = [];
  let cells = [];
  let cur = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') q = false;
      else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { cells.push(cur); cur = ''; }
    else if (ch === '\n') { rows.push([...cells, cur]); cells = []; cur = ''; }
    else cur += ch;
  }
  if (q) throw new Error('Unterminated CSV field');
  rows.push([...cells, cur]);
  return rows;
}
const splitCsvLine = (line) => splitCsvRows(line)[0];
function parseCsv(text) {
  const [header, ...rows] = splitCsvRows(text).filter((cells) => cells.length > 1 || cells[0].trim());
  return rows.map((cells) => {
    const o = {};
    header.forEach((h, i) => (o[h.trim()] = cells[i] === undefined ? '' : cells[i]));
    return o;
  });
}
const num = (v) => (v === '' || v === undefined ? null : Number(String(v).replace('%', '')));
const round = (v, d = 2) => Math.round(v * 10 ** d) / 10 ** d;
const sum = (a) => a.reduce((s, x) => s + (x || 0), 0);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// ===========================================================================
// 1. LA NECAR - Google Search Console
// ===========================================================================
const GSC = 'La Necar Web Analytics';
const chartRows = parseCsv(read(GSC, 'Chart.csv')).map((r) => ({
  d: r.Date,
  c: num(r.Clicks),
  i: num(r.Impressions),
  p: num(r.Position),
}));
const totalClicks = sum(chartRows.map((r) => r.c));
const totalImpr = sum(chartRows.map((r) => r.i));
// Search Console "average position" is impression-weighted.
const avgPos = sum(chartRows.map((r) => r.p * r.i)) / totalImpr;

// 7-day moving average (trailing) for smoother area charts
chartRows.forEach((r, idx) => {
  const win = chartRows.slice(Math.max(0, idx - 6), idx + 1);
  r.c7 = round(sum(win.map((x) => x.c)) / win.length, 2);
  r.i7 = round(sum(win.map((x) => x.i)) / win.length, 2);
});

const monthMap = new Map();
for (const r of chartRows) {
  const key = r.d.slice(0, 7);
  if (!monthMap.has(key)) monthMap.set(key, { m: key, clicks: 0, impressions: 0, days: 0 });
  const o = monthMap.get(key);
  o.clicks += r.c; o.impressions += r.i; o.days += 1;
}
const monthly = [...monthMap.values()].map((o) => {
  const [y, mm] = o.m.split('-').map(Number);
  return {
    ...o,
    label: `${MONTHS[mm - 1]}`,
    labelLong: `${MONTHS[mm - 1]} ${y}`,
    ctr: round((o.clicks / o.impressions) * 100, 1),
    partial: o.days < 27,
  };
});

const half = (a, b) => {
  const rows = chartRows.filter((r) => r.d >= a && r.d <= b);
  return { clicks: sum(rows.map((r) => r.c)), impressions: sum(rows.map((r) => r.i)) };
};
const firstHalf = half('2025-12-06', '2026-06-05');
const secondHalf = half('2026-06-06', '2026-12-05');
const peakDay = [...chartRows].sort((a, b) => b.c - a.c)[0];
const peakMonth = [...monthly].filter((m) => !m.partial).sort((a, b) => b.clicks - a.clicks)[0];

// Countries
const countries = parseCsv(read(GSC, 'Countries.csv')).map((r) => ({
  name: r.Country, clicks: num(r.Clicks), impressions: num(r.Impressions), ctr: num(r.CTR), position: num(r.Position),
}));
const REGION = {
  'United States': 'North America', Canada: 'North America',
  Ghana: 'West Africa', Nigeria: 'West Africa', 'Burkina Faso': 'West Africa',
  'Dominican Republic': 'Caribbean & Latin America', Colombia: 'Caribbean & Latin America', 'Costa Rica': 'Caribbean & Latin America',
  'Puerto Rico': 'Caribbean & Latin America', Brazil: 'Caribbean & Latin America', Mexico: 'Caribbean & Latin America',
  Argentina: 'Caribbean & Latin America', Peru: 'Caribbean & Latin America', Venezuela: 'Caribbean & Latin America',
  Chile: 'Caribbean & Latin America', Guatemala: 'Caribbean & Latin America', Ecuador: 'Caribbean & Latin America',
  Guyana: 'Caribbean & Latin America', 'El Salvador': 'Caribbean & Latin America',
  'United Kingdom': 'Europe', Germany: 'Europe', Ireland: 'Europe', France: 'Europe', Spain: 'Europe', Portugal: 'Europe',
  Netherlands: 'Europe', Italy: 'Europe', Denmark: 'Europe', Austria: 'Europe', Ukraine: 'Europe', Russia: 'Europe',
  Belarus: 'Europe', Bulgaria: 'Europe', Turkey: 'Europe',
  India: 'Asia & Middle East', Pakistan: 'Asia & Middle East', Taiwan: 'Asia & Middle East', Philippines: 'Asia & Middle East',
  Indonesia: 'Asia & Middle East', 'Hong Kong': 'Asia & Middle East', Bangladesh: 'Asia & Middle East', Iraq: 'Asia & Middle East',
  Thailand: 'Asia & Middle East', Malaysia: 'Asia & Middle East', Japan: 'Asia & Middle East', 'South Korea': 'Asia & Middle East',
  Vietnam: 'Asia & Middle East', Israel: 'Asia & Middle East', China: 'Asia & Middle East', Uzbekistan: 'Asia & Middle East',
  'United Arab Emirates': 'Asia & Middle East', 'Saudi Arabia': 'Asia & Middle East',
};
const regionMap = new Map();
for (const c of countries) {
  const r = REGION[c.name] || 'Other';
  if (!regionMap.has(r)) regionMap.set(r, { name: r, clicks: 0, impressions: 0 });
  const o = regionMap.get(r);
  o.clicks += c.clicks; o.impressions += c.impressions;
}
const regions = [...regionMap.values()]
  .map((r) => ({ ...r, clickShare: round((r.clicks / totalClicks) * 100, 1), imprShare: round((r.impressions / totalImpr) * 100, 1), ctr: round((r.clicks / r.impressions) * 100, 1) }))
  .sort((a, b) => b.clicks - a.clicks);

const devices = parseCsv(read(GSC, 'Devices.csv')).map((r) => ({
  name: r.Device, clicks: num(r.Clicks), impressions: num(r.Impressions), ctr: num(r.CTR), position: num(r.Position),
}));

// Pages: merge URL variants (trailing slash / bare vs slash) so duplicates are not double-counted.
const pageRaw = parseCsv(read(GSC, 'Pages.csv')).map((r) => ({
  url: r['Top pages'], clicks: num(r.Clicks), impressions: num(r.Impressions), position: num(r.Position),
}));
const normPath = (u) => {
  let p = u.replace('https://lanecarlogisticsllc.com', '');
  if (p === '' || p === '/') return '/';
  return p.replace(/\/$/, '');
};
const pageMap = new Map();
for (const r of pageRaw) {
  const k = normPath(r.url);
  if (!pageMap.has(k)) pageMap.set(k, { path: k, clicks: 0, impressions: 0, posWeight: 0, variants: 0 });
  const o = pageMap.get(k);
  o.clicks += r.clicks; o.impressions += r.impressions; o.posWeight += r.position * r.impressions; o.variants += 1;
}
const PAGE_LABEL = {
  '/': 'Home', '/about': 'About', '/transportation-management': 'Transportation Mgmt', '/idd-travel-assistance': 'IDD Travel Assistance',
  '/reviews': 'Reviews', '/warehouse-solutions': 'Warehouse Solutions', '/location/connecticut': 'Location · Connecticut',
  '/medical-delivery': 'Medical Delivery', '/privacy-policy': 'Privacy Policy', '/contact': 'Contact',
  '/location/new-jersey': 'Location · New Jersey', '/technology-integration': 'Technology Integration',
  '/location/pennsylvania': 'Location · Pennsylvania', '/customized-solutions': 'Customized Solutions',
  '/location/new-york': 'Location · New York', '/springlogistics': 'Spring Logistics', '/services/group-transportation': 'Group Transportation',
  '/terms-and-condition': 'Terms & Conditions', '/careers': 'Careers', '/ride': 'Ride', '/summer-logistics': 'Summer Logistics',
  '/services': 'Services', '/pennsylvania': 'Pennsylvania', '/terms-of-service': 'Terms of Service',
  '/services/non-emergency-medical-transportation': 'NEMT Services', '/faq': 'FAQ', '/services/airport-transportation': 'Airport Transportation',
  '/brochure': 'Brochure', '/services/community-transportation': 'Community Transportation', '/elderly-care-transport': 'Elderly Care Transport',
  '/new-jersey': 'New Jersey', '/services/shuttle-services': 'Shuttle Services', '/airport-booking': 'Airport Booking',
};
const pages = [...pageMap.values()]
  .map((o) => ({
    path: o.path,
    label: PAGE_LABEL[o.path] || o.path,
    clicks: o.clicks,
    impressions: o.impressions,
    ctr: round((o.clicks / o.impressions) * 100, 2),
    position: round(o.posWeight / o.impressions, 2),
    variants: o.variants,
  }))
  .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);

function pageGroup(path) {
  if (path === '/') return 'Home';
  if (/^\/(location\/|new-jersey$|pennsylvania$)/.test(path)) return 'Locations';
  if (/^\/(services(?:\/|$)|transportation-management$|idd-travel-assistance$|medical-delivery$|elderly-care-transport$|ride$|airport-booking$)/.test(path)) return 'Transportation & care';
  if (/^\/(warehouse-solutions|customized-solutions|technology-integration|springlogistics|summer-logistics)$/.test(path)) return 'Logistics solutions';
  if (/^\/(about|contact|reviews|careers)$/.test(path)) return 'Company & contact';
  return 'Resources & policies';
}
const pageGroups = new Map();
for (const page of pages) {
  const label = pageGroup(page.path);
  const group = pageGroups.get(label) ?? { label, clicks: 0, impressions: 0, pages: 0 };
  group.clicks += page.clicks;
  group.impressions += page.impressions;
  group.pages++;
  pageGroups.set(label, group);
}
const pageTotals = { clicks: sum(pages.map((p) => p.clicks)), impressions: sum(pages.map((p) => p.impressions)) };

// Queries
const BRAND_RE = /^(la ?necar|necar logistics|nectar logistics|lecar logistics)/i;
const queriesAll = parseCsv(read(GSC, 'Queries.csv')).map((r) => ({
  q: r['Top queries'], clicks: num(r.Clicks), impressions: num(r.Impressions), ctr: num(r.CTR), position: num(r.Position),
  brand: BRAND_RE.test(r['Top queries']),
}));
const brandQ = queriesAll.filter((q) => q.brand);
const nonBrandQ = queriesAll.filter((q) => !q.brand && q.q !== 'necar zadegan'); // skip unrelated celebrity-name queries
const queries = {
  total: queriesAll.length,
  listedClicks: sum(queriesAll.map((q) => q.clicks)),
  brandClicks: sum(brandQ.map((q) => q.clicks)),
  brandImpressions: sum(brandQ.map((q) => q.impressions)),
  brand: brandQ.sort((a, b) => b.clicks - a.clicks),
  topNonBrandByImpressions: [...nonBrandQ].sort((a, b) => b.impressions - a.impressions).slice(0, 8),
  topServiceQueries: nonBrandQ.filter((q) => /healthcare|pharma|medical|patient|wheelchair|nemt|transport|warehouse|distribution|elderly/i.test(q.q))
    .sort((a, b) => b.impressions - a.impressions).slice(0, 5),
};

// Illustrative CTR-uplift scenario: pages ranking in the top 5 but converting <3%
const underperformers = pages
  .filter((p) => p.position <= 5 && p.impressions >= 300 && p.ctr < 3)
  .map((p) => ({ ...p, atFive: Math.round(p.impressions * 0.05), gain: Math.max(0, Math.round(p.impressions * 0.05) - p.clicks) }));
const upliftClicks = sum(underperformers.map((p) => p.gain));

const laNecar = {
  period: { start: chartRows[0].d, end: chartRows[chartRows.length - 1].d, days: chartRows.length },
  totals: {
    clicks: totalClicks, impressions: totalImpr, ctr: round((totalClicks / totalImpr) * 100, 1), position: round(avgPos, 1),
    countriesWithImpressions: countries.length, countriesWithClicks: countries.filter((c) => c.clicks > 0).length,
  },
  halves: {
    first: firstHalf, second: secondHalf,
    clicksChangePct: round(((secondHalf.clicks - firstHalf.clicks) / firstHalf.clicks) * 100, 1),
    imprChangePct: round(((secondHalf.impressions - firstHalf.impressions) / firstHalf.impressions) * 100, 1),
  },
  peakDay, peakMonth,
  daily: chartRows,
  monthly,
  countries,
  topCountries: countries.slice(0, 8),
  regions,
  devices,
  pages,
  pageGroups: [...pageGroups.values()].sort((a, b) => b.impressions - a.impressions),
  pageTotals,
  pageUrlEntries: pageRaw.length,
  queries,
  underperformers,
  upliftClicks,
  upliftPct: round((upliftClicks / totalClicks) * 100, 0),
  westAfricaCtr: round(((countries.find((c) => c.name === 'Ghana').clicks + countries.find((c) => c.name === 'Nigeria').clicks) /
    (countries.find((c) => c.name === 'Ghana').impressions + countries.find((c) => c.name === 'Nigeria').impressions)) * 100, 1),
  usCtr: countries.find((c) => c.name === 'United States').ctr,
};

// ===========================================================================
// 2. FCCS - Google Analytics 4 snapshot export (multi-table CSV)
// ===========================================================================
const GA = 'FCCS web analytics';
const gaText = read(GA, 'Reports_snapshot.csv'); // newest export: 1 Jan - 7 Dec 2026
const gaLines = gaText.split('\n');
const gaDates = {
  start: gaLines.find((l) => l.startsWith('# Start date')).split(':')[1].trim(),
  end: gaLines.find((l) => l.startsWith('# End date')).split(':')[1].trim(),
};
const gaSection = (headerStart) => {
  const k = gaLines.findIndex((l) => l.startsWith(headerStart));
  if (k < 0) return [];
  const rows = [];
  for (let n = k + 1; n < gaLines.length && gaLines[n].trim() && !gaLines[n].startsWith('#'); n++) rows.push(gaLines[n]);
  const header = splitCsvLine(gaLines[k]);
  return rows.map((l) => {
    const c = splitCsvLine(l); const o = {};
    header.forEach((h, i) => (o[h] = c[i]));
    return o;
  });
};
const headline = gaSection('Active users,New users')[0];
const pagesRaw = gaSection('Page title and screen class').map((r) => ({
  title: r['Page title and screen class'], views: num(r.Views), users: num(r['Active users']), events: num(r['Event count']), bounce: num(r['Bounce rate']),
}));
const firstUser = gaSection('First user source').map((r) => ({ name: r['First user source / medium'], users: num(r['Active users']) }));
const sessionsBySource = gaSection('Session source').map((r) => ({ name: r['Session source / medium'], sessions: num(r.Sessions) }));
const nthDay = gaSection('Nth day').map((r) => ({ day: num(r['Nth day']), n: num(r.new), r: num(r.returning) }));
const cities = gaSection('City').map((r) => ({ name: r.City, users: num(r['Active users']) }));
const audiences = gaSection('Audience name').map((r) => ({ name: r['Audience name'], users: num(r['Active users']) }));
const keyEventsRows = gaSection('Platform,Key events');

// Clean titles + content grouping (Spanish mirrors map to the same group)
const cleanTitle = (t) =>
  t.replace(/\s+[-–|]\s+(Four Corners Community Services|FCCS|Servicios Comunitarios.*)$/i, '').replace(/[–]/g, '-').trim();
const GROUPS = [
  { id: 'home', label: 'Home & landing', test: (t) => /^(support for disabilities|apoyo a las personas|apoyo para discapacidades|apoyo a las discapacidades|home|welcome|landing|four corners community services$)/i.test(t) },
  { id: 'noise', label: 'System & utility', test: (t) => /^(page not found|página no encontrada|\d+ new messages?|privacy policy|terms of use|cart|shop|uncategorized|admin)/i.test(t) },
  { id: 'demo', label: 'Template leftovers', test: (t) => /^(samsung|alcatel|oppos|walking shoe|charity|wonder|the whimsically named egg canvas|how can you market and promote your blog|blog|ndis)/i.test(t) },
  { id: 'about', label: 'About & team', test: (t) => /^(about us|sobre nosotros|acerca de nosotros|team|ahmed umoru)/i.test(t) },
  { id: 'careers', label: 'Careers & staff', test: (t) => /^(careers|carreras|oportunidades laborales|employee assistance|programa de asistencia|employment interest)/i.test(t) },
  { id: 'contact', label: 'Contact & forms', test: (t) => /^(contact|contacto|tour request|event registration|fccs intake|refer a member|recomiende a un miembro)/i.test(t) },
  { id: 'events', label: 'Events', test: (t) => /^(open house|events|fccs inclusive sports|special olympics)/i.test(t) },
  { id: 'resources', label: 'Articles & resources', test: (t) => /^(articles|artículos|resources|frequently asked|faq|fcc?s? brochure|review|reseña|why |what is|what |understanding|intellectual|finding the right|community-based services for (adults|individuals)|fraud|the importance|for providers|idd support services|discover fccs|autism|applied behavior)/i.test(t) },
  { id: 'programs', label: 'Programs & services', test: () => true },
];
const groupOf = (t) => GROUPS.find((g) => g.test(cleanTitle(t))).id;
const groupMap = new Map(GROUPS.map((g) => [g.id, { id: g.id, label: g.label, views: 0, pages: 0 }]));
for (const p of pagesRaw) {
  const g = groupMap.get(groupOf(p.title));
  g.views += p.views; g.pages += 1; p.group = g.id;
}
const totalViews = sum(pagesRaw.map((p) => p.views));
const fccsGroups = [...groupMap.values()].filter((g) => g.views > 0).map((g) => ({ ...g, share: round((g.views / totalViews) * 100, 1) })).sort((a, b) => b.views - a.views);

const topPages = pagesRaw.slice(0, 12).map((p) => ({
  title: cleanTitle(p.title).replace(/^Support for Disabilities - Creating Pathways to Growth$/, 'Home · Creating Pathways to Growth'),
  views: p.views, users: p.users, events: p.events, bounce: round(p.bounce * 100, 1), group: p.group,
}));
const notFound = pagesRaw.find((p) => /^page not found –/i.test(p.title));
const demoPages = pagesRaw.filter((p) => p.group === 'demo' || /^(shop|cart|uncategorized|admin)/i.test(cleanTitle(p.title)));
const chatTitle = pagesRaw.filter((p) => /^\d+ new messages?$/i.test(p.title));
const highBounce = pagesRaw
  .filter((p) => p.views >= 90 && p.bounce >= 0.5 && !/^(page not found|support for disabilities)/i.test(p.title) && p.group !== 'noise')
  .map((p) => ({ title: cleanTitle(p.title), views: p.views, bounce: round(p.bounce * 100, 1) }))
  .sort((a, b) => b.bounce - a.bounce);

// Channels from session source/medium
const classify = (n) => {
  const s = n.toLowerCase();
  if (s.startsWith('(direct)')) return 'Direct';
  if (s.includes('chatgpt')) return 'AI assistants';
  if (/\/ organic$/.test(s)) return 'Organic search';
  if (s.includes('/ email') || s.startsWith('mail.google') || s.includes('mailerlite') || s.includes('outlook')) return 'Email';
  if (/facebook|instagram|^ig \/|linkedin|linktr\.ee/.test(s)) return 'Social';
  return 'Referral & other';
};
const channelMap = new Map();
for (const s of sessionsBySource) {
  const k = classify(s.name);
  channelMap.set(k, (channelMap.get(k) || 0) + s.sessions);
}
const totalSessions = sum(sessionsBySource.map((s) => s.sessions));
const channels = [...channelMap.entries()]
  .map(([name, sessions]) => ({ name, sessions, share: round((sessions / totalSessions) * 100, 1) }))
  .sort((a, b) => b.sessions - a.sessions);
const aiSessions = sum(sessionsBySource.filter((s) => s.name.toLowerCase().includes('chatgpt')).map((s) => s.sessions));

// Weekly new vs returning
const weekly = [];
for (let i = 0; i < nthDay.length; i += 7) {
  const w = nthDay.slice(i, i + 7);
  if (w.length < 7) continue; // drop trailing partial week
  weekly.push({ w: weekly.length + 1, n: sum(w.map((x) => x.n)), r: sum(w.map((x) => x.r)) });
}
const peakDayFccs = [...nthDay].sort((a, b) => b.n + b.r - (a.n + a.r))[0];
const jan1 = new Date(Date.UTC(2026, 0, 1));
const peakDate = new Date(jan1.getTime() + peakDayFccs.day * 86400000).toISOString().slice(0, 10);

// Cities: tag cloud-hosting hubs (indicative only; we only flag cities we are confident about)
const CLOUD = new Set(['Singapore', 'Lanzhou', 'Moses Lake', 'Des Moines', 'Ashburn', 'Boardman']);
const NJ = new Set(['Newark', 'Hackensack', 'Paramus', 'Jersey City', 'Union City', 'Clifton', 'North Bergen']);
const WAF = new Set(['Accra', 'Lagos', 'Kumasi', 'Abuja', 'Port Harcourt']);
const tag = (n) => (CLOUD.has(n) ? 'cloud' : NJ.has(n) ? 'nj' : WAF.has(n) ? 'waf' : 'other');
const cityUsersTotal = sum(cities.map((c) => c.users));
const cloudUsers = sum(cities.filter((c) => CLOUD.has(c.name)).map((c) => c.users));
const njUsers = sum(cities.filter((c) => NJ.has(c.name)).map((c) => c.users));
const wafUsers = sum(cities.filter((c) => WAF.has(c.name)).map((c) => c.users));

const activeUsers = num(headline['Active users']);
const returning = audiences.find((a) => a.name === 'Returning visitors').users;

const fccs = {
  period: { start: gaDates.start, end: gaDates.end },
  totals: {
    activeUsers, newUsers: num(headline['New users']), engagementSeconds: round(num(headline['Average online active user engagement time']), 0),
    events: num(headline['Event count']), views: totalViews, sessions: totalSessions, viewsPerSession: round(totalViews / totalSessions, 2),
    returningUsers: returning, returningPct: round((returning / activeUsers) * 100, 1), pageTitles: pagesRaw.length,
  },
  topPages, groups: fccsGroups,
  firstUser: firstUser.slice(0, 8), firstUserTotal: sum(firstUser.map((f) => f.users)),
  sessionsBySource: sessionsBySource.slice(0, 8), channels, aiSessions,
  weekly, peakDay: { date: peakDate, new: peakDayFccs.n, returning: peakDayFccs.r },
  cities: cities.slice(0, 12).map((c) => ({ ...c, tag: tag(c.name) })),
  cityUsersTotal, cloudUsers, cloudPct: round((cloudUsers / cityUsersTotal) * 100, 1),
  njUsers, njPct: round((njUsers / cityUsersTotal) * 100, 1), wafUsers, wafPct: round((wafUsers / cityUsersTotal) * 100, 1),
  cloudCityNames: [...CLOUD],
  notFound: notFound ? { views: notFound.views, users: notFound.users, bounce: round(notFound.bounce * 100, 1), sharePct: round((notFound.views / totalViews) * 100, 1) } : null,
  demoPages: { count: demoPages.length, views: sum(demoPages.map((p) => p.views)), titles: demoPages.map((p) => cleanTitle(p.title)) },
  chatTitle: { users: sum(chatTitle.map((p) => p.users)), variants: chatTitle.length },
  highBounce: highBounce.slice(0, 5),
  keyEventsConfigured: keyEventsRows.length > 0,
  homeSharePct: round((pagesRaw[0].views / totalViews) * 100, 1),
  spanishViews: sum(pagesRaw.filter((p) => /servicios comunitarios|apoyo|sobre nosotros|acerca|contacto|carreras|empleo|oportunidades|programa|recomiende|recreaci|retiro|vivir|página no|artículos|centro excel/i.test(p.title)).map((p) => p.views)),
  spanishUsers: sum(pagesRaw.filter((p) => /servicios comunitarios|apoyo|sobre nosotros|acerca|contacto|carreras|empleo|oportunidades|programa|recomiende|recreaci|retiro|vivir|página no|artículos|centro excel/i.test(p.title)).map((p) => p.users)),
};

// ===========================================================================
// 3. HARDWARE - Epson Connect monthly metrics
// ===========================================================================
const PR = 'Printers';
const prRows = parseCsv(read(PR, 'Epson Connect 2026 monthly metrics.csv'));
const MKEYS = ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12'];
const devMap = new Map();
for (const r of prRows) {
  if (!devMap.has(r.serial_number)) {
    devMap.set(r.serial_number, {
      serial: r.serial_number, model: r.model, location: r.location.replace(/\s+/g, ' ').replace('( 39A)', '(39A)').replace('GLen', 'Glen').trim(),
      pages: [], jobs: [], emailReceived: 0, emailPrinted: 0, emailCancelled: 0, emailExpired: 0, emailError: 0, emailInProgress: 0,
      scanFailed: 0, hasEmailLog: false,
    });
  }
  const d = devMap.get(r.serial_number);
  d.pages.push(num(r.scan_to_cloud_pages)); // null = unknown (log did not reach back that far)
  d.jobs.push(num(r.scan_to_cloud_jobs));
  d.scanFailed += num(r.scans_failed) || 0;
  if (r.email_print_jobs_received !== '') d.hasEmailLog = true;
  d.emailReceived += num(r.email_print_jobs_received) || 0;
  d.emailPrinted += num(r.email_print_printed) || 0;
  d.emailCancelled += num(r.email_print_cancelled) || 0;
  d.emailExpired += num(r.email_print_expired_72h) || 0;
  d.emailError += num(r.email_print_error) || 0;
  d.emailInProgress += num(r.email_print_in_progress) || 0;
}
const MODEL_INFO = {
  'WF-7840': 'WorkForce Pro · A3 all-in-one',
  'WF-7820': 'WorkForce Pro · A3 all-in-one',
  'WF-4830': 'WorkForce Pro · all-in-one',
  'WF-2960': 'WorkForce · compact all-in-one',
  'RR-600W': 'RapidReceipt · document scanner',
};
const devicesPr = [...devMap.values()].map((d) => {
  const totalPages = sum(d.pages);
  const totalJobs = sum(d.jobs);
  const lastActiveIdx = d.jobs.reduce((acc, v, i) => (v > 0 ? i : acc), -1);
  const firstActiveIdx = d.jobs.findIndex((v) => v > 0);
  const recent = sum(d.jobs.slice(9)) > 0; // any scan Oct-Dec
  const hadScans = totalJobs > 0;
  let status = 'active';
  if (!hadScans) status = d.emailReceived > 0 ? 'email-only' : 'dormant';
  else if (!recent) status = 'quiet';
  return {
    ...d, modelInfo: MODEL_INFO[d.model] || d.model, totalPages, totalJobs, status,
    firstActive: firstActiveIdx >= 0 ? MKEYS[firstActiveIdx] : null, lastActive: lastActiveIdx >= 0 ? MKEYS[lastActiveIdx] : null,
    unknownMonths: d.pages.filter((p) => p === null).length,
  };
}).sort((a, b) => b.totalPages - a.totalPages);

const monthlyPr = MKEYS.map((k, i) => {
  const pages = sum(devicesPr.map((d) => d.pages[i]));
  const jobs = sum(devicesPr.map((d) => d.jobs[i]));
  const activeDevices = devicesPr.filter((d) => (d.jobs[i] || 0) > 0).length;
  const mm = Number(k.split('-')[1]);
  return { m: k, label: MONTHS[mm - 1], pages, jobs, activeDevices, partial: k === '2026-12' };
});
const scanJobs = sum(devicesPr.map((d) => d.totalJobs));
const scanPages = sum(devicesPr.map((d) => d.totalPages));
const scanFailed = sum(devicesPr.map((d) => d.scanFailed));
const emailTotals = {
  received: sum(devicesPr.map((d) => d.emailReceived)),
  printed: sum(devicesPr.map((d) => d.emailPrinted)),
  cancelled: sum(devicesPr.map((d) => d.emailCancelled)),
  expired: sum(devicesPr.map((d) => d.emailExpired)),
  error: sum(devicesPr.map((d) => d.emailError)),
  inProgress: sum(devicesPr.map((d) => d.emailInProgress)),
};
const models = [...new Set(devicesPr.map((d) => d.model))].map((m) => ({
  model: m, info: MODEL_INFO[m], count: devicesPr.filter((d) => d.model === m).length,
})).sort((a, b) => b.count - a.count);
const statusCounts = ['active', 'quiet', 'email-only', 'dormant'].map((s) => ({ status: s, count: devicesPr.filter((d) => d.status === s).length }));
const h1Pages = sum(monthlyPr.slice(0, 6).map((m) => m.pages));
const h2Pages = sum(monthlyPr.slice(6).map((m) => m.pages));

const hardware = {
  asOf: '2026-12-07',
  inventory: { total: devicesPr.length, models, statusCounts },
  scan: {
    jobs: scanJobs, pages: scanPages, failed: scanFailed, completed: scanJobs - scanFailed,
    successPct: round(((scanJobs - scanFailed) / scanJobs) * 100, 1), pagesPerJob: round(scanPages / scanJobs, 1),
    h1Pages, h2Pages, h2OverH1: round(h2Pages / h1Pages, 1),
    peakMonth: [...monthlyPr].sort((a, b) => b.pages - a.pages)[0],
  },
  email: {
    ...emailTotals,
    printedPct: round((emailTotals.printed / emailTotals.received) * 100, 1),
    expiredPct: round((emailTotals.expired / emailTotals.received) * 100, 1),
    cancelledPct: round((emailTotals.cancelled / emailTotals.received) * 100, 1),
    window: { start: '2026-10-07', end: '2026-12-07' },
  },
  monthly: monthlyPr,
  devices: devicesPr,
  devicesWithScans: devicesPr.filter((d) => d.totalJobs > 0).length,
  devicesNoEpsonActivity: devicesPr.filter((d) => d.totalJobs === 0 && d.emailReceived === 0).length,
};

// ===========================================================================
// 4. WRITE
// ===========================================================================
const out = {
  generatedFrom: 'eoy_2026_techreport/source-data',
  laNecar, fccs, hardware,
};
refreshAppUsage(SRC, path.join(path.dirname(OUT), 'usage.generated.ts'), parseCsv);
const banner = `/* eslint-disable */
// AUTO-GENERATED by scripts/build-report-data.mjs - do not edit by hand.
// Re-run with:  npm run data:2026
`;
fs.writeFileSync(OUT, `${banner}export const DATA = ${JSON.stringify(out, null, 2)};\n`);
console.log(`Wrote ${path.relative(ROOT, OUT)}`);
console.log(JSON.stringify({
  laNecar: { ...laNecar.totals, halves: laNecar.halves, upliftClicks: laNecar.upliftClicks, upliftPct: laNecar.upliftPct, pages: laNecar.pages.length, brandClicks: queries.brandClicks, westAfricaCtr: laNecar.westAfricaCtr, usCtr: laNecar.usCtr },
  fccs: { totals: fccs.totals, groups: fccs.groups.map((g) => `${g.label}:${g.views}`), channels: fccs.channels.map((c) => `${c.name}:${c.sessions}`), cloudPct: fccs.cloudPct, njPct: fccs.njPct, wafPct: fccs.wafPct, notFound: fccs.notFound, demo: fccs.demoPages, chat: fccs.chatTitle, highBounce: fccs.highBounce, ai: fccs.aiSessions, es: [fccs.spanishViews, fccs.spanishUsers], weeks: fccs.weekly.length },
  hardware: { scan: hardware.scan, email: hardware.email, status: hardware.inventory.statusCounts, models: hardware.inventory.models.map((m) => `${m.model}x${m.count}`), withScans: hardware.devicesWithScans, noActivity: hardware.devicesNoEpsonActivity },
}, null, 1));

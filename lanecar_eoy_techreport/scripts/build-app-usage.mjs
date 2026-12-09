import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const CHEPPERD_FEATURES = new Map([
  ['intake', 'Intake'], ['auth', 'Sign-in & sessions'], ['governance', 'User governance'],
  ['account', 'Account preferences'], ['it', 'IT & intake integrations'], ['behavior', 'Behavior support'],
  ['members', 'Members'], ['asset-library', 'Asset Library'], ['communications', 'Communications'],
  ['family-connect', 'Family Connect'], ['settings', 'Settings'],
]);

const SCIMIK_FEATURES = new Map([
  ['resource_hub_nodes', 'Resource Hub'], ['sdr', 'ISP & SDR imports'], ['isp', 'ISP & SDR imports'],
  ['isp_sdr_import', 'ISP & SDR imports'], ['users', 'Accounts & access'],
  ['mileage-summary', 'Mileage'], ['mileage-tracker', 'Mileage'], ['intake', 'Intake'],
  ['intake_alerts', 'Intake'], ['employees', 'HR onboarding'], ['fleet_vehicles', 'Vehicle records'],
  ['tenant_configurations', 'System configuration'], ['transportation', 'Transport & trips'],
  ['trips', 'Transport & trips'], ['driver_incident_reports', 'Driver incidents'], ['todos', 'Tasks'],
]);

function latestExport(root, app, filePattern) {
  const folder = join(root, app);
  if (!existsSync(folder)) return undefined;
  const file = readdirSync(folder).filter((name) => filePattern.test(name)).sort().at(-1);
  if (!file) throw new Error(`No dated audit CSV found for ${app}`);
  return join(folder, file);
}

function summarize(rows, { time, feature, features, actions, roles }) {
  const days = new Set();
  const months = new Map();
  const groups = new Map();
  const actionTotals = new Map(actions.map(([label]) => [label, 0]));
  const roleTotals = new Map();
  let unlabeledEvents = 0;
  let events = 0;

  for (const row of rows) {
    const timestamp = row[time];
    if (!/^\d{4}-\d{2}-\d{2}T.+Z$/.test(timestamp) || !Number.isFinite(Date.parse(timestamp))) {
      throw new Error(`Invalid UTC timestamp in audit row ${events + 1}`);
    }
    if (!timestamp.startsWith('2026-')) continue;

    const day = timestamp.slice(0, 10);
    const month = day.slice(0, 7);
    const label = features.get(row[feature]) ?? 'Other logged activity';
    const group = groups.get(label) ?? { events: 0, days: new Set() };
    group.events++;
    group.days.add(day);
    groups.set(label, group);
    days.add(day);
    months.set(month, (months.get(month) ?? 0) + 1);
    const rawRole = row.Role?.trim().toLowerCase();
    if (!rawRole) unlabeledEvents++;
    else {
      const role = roles.get(rawRole) ?? 'Other labeled roles';
      roleTotals.set(role, (roleTotals.get(role) ?? 0) + 1);
    }
    for (const [name, matches] of actions) {
      if (matches(row)) actionTotals.set(name, actionTotals.get(name) + 1);
    }
    events++;
  }

  if (!events) throw new Error('No 2026 audit events found');
  const dates = [...days].sort();
  const start = dates[0];
  const end = dates.at(-1);
  const monthly = [];
  for (let month = Number(start.slice(5, 7)); month <= Number(end.slice(5, 7)); month++) {
    const key = `2026-${String(month).padStart(2, '0')}`;
    monthly.push({ month: key, events: months.get(key) ?? 0 });
  }
  return {
    events,
    activeDays: dates.length,
    start,
    end,
    months: monthly,
    features: [...groups].map(([label, group]) => ({ label, events: group.events, activeDays: group.days.size }))
      .sort((a, b) => b.events - a.events || a.label.localeCompare(b.label)),
    roles: [...roleTotals].map(([label, count]) => ({ label, events: count })).sort((a, b) => b.events - a.events || a.label.localeCompare(b.label)),
    unlabeledEvents,
    actions: [...actionTotals].map(([label, count]) => ({ label, events: count })),
  };
}

export function refreshAppUsage(source, output, parseCsv) {
  const chepperd = latestExport(source, 'Chepperd360', /^chepperd360-audit-\d{4}-\d{2}-\d{2}\.csv$/);
  const scimik = latestExport(source, 'Scimik', /^audit-log-\d{4}-\d{2}-\d{2}\.csv$/);
  if (!chepperd && !scimik && existsSync(output)) {
    console.log('Using published app usage aggregates (local audit exports absent).');
    return;
  }
  if (!chepperd || !scimik) throw new Error('Refresh app usage with both Chepperd360 and Scimik audit exports present');

  const read = (file) => parseCsv(readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n'));
  const usage = {
    chepperd: summarize(read(chepperd), {
      time: 'Time', feature: 'Module', features: CHEPPERD_FEATURES,
      roles: new Map([
        ['super admin', 'Super Admin'], ['superadmin', 'Super Admin'], ['staff', 'Staff'], ['owner', 'Owner'],
        ['it specialist', 'IT Specialist'], ['intake personnel', 'Intake Personnel'], ['supervisor', 'Supervisor'],
        ['bcba', 'BCBA'], ['audit specialist', 'Audit Specialist'],
      ]),
      actions: [
        ['Intake versions created', (r) => r.Module === 'intake' && r.Event === 'version.created'],
        ['Intake records created', (r) => r.Module === 'intake' && r.Event === 'record.created'],
        ['Intake status changes', (r) => r.Module === 'intake' && r.Event === 'status.changed'],
        ['Sign-ins', (r) => r.Event === 'auth.login'],
      ],
    }),
    scimik: summarize(read(scimik), {
      time: 'Created At (UTC)', feature: 'Table Name', features: SCIMIK_FEATURES,
      roles: new Map([
        ['intake', 'Intake'], ['super admin', 'Super Admin'], ['fleets', 'Fleet'], ['customer service', 'Customer Service'],
        ['admin', 'Admin'], ['surveillance', 'Surveillance'], ['owner', 'Owner'], ['member health', 'Member Health'],
        ['incident', 'Incident'], ['human resource', 'Human Resources'],
      ]),
      actions: [
        ['SDR records created', (r) => r['Table Name'] === 'sdr' && r['Activity Type'] === 'CREATE'],
        ['ISP records created', (r) => r['Table Name'] === 'isp' && r['Activity Type'] === 'CREATE'],
        ['Resource Hub views', (r) => r['Table Name'] === 'resource_hub_nodes' && r['Activity Type'] === 'VIEW'],
        ['HR onboarding events', (r) => r['Table Name'] === 'employees'],
      ],
    }),
  };
  writeFileSync(output, `// Generated from local audit exports by npm run data:2026.\nexport const APP_USAGE = ${JSON.stringify(usage, null, 2)};\n`);
}

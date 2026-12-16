import { Cloud, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal, Slide } from '../components/kit';
import { ReportBars } from '../components/report-bars';

const PROVIDERS = [
  ['Google Workspace', 'All departments', 'Email, collaboration and security'],
  ['Ooma Office', 'All departments', 'Voice and virtual fax'],
  ['DialMyCalls', 'La Necar Customer Support and Communication', 'Mass communication and notifications'],
  ['NordLayer', 'Departmental teams and authorized staff', 'Secure remote access'],
  ['AWS', 'IT / Development', 'Cloud infrastructure and hosting'],
  ['Google Cloud Platform (GCP)', 'IT / Development', 'Cloud services and APIs'],
  ['Vercel', 'IT / Development', 'Application hosting and deployment'],
  ['TiDB', 'IT / Development', 'Managed MySQL-compatible database'],
  ['Bluehost', 'IT Department', 'Website hosting and domains'],
  ['Otter.ai', 'All management meetings', 'Transcription and documentation'],
  ['MailerLite', 'Marketing', 'Email campaigns and newsletters'],
  ['HubSpot', 'Marketing', 'CRM and contact management'],
  ['UserWay', 'Organizational websites', 'Website accessibility'],
  ['Canva', 'Marketing', 'Graphic design'],
  ['CapCut', 'Marketing', 'Video editing'],
];

const ORGANIZATIONS = ['FCCS', 'La Necar', 'Combined'];
const ACCOUNTS = [
  ['Registered', 243, 123, 366],
  ['Active', 241, 116, 357],
  ['Suspended', 2, 7, 9],
  ['Active rate', '99.18%', '94.31%', '97.54%'],
];
const AUTHENTICATION = [
  ['2FA enrolled', 203, 82, 285],
  ['Not enrolled', 40, 41, 81],
  ['2FA enforced', 240, 123, 363],
  ['Not enforced', 3, 0, 3],
  ['Enrollment rate', '83.54%', '66.67%', '77.87%'],
  ['Enforcement rate', '98.77%', '100%', '99.18%'],
];
const PHONE_LINES = [
  ['FCCS', 62, 12, 74],
  ['La Necar', 28, 4, 32],
  ['Combined', 90, 16, 106],
];
const VPN_GROUPS = [
  'La Necar Finance Team', 'Communication Team', 'Intake VPN', 'Executive Assistant',
  'FCCS Finance Team', 'Marketing Team', 'La Necar Human Resources', 'La Necar Logistics LLC',
  'IT Department', 'FCCS Human Resources', 'Intake Department', 'FCCS Administrator',
];

function ServiceTable({ columns, rows, fill = false }: { columns: string[]; rows: (string | number)[][]; fill?: boolean }) {
  return (
    <table className={fill ? 'r26-ops-table r26-ops-table-fill' : 'r26-ops-table'}>
      <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.map(([label, ...values]) => (
        <tr key={label}><th scope="row">{label}</th>{values.map((value, index) => <td key={columns[index + 1]}>{value}</td>)}</tr>
      ))}</tbody>
    </table>
  );
}

export function ServiceOverview() {
  return (
    <Slide section="04" sectionLabel="3rd Party Services" title="Third-party service directory"
      lede={`${PROVIDERS.length} managed services across seven operational areas.`}>
      <div className="r26-ops-split r26-directory-layout">
        <Reveal>
          <div className="panel r26-ops-directory">
            <ServiceTable columns={['Provider', 'Department or users', 'Operational purpose']} rows={PROVIDERS} />
            <p className="r26-ops-note">IT handles configuration, access management, technical support and vendor coordination. Snapshot as of 11 December 2026.</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <section className="panel r26-ops-panel">
            <div className="r26-report-stat"><strong>{PROVIDERS.length}</strong><span>managed providers</span></div>
            <ReportBars title="Providers by primary use" max={6} colorful rows={[
              { label: 'Marketing', values: [4] },
              { label: 'Cloud, hosting and databases', values: [5] },
              { label: 'Used by all departments', values: [2] },
              { label: 'Specialist services', values: [4] },
            ]} />
            <p className="r26-ops-note">Specialist services cover remote access, notifications, transcription and website accessibility.</p>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

export function WorkspaceAccounts() {
  return (
    <Slide section="04" sectionLabel="3rd Party Services · Google Workspace" title="Email accounts and administration">
      <div className="r26-ops-split">
        <Reveal>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Account status</h3>
            <ServiceTable columns={['Account status', ...ORGANIZATIONS]} rows={ACCOUNTS} />
            <ReportBars title="Account status by organization" max={400} series={['Active', 'Suspended']} rows={[
              { label: 'FCCS', values: [241, 2] }, { label: 'La Necar', values: [116, 7] }, { label: 'Combined', values: [357, 9] },
            ]} />
            <p className="r26-ops-note">FCCS holds 66.39% of registered accounts. Overall, 9 accounts are suspended (2.46%).</p>
            <p className="r26-ops-note">Includes department and device accounts. Excludes deleted accounts and cumulative changes during the year.</p>
          </section>
        </Reveal>
        <Reveal delay={0.12}>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Administration across both organizations</h3>
            <ul className="r26-ops-list">
              <li><strong>Google Workspace</strong><br />Manage Gmail, collaboration, and information across FCCS and La Necar.</li>
              <li><strong>Shared folders and access</strong><br />Organize department folders and review Google Drive and file permissions.</li>
              <li><strong>Account lifecycle</strong><br />Create, suspend and restore accounts. Revoke access during offboarding and implement periodic sign-outs.</li>
              <li><strong>Subscription upgrade</strong><br />Moved from Business Standard to Enterprise Standard in 2026 to support administration and security.</li>
            </ul>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

export function WorkspaceAuthentication() {
  return (
    <Slide section="04" sectionLabel="3rd Party Services · Google Workspace" title="Authentication and account security">
      <div className="r26-ops-split">
        <Reveal>
          <section className="panel r26-ops-panel">
            <h3 className="h3">2FA by organization</h3>
            <ServiceTable columns={['Security indicator', ...ORGANIZATIONS]} rows={AUTHENTICATION} fill />
            <p className="r26-ops-note">Enforcement counts accounts subject to the policy. Enrollment counts those that have completed setup.</p>
          </section>
        </Reveal>
        <Reveal delay={0.12}>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Policy and follow-up</h3>
            <p className="p">After a phishing email attack originating from the La Necar website, IT introduced mandatory 2FA and a mandatory 90-day password reset cycle.</p>
            <ReportBars title="Enrollment and enforcement" max={100} unit="%" colorful rows={[
              { label: 'Enrollment', values: [77.87] }, { label: 'Enforcement', values: [99.18] },
            ]} />
            <p className="r26-ops-note">Prioritize active users among the 81 unenrolled accounts. Review legitimate exceptions, monitor password compliance, and continue enrollment and authentication support.</p>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

export function OomaOffice() {
  return (
    <Slide section="04" sectionLabel="3rd Party Services · Ooma" title="Ooma Office"
      lede="Department-owned numbers support continuity during staff transitions.">
      <div className="r26-ops-split">
        <Reveal>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Telephone line inventory</h3>
            <ServiceTable columns={['Organization', 'Voice', 'Virtual fax', 'Total']} rows={PHONE_LINES} />
            <ReportBars title="Voice and fax lines on a common scale" max={110} series={['Voice', 'Virtual fax']} rows={[
              { label: 'FCCS', values: [62, 12] }, { label: 'La Necar', values: [28, 4] }, { label: 'Combined', values: [90, 16] },
            ]} />
            <p className="r26-ops-note">Voice represents 84.91% of all lines. FCCS holds 69.81% of the inventory.</p>
            <p className="r26-ops-note">The 106 lines are an inventory count. Annual call volume is outside this measure.</p>
          </section>
        </Reveal>
        <Reveal delay={0.12}>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Departmental ownership</h3>
            <ServiceTable columns={['Previous structure', 'Implemented structure']} rows={[
              ['Employee-owned number', 'Department-owned number'],
              ['Renamed when staff changed', 'Consistent department identity'],
              ['Repeated administrative changes', 'Less repetitive reconfiguration'],
            ]} />
            <ul className="r26-ops-list">
              <li>Administered accounts and extensions, call routing, IVR, onboarding and technical support.</li>
              <li>Updated automated reception messages and call redirects to improve departmental routing.</li>
            </ul>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

const CLOUD_SERVICES = [
  ['AWS', 'Compute and app hosting'],
  ['Google Cloud', 'Cloud services and APIs'],
  ['Vercel', 'App deployment and hosting'],
  ['TiDB', 'Managed MySQL-compatible database'],
  ['Cloudflare', 'R2 file storage'],
] as const;

const SECURITY_WORK = [
  ['Phishing response', 'Helped staff identify, report and respond.'],
  ['Authentication', 'Mandatory 2FA and 90-day password resets.'],
  ['Access management', 'Reviewed Drive and VPN access. Revoked access where needed.'],
  ['IT Forms recovery', 'Restored the compromised site.'],
  ['Continuity checks', 'Review exceptions, passwords and VPN use. Monitor websites and test recovery.'],
] as const;

function ServiceNetwork({ icon: HubIcon, items }: { icon: LucideIcon; items: readonly (readonly [string, string])[] }) {
  return (
    <div className="r26-service-network">
      <div className="r26-service-network-hub" aria-hidden="true"><HubIcon size={48} strokeWidth={1.65} /></div>
      <dl>
        {items.map(([name, description]) => <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}
      </dl>
    </div>
  );
}

export function VpnAndHosting() {
  return (
    <Slide section="04" sectionLabel="3rd Party Services" title="Remote access and hosting">
      <div className="r26-ops-split r26-ops-equal">
        <Reveal>
          <section className="panel r26-ops-panel">
            <h3 className="h3">NordLayer VPN</h3>
            <div className="r26-report-stat"><strong>72</strong><span>maximum devices across 12 accounts</span></div>
            <ul className="r26-ops-vpn">
              {VPN_GROUPS.map((group) => <li key={group}><span>{group}</span><strong>6</strong></li>)}
            </ul>
            <p className="r26-ops-note">Each account allows six devices. The source reports theoretical capacity. Actual utilization remains to be reviewed.</p>
          </section>
        </Reveal>
        <Reveal delay={0.12}>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Cloud infrastructure</h3>
            <ServiceNetwork icon={Cloud} items={CLOUD_SERVICES} />
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

export function ServiceOperations() {
  return (
    <Slide section="04" sectionLabel="3rd Party Services" title="Technical support and security response">
      <div className="r26-ops-split">
        <Reveal>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Day-to-day support</h3>
            <ServiceTable columns={['Area', 'Activities']} fill rows={[
              ['Email and authentication', 'Account setup, password resets, suspension, 2FA enrollment and troubleshooting, and access restoration.'],
              ['Telephone', 'Account configuration, extensions and troubleshooting.'],
              ['Devices and printers', 'Lenovo tablets, computers, printer configuration and staff access.'],
              ['VPN and software', 'Remote connectivity and application configuration and troubleshooting.'],
              ['Websites', 'Content updates, page development, forms, email delivery, hosting, security, accessibility and troubleshooting.'],
              ['Onboarding and offboarding', 'Account setup, suspension and access revocation.'],
            ]} />
          </section>
        </Reveal>
        <Reveal delay={0.12}>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Security and continuity</h3>
            <ServiceNetwork icon={ShieldCheck} items={SECURITY_WORK} />
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

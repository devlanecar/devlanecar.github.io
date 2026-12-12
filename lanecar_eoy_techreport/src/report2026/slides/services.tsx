import { Reveal, Slide } from '../components/kit';

const PROVIDERS = [
  ['Google Workspace', 'All departments', 'Email, collaboration and security'],
  ['Ooma Office', 'All departments', 'Voice and virtual fax'],
  ['DialMyCalls', 'La Necar Customer Support and Communication', 'Mass communication and notifications'],
  ['NordLayer', 'Departmental teams and authorized staff', 'Secure remote access'],
  ['AWS', 'IT / Development', 'Cloud infrastructure and hosting'],
  ['Google Cloud Platform', 'IT / Development', 'Cloud services and APIs'],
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

function ServiceTable({ columns, rows }: { columns: string[]; rows: (string | number)[][] }) {
  return (
    <table className="r26-ops-table">
      <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.map(([label, ...values]) => (
        <tr key={label}><th scope="row">{label}</th>{values.map((value, index) => <td key={columns[index + 1]}>{value}</td>)}</tr>
      ))}</tbody>
    </table>
  );
}

function Rates({ metrics }: { metrics: { label: string; value: number; detail: string }[] }) {
  return (
    <div className="r26-ops-rates">
      {metrics.map(({ label, value, detail }) => (
        <div key={label}>
          <div className="r26-ops-rate-label"><strong>{label}</strong><strong>{value.toFixed(2)}%</strong></div>
          <div className="r26-ops-meter" aria-hidden="true"><span style={{ width: `${value}%` }} /></div>
          <p>{detail}</p>
        </div>
      ))}
    </div>
  );
}

export function ServiceOverview() {
  return (
    <Slide section="04" sectionLabel="3rd Party Services" title="Third-party service directory"
      lede="13 managed services across seven operational areas.">
      <Reveal>
        <div className="panel r26-ops-directory">
          <ServiceTable columns={['Provider', 'Department or users', 'Operational purpose']} rows={PROVIDERS} />
          <p className="r26-ops-note">IT handles configuration, access management, technical support and vendor coordination. Snapshot as of 11 December 2026.</p>
        </div>
      </Reveal>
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
            <Rates metrics={[
              { label: 'FCCS share of registered accounts', value: 66.39, detail: '243 FCCS and 123 La Necar accounts, 366 combined.' },
              { label: 'Active accounts across both organizations', value: 97.54, detail: '357 active and 9 suspended (2.46%).' },
            ]} />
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
            <ServiceTable columns={['Security indicator', ...ORGANIZATIONS]} rows={AUTHENTICATION} />
            <p className="r26-ops-note">Enforcement counts accounts subject to the policy. Enrollment counts those that have completed setup.</p>
          </section>
        </Reveal>
        <Reveal delay={0.12}>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Policy and follow-up</h3>
            <p className="p">After a phishing email attack originating from the La Necar website, IT introduced mandatory 2FA and a mandatory 90-day password reset cycle.</p>
            <Rates metrics={[
              { label: '2FA enrollment', value: 77.87, detail: '285 enrolled. 81 still to enroll.' },
              { label: '2FA enforcement', value: 99.18, detail: '363 enforced. 3 accounts outside enforcement.' },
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
            <Rates metrics={[
              { label: 'Voice share of all lines', value: 84.91, detail: '90 voice lines and 16 virtual fax lines (15.09%).' },
              { label: 'FCCS share of all lines', value: 69.81, detail: '74 FCCS and 32 La Necar lines (30.19%).' },
            ]} />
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

export function VpnAndHosting() {
  return (
    <Slide section="04" sectionLabel="3rd Party Services" title="Remote access and hosting">
      <div className="r26-ops-split r26-ops-equal">
        <Reveal>
          <section className="panel r26-ops-panel">
            <h3 className="h3">NordLayer VPN</h3>
            <p className="p">12 departmental and functional accounts, up to six devices per account.</p>
            <ul className="r26-ops-vpn">
              {VPN_GROUPS.map((group) => <li key={group}><span>{group}</span><strong>6</strong></li>)}
            </ul>
            <p className="r26-ops-note">72 devices is the theoretical capacity. Actual utilization remains to be reviewed.</p>
          </section>
        </Reveal>
        <Reveal delay={0.12}>
          <section className="panel r26-ops-panel">
            <h3 className="h3">Cloud infrastructure</h3>
            <ul className="r26-ops-list">
              <li><strong>AWS and Google Cloud</strong><br />Infrastructure, application hosting, server administration, APIs and service accounts.</li>
              <li><strong>Bluehost</strong><br />Website hosting, domains and related troubleshooting.</li>
              <li><strong>Operating focus</strong><br />Availability, maintenance, access management, security and continuity.</li>
            </ul>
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
            <ServiceTable columns={['Area', 'Activities']} rows={[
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
            <ul className="r26-ops-list">
              <li>Helped staff identify, report and respond to phishing. Introduced mandatory 2FA and the 90-day reset policy.</li>
              <li>Reviewed Drive permissions, administered VPN access, suspended accounts and revoked access where needed.</li>
              <li>Recovered Chepperd Forms. Follow-up covers authentication exceptions, password compliance, VPN accountability, website monitoring and recovery testing.</li>
            </ul>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

import { FolderOpen, KeyRound, Mail, PhoneCall, ShieldCheck } from 'lucide-react';
import { Reveal, Slide } from '../components/kit';

const GOOGLE_SERVICES = [
  { icon: Mail, title: 'Gmail accounts', detail: 'Manage Gmail accounts across FCCS and La Necar.' },
  { icon: FolderOpen, title: 'Department folders', detail: 'Organize and manage shared folders across departments.' },
  { icon: KeyRound, title: 'Access controls', detail: 'Manage permissions for department folders and shared files.' },
  { icon: ShieldCheck, title: 'Account and email security', detail: 'Handle password resets and two-factor authentication (2FA), respond to phishing attacks, and implement periodic sign-outs.' },
];

const OOMA = [
  { organization: 'FCCS', voice: 62, virtualFax: 12 },
  { organization: 'La Necar', voice: 28, virtualFax: 4 },
];

export function ServiceOverview() {
  return (
    <Slide section="04" sectionLabel="3rd Party Services" title="Google Workspace and Ooma">
      <div className="r26-services">
        <Reveal>
          <section className="panel r26-service-google">
            <h3 className="h3">Google Workspace</h3>
            <ul>
              {GOOGLE_SERVICES.map(({ icon: Icon, title, detail }) => (
                <li key={title}>
                  <Icon size={34} aria-hidden="true" />
                  <div>
                    <h4>{title}</h4>
                    <p className="p">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
        <Reveal delay={0.12}>
          <section className="panel r26-service-ooma">
            <div className="r26-ooma-heading">
              <h3 className="h3">Ooma</h3>
              <PhoneCall size={42} aria-hidden="true" />
            </div>
            <div className="r26-ooma-organizations">
              {OOMA.map(({ organization, voice, virtualFax }) => {
                const total = voice + virtualFax;
                return (
                  <section key={organization} className="r26-ooma-organization">
                    <h4>{organization}</h4>
                    <dl className="r26-ooma-counts">
                      <div><dt>Voice</dt><dd>{voice}</dd></div>
                      <div><dt>Virtual Fax</dt><dd>{virtualFax}</dd></div>
                      <div><dt>Total</dt><dd>{total}</dd></div>
                    </dl>
                    <div className="r26-ooma-bar" aria-hidden="true"><span style={{ width: `${voice / total * 100}%` }} /></div>
                  </section>
                );
              })}
            </div>
          </section>
        </Reveal>
      </div>
    </Slide>
  );
}

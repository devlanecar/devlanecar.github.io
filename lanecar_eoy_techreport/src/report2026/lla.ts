/**
 * Language Learning Application (LLA) — content transcribed from
 * eoy_2026_techreport/source-data/Language Learning App Report/
 *   FCCS_2026_Language_Learning_Application_Report.docx   (status as of 7 Dec 2026)
 *
 * Kept as structured data (not generated) because the source is a narrative document.
 */

export type LlaState = 'implemented' | 'prepared' | 'submitted' | 'confirm' | 'evaluate' | 'pending';

export const LLA_META = {
  stage: 'Core development implemented; deployment and UAT pending',
  preparedBy: 'Okikiolajesu Oyinlola',
  role: 'Software Developer',
  asOf: '7 December 2026',
};

export const LLA_OBJECTIVES = [
  'Centralized platform for structured language education',
  'Independent learning: lessons, vocabulary, pronunciation, assessments',
  'Progress tracking and gamification to encourage consistency',
  'Administrators manage content and users independently',
  'Secure, maintainable, scalable base for future expansion',
];

export const LLA_ACHIEVEMENTS = [
  'PHP frontend + Java Spring Boot backend, integrated over REST',
  'Administrator and Learner modules with role-based access control',
  'Structured lessons, vocabulary, flashcards, quizzes and progress tracking',
  'Visual lesson and quiz builders with real-time learner previews',
  'Browser audio recording, upload and pronunciation playback',
  'Admin reports, insights and content-health monitoring',
  'Multilingual content management; English/Spanish interface',
  'Responsive layouts across desktop and mobile browsers',
  'Company GitHub arrangements; AWS deployment plan prepared',
  'Brand-name and domain shortlist submitted to management',
];

export const LLA_LEARNER_MODULES: [string, string][] = [
  ['Dashboard', 'Progress, XP, streaks and recent activity'],
  ['Language selection', 'Select and switch supported languages'],
  ['Learning system', 'Lessons by language and proficiency level'],
  ['Vocabulary & flashcards', 'Words, translations, pronunciation, revision'],
  ['Practice & assessments', 'Interactive exercises and quizzes with feedback'],
  ['Pronunciation & listening', 'Audio playback and listening activities'],
  ['Progress & achievements', 'Completion, scores and milestones'],
  ['Profile', 'Personal and application preferences'],
];

export const LLA_ADMIN_MODULES: [string, string][] = [
  ['Dashboard & users', 'Statistics and learner account management'],
  ['Languages & lessons', 'Manage, sequence and publish content'],
  ['Visual lesson builder', 'Create and preview structured activities'],
  ['Vocabulary management', 'Words, translations, pronunciation assets'],
  ['Quizzes & visual builder', 'Create, reorder, preview and publish'],
  ['Media management', 'Record, upload, preview and manage audio'],
  ['Reports & insights', 'Engagement, progress, assessment performance'],
  ['Content health & imports', 'Find incomplete content; structured imports'],
  ['Admin profile', 'Supported account preferences'],
];

/** Access control matrix. Values: 'yes' | 'no' | free text shown as a tag. */
export const LLA_ACCESS: [string, string, string][] = [
  ['Login and personal profile', 'yes', 'yes'],
  ['User account management', 'yes', 'no'],
  ['Language management', 'yes', 'no'],
  ['Language selection for learning', 'Preview', 'yes'],
  ['Lesson creation and publication', 'yes', 'no'],
  ['Lesson participation', 'Preview only', 'yes'],
  ['Vocabulary management', 'yes', 'no'],
  ['Vocabulary practice', 'Preview only', 'yes'],
  ['Quiz creation and management', 'yes', 'no'],
  ['Quiz participation', 'Preview only', 'yes'],
  ['Audio recording and uploads', 'yes', 'no'],
  ['Audio playback', 'yes', 'yes'],
  ['Progress monitoring', 'Admin overview', 'Own progress'],
  ['Application-wide reports', 'yes', 'no'],
  ['Content health and imports', 'yes', 'no'],
];

export const LLA_SECURITY = [
  'JWT authentication and role-based authorization',
  'Protected administrative endpoints',
  'Server-side sessions',
  'Controlled account creation: public self-registration is disabled',
  'Input and media validation',
];
export const LLA_QA = {
  tests: 119,
  note: 'Backend regression tests passing in a previous audit. This is a historical result, not a fresh release certification.',
  outstanding: ['Final deployed regression testing', 'Security validation', 'Formal user acceptance testing (UAT)'],
};

export interface Layer {
  id: string;
  name: string;
  tech: string[];
  role: string;
}
export const LLA_LAYERS: Layer[] = [
  { id: 'pres', name: 'Presentation', tech: ['PHP', 'Custom MVC', 'HTML5', 'CSS3', 'JavaScript'], role: 'Learner and administrator interfaces, session handling, API communication' },
  { id: 'app', name: 'Application', tech: ['Java', 'Spring Boot', 'REST APIs', 'Spring Security + JWT', 'Swagger / OpenAPI', 'Maven'], role: 'Authentication, business logic, learning workflows, assessments, reporting, media' },
  { id: 'data', name: 'Data', tech: ['TiDB Cloud (MySQL-compatible)', 'Spring Data JPA', 'Hibernate'], role: 'Users, learning content, results, progress and media references' },
];
export const LLA_TOOLING = ['Docker', 'Git · GitHub (FCCS organization)', 'IntelliJ IDEA', 'Visual Studio Code', 'Browser MediaRecorder API'];

export const LLA_AWS: [string, string][] = [
  ['Frontend + backend hosting', 'Amazon ECS Fargate (separate services)'],
  ['Container registry', 'Amazon ECR'],
  ['Traffic management', 'AWS Application Load Balancer'],
  ['Database', 'TiDB Cloud'],
  ['Persistent media', 'Cloudflare R2 or Amazon S3'],
  ['Domain and DNS', 'Cloudflare'],
  ['HTTPS certificates', 'AWS Certificate Manager'],
  ['Credentials', 'AWS Secrets Manager'],
  ['Monitoring', 'Amazon CloudWatch'],
  ['Deployment automation', 'GitHub Actions'],
];

/** Year-end status board, as of 7 December 2026 (20 workstreams). */
export const LLA_STATUS: { name: string; state: LlaState; note?: string }[] = [
  { name: 'Core frontend and backend', state: 'implemented' },
  { name: 'Authentication and access control', state: 'implemented' },
  { name: 'Learner and Administration modules', state: 'implemented' },
  { name: 'Lessons, vocabulary and flashcards', state: 'implemented' },
  { name: 'Quizzes and visual content builders', state: 'implemented' },
  { name: 'Audio recording and playback', state: 'implemented' },
  { name: 'Progress tracking and gamification', state: 'implemented' },
  { name: 'Reports and content health', state: 'implemented' },
  { name: 'English and Spanish localization', state: 'implemented' },
  { name: 'Curriculum management capabilities', state: 'implemented' },
  { name: 'AWS deployment planning', state: 'prepared' },
  { name: 'Brand and domain selection', state: 'submitted', note: 'With management' },
  { name: 'Company GitHub repositories', state: 'confirm', note: 'Backend copy set up; confirm frontend repo' },
  { name: 'External curriculum import integration', state: 'evaluate', note: 'Further evaluation required' },
  { name: 'Official educational content population', state: 'pending' },
  { name: 'Clean production database preparation', state: 'pending' },
  { name: 'Persistent cloud media storage', state: 'pending', note: 'Integration and verification' },
  { name: 'AWS application deployment', state: 'pending' },
  { name: 'Formal User Acceptance Testing', state: 'pending' },
  { name: 'Production release', state: 'pending' },
];

export const LLA_CHALLENGES: { name: string; text: string; status: 'addressed' | 'progress' | 'open' }[] = [
  { name: 'Curriculum availability', text: 'Sourcing licensed, structured content needs review. Builders and external-resource research support future population.', status: 'open' },
  { name: 'Database connectivity & schema', text: 'Cloud connectivity and schema compatibility needed configuration refinement. Clean production initialization still required.', status: 'progress' },
  { name: 'Frontend / backend integration', text: 'Separate technologies raised auth and session questions. Addressed with REST APIs, JWT and centralized configuration.', status: 'addressed' },
  { name: 'Audio & multimedia', text: 'Browser recording and validation are done. Persistent cloud storage is still to be integrated and verified.', status: 'progress' },
  { name: 'Content administration', text: 'Many lesson and question formats outgrew simple forms. Visual builders, previews and ordering simplified it.', status: 'addressed' },
  { name: 'Responsive usability', text: 'Different screen sizes required layout and navigation refinement. Responsive improvements shipped.', status: 'addressed' },
  { name: 'Deployment infrastructure', text: 'Hosting, networking, security and storage must be coordinated. An AWS working plan lists dependencies and acceptance checks.', status: 'progress' },
  { name: 'Brand & domain selection', text: 'Names and domain availability need approval and verification. A shortlist is with management.', status: 'open' },
];

export const LLA_BENEFITS = [
  'Central control of language-learning activity and educational resources',
  'Greater flexibility in delivering structured digital education',
  'Clear visibility into learner engagement and performance',
  'Less developer dependency for routine content administration',
  'Organizational control over application data and future development',
  'Reusable infrastructure for more languages and initiatives',
];

/** Priorities from section 14 of the LLA report. */
export const LLA_2027 = {
  deploy: [
    'Finalize branding and domain registration under company ownership',
    'Complete AWS configuration, persistent media and clean database initialization',
    'Configure HTTPS, security, monitoring and backups',
    'End-to-end testing and formal UAT; address feedback',
    'Operational documentation and technical handover',
  ],
  content: [
    'Source and approve official English and Spanish curricula',
    'Populate lessons, vocabulary, assessments and pronunciation via the admin platform',
    'Evaluate licensed external resources; improve import validation',
    'Add languages and proficiency levels as needed',
  ],
  enhance: [
    'Advanced analytics, personalized learning, speech recognition, conversational practice',
    'Learning reminders, certificates and dedicated mobile apps',
    'Formal accessibility and usability assessments',
    'Monitoring, security reviews, dependency updates, cost oversight',
  ],
};

/** EMS / fleet platform: carried forward from the 2025 year-end report (no 2026 update in the source pack). */
export const EMS_2025 = {
  stack: 'Next.js 14 · React · Tailwind CSS · MySQL + Drizzle ORM',
  progress: [
    ['Frontend setup', 85],
    ['Database schema', 90],
    ['Feature implementation', 80],
  ] as [string, number][],
  note: 'Core architecture committed to GitHub; fleet features under consideration.',
};

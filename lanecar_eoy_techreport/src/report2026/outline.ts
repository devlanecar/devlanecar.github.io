/**
 * Deck outline. Order here == order of slides. The Content slide reads page
 * numbers from this list so it can never drift out of sync with the deck.
 */
export type SectionId = 'front' | 'web' | 'software' | 'hardware' | 'services' | 'outlook' | 'appendix';

export interface OutlineItem {
  id: string;
  title: string;
  section: SectionId;
}

export const OUTLINE: OutlineItem[] = [
  { id: 'cover', title: 'Cover', section: 'front' },
  { id: 'contents', title: 'Content', section: 'front' },
  { id: 'summary', title: 'Executive summary', section: 'front' },

  { id: 'div-web', title: 'Part 01 · Websites', section: 'web' },
  { id: 'fc-website', title: 'FCCS Website', section: 'web' },
  { id: 'fc-overview', title: 'FCCS · Audience & engagement', section: 'web' },
  { id: 'fc-acquisition', title: 'FCCS · Acquisition', section: 'web' },
  { id: 'fc-content', title: 'FCCS · Content map', section: 'web' },
  { id: 'fc-quality', title: 'FCCS · Traffic quality & hygiene', section: 'web' },
  { id: 'ln-website', title: 'La Necar Website', section: 'web' },
  { id: 'ln-search', title: 'La Necar · Search performance', section: 'web' },
  { id: 'ln-audience', title: 'La Necar · Audience', section: 'web' },
  { id: 'ln-pages', title: 'La Necar · Pages & queries', section: 'web' },
  { id: 'ln-demand', title: 'La Necar · Search demand by page group', section: 'web' },
  { id: 'ln-opportunity', title: 'La Necar · Opportunity map', section: 'web' },
  { id: 'ln-opportunity-chart', title: 'La Necar · Search position and click-through rate', section: 'web' },

  { id: 'div-software', title: 'Part 02 · Web Apps', section: 'software' },
  { id: 'portfolio', title: 'Web app portfolio', section: 'software' },
  { id: 'technology', title: 'Technology Stack', section: 'software' },
  { id: 'app-adoption', title: 'User Adoption', section: 'software' },
  { id: 'scimik-preview', title: 'Scimik', section: 'software' },
  { id: 'scimik-features', title: 'Scimik · Features & roles', section: 'software' },
  { id: 'scimik-usage', title: 'Scimik · Audit activity', section: 'software' },
  { id: 'scimik-integrations', title: 'Scimik · Integrations', section: 'software' },
  { id: 'scimik-timeline', title: 'Scimik · Current Timeline', section: 'software' },
  { id: 'chepperd-preview', title: 'Chepperd360', section: 'software' },
  { id: 'chepperd-features', title: 'Chepperd360 · Features & roles', section: 'software' },
  { id: 'chepperd-usage', title: 'Chepperd360 · Audit activity', section: 'software' },
  { id: 'chepperd-integrations', title: 'Chepperd360 · Integrations', section: 'software' },
  { id: 'chepperd-timeline', title: 'Chepperd360 · Current Timeline', section: 'software' },
  { id: 'audit-numbers', title: 'App Usage', section: 'software' },
  { id: 'app-in-progress', title: 'In Progress', section: 'software' },
  { id: 'lla-preview', title: 'Language Learning App', section: 'software' },
  { id: 'lla-overview', title: 'LLA · Overview & achievements', section: 'software' },
  { id: 'lla-modules', title: 'LLA · Product modules', section: 'software' },
  { id: 'lla-architecture', title: 'LLA · Architecture & hosting plan', section: 'software' },
  { id: 'lla-access', title: 'LLA · Account security & quality', section: 'software' },
  { id: 'lla-timeline', title: 'Language Learning App · Current Timeline', section: 'software' },
  { id: 'more-apps', title: 'We worked on more apps', section: 'software' },
  { id: 'help-desk-preview', title: 'IT Help Desk', section: 'software' },
  { id: 'help-desk-timeline', title: 'IT Help Desk · Current Timeline', section: 'software' },
  { id: 'games-preview', title: 'FCCS Interactive Games Hub', section: 'software' },
  { id: 'games-timeline', title: 'FCCS Interactive Games Hub · Current Timeline', section: 'software' },
  { id: 'project-delivery', title: 'Extra Project Delivery', section: 'software' },
  { id: 'app-status', title: 'Web Apps · Year-end status board', section: 'software' },

  { id: 'div-hardware', title: 'Part 03 · Hardware', section: 'hardware' },
  { id: 'hw-tablets', title: 'Hardware · Tablets', section: 'hardware' },
  { id: 'hw-training', title: 'Hardware · Device support and staff training', section: 'hardware' },
  { id: 'hw-inventory', title: 'Hardware · Printer and scanner inventory', section: 'hardware' },
  { id: 'hw-scan', title: 'Hardware · Scan activity', section: 'hardware' },
  { id: 'hw-email', title: 'Hardware · Email Print', section: 'hardware' },
  { id: 'hw-heatmap', title: 'Hardware · Device activity map', section: 'hardware' },
  { id: 'hw-watchlist', title: 'Hardware · Printer maintenance priorities', section: 'hardware' },
  { id: 'printer-activity', title: 'Printer activity', section: 'hardware' },
  { id: 'numbers', title: '2026 by the numbers', section: 'hardware' },
  { id: 'leaderboard', title: '2026 leaderboard', section: 'hardware' },

  { id: 'div-services', title: 'Part 04 · 3rd Party Services', section: 'services' },
  { id: 'services-overview', title: 'Third-party service directory', section: 'services' },
  { id: 'workspace-accounts', title: 'Google Workspace · Email accounts and administration', section: 'services' },
  { id: 'workspace-auth', title: 'Google Workspace · Authentication and account security', section: 'services' },
  { id: 'ooma-office', title: 'Ooma Office', section: 'services' },
  { id: 'vpn-hosting', title: 'Remote access and hosting', section: 'services' },
  { id: 'service-operations', title: 'Technical support and security response', section: 'services' },

  { id: 'div-outlook', title: 'Part 05 · Outlook', section: 'outlook' },
  { id: 'industry-trends', title: 'Industry Trends', section: 'outlook' },
  { id: 'roadmap', title: '2027 priorities', section: 'outlook' },
  { id: 'operating-roadmap', title: 'Proposed operating roadmap', section: 'outlook' },
  { id: 'operating-review', title: 'Operational measures and follow-up', section: 'outlook' },
  { id: 'challenges', title: 'Challenges', section: 'outlook' },
  { id: 'budget', title: 'Software project budgets', section: 'outlook' },
  { id: 'team', title: 'IT team', section: 'outlook' },
  { id: 'sources', title: 'Sources & data notes', section: 'appendix' },
  { id: 'closing', title: 'Thank you', section: 'appendix' },
];

export const pageOf = (id: string) => OUTLINE.findIndex((o) => o.id === id) + 1;
export const rangeOf = (section: SectionId) => {
  const idx = OUTLINE.map((o, i) => (o.section === section ? i + 1 : 0)).filter(Boolean);
  return [idx[0], idx[idx.length - 1]] as const;
};

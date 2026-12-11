import type { ComponentType } from 'react';
import { OUTLINE } from '../outline';
import { ApplicationIntegrations, ChepperdActivity, ChepperdFeatures, Portfolio, ScimikActivity, ScimikFeatures, Technology } from './apps';
import { Challenges, Closing, ProjectBudget, Roadmap, Sources, Team } from './closing';
import { Contents, Cover, DividerHardware, DividerOutlook, DividerServices, DividerSoftware, DividerWeb, Numbers, Summary } from './front';
import { HwEmail, HwHeatmap, HwInventory, HwScan, HwTablets, HwWatchlist, Leaderboard } from './hardware';
import { ServiceOverview } from './services';
import { LlaAccess, LlaArchitecture, LlaModules, LlaOverview, LlaStatus } from './software';
import { FcAcquisition, FcContent, FcOverview, FcQuality, LnAudience, LnDemand, LnOpportunity, LnPages, LnSearch } from './web';

const MAP: Record<string, ComponentType> = {
  cover: Cover, contents: Contents, summary: Summary, numbers: Numbers,
  'div-web': DividerWeb, 'ln-search': LnSearch, 'ln-audience': LnAudience, 'ln-pages': LnPages, 'ln-demand': LnDemand, 'ln-opportunity': LnOpportunity,
  'fc-overview': FcOverview, 'fc-acquisition': FcAcquisition, 'fc-content': FcContent, 'fc-quality': FcQuality,
  'div-software': DividerSoftware, portfolio: Portfolio, 'chepperd-usage': ChepperdActivity, 'scimik-usage': ScimikActivity,
  'chepperd-features': ChepperdFeatures, 'scimik-features': ScimikFeatures, 'app-integrations': ApplicationIntegrations,
  technology: Technology, 'lla-overview': LlaOverview, 'lla-modules': LlaModules,
  'lla-architecture': LlaArchitecture, 'lla-access': LlaAccess, 'lla-status': LlaStatus,
  'div-hardware': DividerHardware, 'hw-inventory': HwInventory, 'hw-scan': HwScan, 'hw-heatmap': HwHeatmap, 'hw-email': HwEmail,
  'hw-watchlist': HwWatchlist, 'hw-tablets': HwTablets, leaderboard: Leaderboard,
  'div-services': DividerServices, 'services-overview': ServiceOverview,
  'div-outlook': DividerOutlook, roadmap: Roadmap, challenges: Challenges, budget: ProjectBudget, team: Team, sources: Sources, closing: Closing,
};

export const SLIDES = OUTLINE.map((o) => {
  const Component = MAP[o.id];
  if (!Component) throw new Error(`No slide component registered for "${o.id}"`);
  return { ...o, Component };
});

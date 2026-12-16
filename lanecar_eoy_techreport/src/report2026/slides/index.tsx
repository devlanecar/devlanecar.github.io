import type { ComponentType } from 'react';
import { OUTLINE } from '../outline';
import type { OutlineItem } from '../outline';
import { Adoption } from './adoption';
import { ChepperdSection, GamesSection, HelpDeskSection, LlaSection, ScimikSection } from './app-sections';
import { AppStatusBoard, AppUsage, ChepperdActivity, ChepperdFeatures, ChepperdIntegrations, InProgress, MoreApps, Portfolio, ScimikActivity, ScimikFeatures, ScimikIntegrations, Technology } from './apps';
import { CHAT_BREAK_TITLE, ChatBreak } from './chat-break';
import { Challenges, Closing, ProjectBudget, Roadmap, Sources, Team } from './closing';
import { Contents, Cover, DividerHardware, DividerOutlook, DividerServices, DividerSoftware, DividerWeb, Numbers, Summary } from './front';
import { HwEmail, HwHeatmap, HwInventory, HwScan, HwTablets, HwWatchlist, Leaderboard, PrinterActivity } from './hardware';
import { OomaOffice, ServiceOperations, ServiceOverview, VpnAndHosting, WorkspaceAccounts, WorkspaceAuthentication } from './services';
import { HardwareTraining, IndustryTrends, OperatingReview, OperatingRoadmap, ProjectDelivery } from './updates';
import { LlaAccess, LlaArchitecture, LlaModules, LlaOverview } from './software';
import { FcAcquisition, FcContent, FcOverview, FcQuality, FcWebsite, LnAudience, LnDemand, LnOpportunity, LnPages, LnSearch, LnWebsite } from './web';

const MAP: Record<string, ComponentType> = {
  cover: Cover, contents: Contents, summary: Summary, numbers: Numbers,
  'audit-numbers': AppUsage, 'printer-activity': PrinterActivity, 'more-apps': MoreApps,
  'div-web': DividerWeb, 'ln-website': LnWebsite, 'ln-search': LnSearch, 'ln-audience': LnAudience, 'ln-pages': LnPages, 'ln-demand': LnDemand, 'ln-opportunity': LnOpportunity,
  'fc-website': FcWebsite, 'fc-overview': FcOverview, 'fc-acquisition': FcAcquisition, 'fc-content': FcContent, 'fc-quality': FcQuality,
  'div-software': DividerSoftware, portfolio: Portfolio, 'chepperd-usage': ChepperdActivity, 'scimik-usage': ScimikActivity,
  'chepperd-features': ChepperdFeatures, 'scimik-features': ScimikFeatures, 'scimik-integrations': ScimikIntegrations, 'chepperd-integrations': ChepperdIntegrations,
  'scimik-preview': ScimikSection.Preview, 'scimik-timeline': ScimikSection.Timeline,
  'chepperd-preview': ChepperdSection.Preview, 'chepperd-timeline': ChepperdSection.Timeline,
  'app-adoption': Adoption,
  'app-in-progress': InProgress,
  'lla-preview': LlaSection.Preview, 'lla-timeline': LlaSection.Timeline,
  'help-desk-preview': HelpDeskSection.Preview, 'help-desk-timeline': HelpDeskSection.Timeline,
  'games-preview': GamesSection.Preview, 'games-timeline': GamesSection.Timeline,
  technology: Technology, 'lla-overview': LlaOverview, 'lla-modules': LlaModules,
  'lla-architecture': LlaArchitecture, 'lla-access': LlaAccess, 'app-status': AppStatusBoard,
  'div-hardware': DividerHardware, 'hw-inventory': HwInventory, 'hw-scan': HwScan, 'hw-heatmap': HwHeatmap, 'hw-email': HwEmail,
  'hw-watchlist': HwWatchlist, 'hw-tablets': HwTablets, 'hw-training': HardwareTraining, leaderboard: Leaderboard,
  'project-delivery': ProjectDelivery,
  'div-services': DividerServices, 'services-overview': ServiceOverview, 'workspace-accounts': WorkspaceAccounts,
  'workspace-auth': WorkspaceAuthentication, 'ooma-office': OomaOffice, 'vpn-hosting': VpnAndHosting, 'service-operations': ServiceOperations,
  'div-outlook': DividerOutlook, 'industry-trends': IndustryTrends, roadmap: Roadmap, 'operating-roadmap': OperatingRoadmap,
  'operating-review': OperatingReview, challenges: Challenges, budget: ProjectBudget, team: Team, sources: Sources, closing: Closing,
};

export const SLIDES = OUTLINE.map((o) => {
  const Component = MAP[o.id];
  if (!Component) throw new Error(`No slide component registered for "${o.id}"`);
  return { ...o, Component };
});

type ViewerSlide = OutlineItem & { Component?: ComponentType; overviewTag?: string };

// Viewer-only entries are appended to preserve report numbering and exports.
export const VIDEO_SLIDE_INDEX = SLIDES.length;
export const CHAT_BREAK_SLIDE_INDEX = VIDEO_SLIDE_INDEX + 1;
export const VIEWER_SLIDES: ViewerSlide[] = [
  ...SLIDES,
  { id: 'video', title: '2026 IT Year-End Report video', section: 'front', overviewTag: 'Video' },
  { id: 'chat-break', title: CHAT_BREAK_TITLE, section: 'hardware', overviewTag: 'Chat break', Component: ChatBreak },
];

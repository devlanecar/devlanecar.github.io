import type { ComponentType } from 'react';
import { OUTLINE } from '../outline';
import { Closing, Roadmap, Sources } from './closing';
import { Contents, Cover, DividerHardware, DividerOutlook, DividerSoftware, DividerWeb, Numbers, Summary } from './front';
import { HwEmail, HwFleet, HwHeatmap, HwScan, HwWatchlist, Leaderboard } from './hardware';
import { LlaAccess, LlaArchitecture, LlaChallenges, LlaModules, LlaOverview, LlaStatus, Portfolio } from './software';
import { FcAcquisition, FcContent, FcOverview, FcQuality, LnAudience, LnOpportunity, LnPages, LnSearch } from './web';

const MAP: Record<string, ComponentType> = {
  cover: Cover, contents: Contents, summary: Summary, numbers: Numbers,
  'div-web': DividerWeb, 'ln-search': LnSearch, 'ln-audience': LnAudience, 'ln-pages': LnPages, 'ln-opportunity': LnOpportunity,
  'fc-overview': FcOverview, 'fc-acquisition': FcAcquisition, 'fc-content': FcContent, 'fc-quality': FcQuality,
  'div-software': DividerSoftware, portfolio: Portfolio, 'lla-overview': LlaOverview, 'lla-modules': LlaModules,
  'lla-architecture': LlaArchitecture, 'lla-access': LlaAccess, 'lla-status': LlaStatus, 'lla-challenges': LlaChallenges,
  'div-hardware': DividerHardware, 'hw-fleet': HwFleet, 'hw-scan': HwScan, 'hw-heatmap': HwHeatmap, 'hw-email': HwEmail,
  'hw-watchlist': HwWatchlist, leaderboard: Leaderboard,
  'div-outlook': DividerOutlook, roadmap: Roadmap, sources: Sources, closing: Closing,
};

export const SLIDES = OUTLINE.map((o) => {
  const Component = MAP[o.id];
  if (!Component) throw new Error(`No slide component registered for "${o.id}"`);
  return { ...o, Component };
});

import {
  isSiteLive,
  launchConfig,
  LaunchConfig,
  parseLaunchTimestamp,
} from '../../config/launchConfig.js';

export interface LaunchStatusPayload {
  isLive: boolean;
  comingSoonEnabled: boolean;
  launchDateTime: string | null;
  timezone: string;
  serverNow: number;
}

export function getLaunchStatus(
  nowMs: number = Date.now(),
  config: LaunchConfig = launchConfig
): LaunchStatusPayload {
  return {
    isLive: isSiteLive(nowMs, config),
    comingSoonEnabled: config.comingSoonEnabled,
    launchDateTime: config.launchDateTime,
    timezone: config.timezone,
    serverNow: nowMs,
  };
}

export function getRetryAfterSeconds(
  nowMs: number = Date.now(),
  config: LaunchConfig = launchConfig
): number {
  const targetMs = parseLaunchTimestamp(config);
  if (targetMs === null) {
    return 3600;
  }
  const diffSec = Math.ceil((targetMs - nowMs) / 1000);
  return Math.max(1, Math.min(diffSec, 86400));
}

export function applyComingSoonSeoHtml(html: string): string {
  const comingSoonHeadTags = [
    '<title>Saboo Foods — Coming Soon</title>',
    '<meta name="robots" content="noindex, nofollow" />',
    '<meta name="description" content="Something delicious is coming from Saboo Foods. Rooted in Nagpur. Made for snack lovers everywhere." />',
    '<meta property="og:title" content="Saboo Foods — Something Delicious Is Coming!" />',
    '<meta property="og:description" content="Rooted in Nagpur. Made for snack lovers everywhere. Get ready. We\'re almost there!" />',
    '<meta name="twitter:title" content="Saboo Foods — Something Delicious Is Coming!" />',
    '<meta name="twitter:description" content="Rooted in Nagpur. Made for snack lovers everywhere. Get ready. We\'re almost there!" />',
  ].join('\n    ');

  return html
    .replace(/<meta\s+name="description"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+property="og:(?:title|description)"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+name="twitter:(?:title|description)"[\s\S]*?\/>/gi, '')
    .replace(/<title>[\s\S]*?<\/title>/i, comingSoonHeadTags);
}

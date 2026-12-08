export interface LaunchConfig {
  /** Master switch for Coming Soon mode. Set to false to force LIVE immediately. */
  comingSoonEnabled: boolean;
  /**
   * Official launch timestamp in ISO-8601 format (IST +05:30 recommended),
   * e.g. '2026-12-25T10:00:00+05:30', or null while unconfigured.
   */
  launchDateTime: string | null;
  /** Default display & calculation timezone */
  timezone: 'Asia/Kolkata';
}

export const launchConfig: LaunchConfig = {
  comingSoonEnabled: true,
  launchDateTime: '2026-12-09T12:00:00+05:30',
  timezone: 'Asia/Kolkata',
};

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

/**
 * Parses launchDateTime into UTC epoch milliseconds.
 * If an ISO string omits a timezone offset, it is interpreted as Asia/Kolkata (+05:30).
 */
export function parseLaunchTimestamp(
  config: LaunchConfig = launchConfig
): number | null {
  if (!config.launchDateTime) {
    return null;
  }

  const raw = config.launchDateTime.trim();
  if (!raw) {
    return null;
  }

  const hasOffset = /(?:Z|[+-]\d{2}:\d{2})$/i.test(raw);
  const normalized = hasOffset ? raw : `${raw}+05:30`;
  const parsed = Date.parse(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * Returns true if the website should be LIVE at `nowMs`.
 */
export function isSiteLive(
  nowMs: number = Date.now(),
  config: LaunchConfig = launchConfig
): boolean {
  if (!config.comingSoonEnabled) {
    return true;
  }

  const targetMs = parseLaunchTimestamp(config);
  if (targetMs === null) {
    return false;
  }

  return nowMs >= targetMs;
}

export function getCountdownParts(
  targetMs: number,
  nowMs: number
): CountdownParts {
  const totalMs = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(totalMs / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, totalMs };
}

export function formatLaunchDateIST(
  targetMs: number,
  timezone: string = 'Asia/Kolkata'
): string {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: timezone,
  }).format(new Date(targetMs));
}

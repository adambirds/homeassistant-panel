/** Formatting helpers. Times use the browser's locale and Home Assistant's time zone. */

export function clock(date: Date, timeZone?: string): string {
  return date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
}

export function longDate(date: Date, timeZone?: string): string {
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone,
  });
}

export function hourLabel(iso: string, timeZone?: string): string {
  return new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
}

export function dayLabel(iso: string, timeZone?: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { weekday: "short", timeZone });
}

export function greeting(date: Date, timeZone?: string): string {
  const hour = Number(
    date.toLocaleTimeString("en-GB", { hour: "2-digit", hour12: false, timeZone }),
  );
  if (hour < 5) return "Good night";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

/** "just now", "5 min ago", "3 h ago", "2 days ago", or a date. */
export function relativeTime(iso: string, now: Date): string {
  const then = new Date(iso);
  const seconds = Math.round((now.getTime() - then.getTime()) / 1000);
  if (!Number.isFinite(seconds)) return "never";
  if (seconds < 60) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;
  return then.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export function temperature(value: number | null, digits = 1): string {
  return value === null ? "–" : `${value.toFixed(digits)}°`;
}

export function compassPoint(bearing: number): string {
  const points = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return points[Math.round((((bearing % 360) + 360) % 360) / 45) % 8] ?? "N";
}

const CONDITIONS: Record<string, string> = {
  "clear-night": "Clear",
  cloudy: "Cloudy",
  exceptional: "Exceptional",
  fog: "Fog",
  hail: "Hail",
  lightning: "Thunder",
  "lightning-rainy": "Thunderstorms",
  partlycloudy: "Partly cloudy",
  pouring: "Heavy rain",
  rainy: "Rain",
  snowy: "Snow",
  "snowy-rainy": "Sleet",
  sunny: "Sunny",
  windy: "Windy",
  "windy-variant": "Windy",
};

export function conditionLabel(condition: string | undefined): string {
  if (!condition) return "";
  return CONDITIONS[condition] ?? condition;
}

const BYTE_UNITS = ["B", "KB", "MB", "GB", "TB", "PB"];

/** 1536 → "1.5 KB". Uses 1024 steps, as the *arr apps and qBittorrent do. */
export function bytes(value: number, digits = 1): string {
  if (!Number.isFinite(value) || value <= 0) return "0 B";
  const power = Math.min(BYTE_UNITS.length - 1, Math.floor(Math.log(value) / Math.log(1024)));
  const scaled = value / 1024 ** power;
  return `${scaled.toFixed(power === 0 ? 0 : digits)} ${BYTE_UNITS[power]}`;
}

export function speed(bytesPerSecond: number): string {
  return `${bytes(bytesPerSecond)}/s`;
}

/** 12_500_000 → "12.5 Mbps". Network speeds are quoted in decimal bits. */
export function bitrate(bitsPerSecond: number): string {
  if (!Number.isFinite(bitsPerSecond) || bitsPerSecond <= 0) return "0 bps";
  const units = ["bps", "kbps", "Mbps", "Gbps"];
  const power = Math.min(units.length - 1, Math.floor(Math.log10(bitsPerSecond) / 3));
  const scaled = bitsPerSecond / 1000 ** power;
  return `${scaled.toFixed(power === 0 || scaled >= 100 ? 0 : 1)} ${units[power]}`;
}

/** 3725 → "1 h 2 min". */
export function duration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 60) return "under a minute";
  const minutes = Math.round(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days} d ${hours % 24} h`;
  if (hours > 0) return `${hours} h ${minutes % 60} min`;
  return `${minutes} min`;
}

/** "Today", "Tomorrow", or "Wed 10 Dec". */
export function dayHeading(date: Date, now: Date, timeZone?: string): string {
  const key = (value: Date) => value.toLocaleDateString("en-CA", { timeZone });
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  if (key(date) === key(now)) return "Today";
  if (key(date) === key(tomorrow)) return "Tomorrow";
  return date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone });
}

/** "in 25 min", "in 2 h", or a time of day. */
export function untilTime(target: Date, now: Date, timeZone?: string): string {
  const minutes = Math.round((target.getTime() - now.getTime()) / 60_000);
  if (minutes <= 0) return "now";
  if (minutes < 60) return `in ${minutes} min`;
  if (minutes < 180) return `in ${Math.floor(minutes / 60)} h ${minutes % 60} min`;
  return `at ${clock(target, timeZone)}`;
}

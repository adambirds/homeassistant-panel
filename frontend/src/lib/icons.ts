import {
  mdiWeatherCloudy,
  mdiWeatherFog,
  mdiWeatherHail,
  mdiWeatherLightning,
  mdiWeatherLightningRainy,
  mdiWeatherNight,
  mdiWeatherPartlyCloudy,
  mdiWeatherPouring,
  mdiWeatherRainy,
  mdiWeatherSnowy,
  mdiWeatherSnowyRainy,
  mdiWeatherSunny,
  mdiWeatherWindy,
  mdiAlertCircleOutline,
} from "@mdi/js";
import { svg, type SVGTemplateResult } from "lit";

const WEATHER: Record<string, string> = {
  "clear-night": mdiWeatherNight,
  cloudy: mdiWeatherCloudy,
  exceptional: mdiAlertCircleOutline,
  fog: mdiWeatherFog,
  hail: mdiWeatherHail,
  lightning: mdiWeatherLightning,
  "lightning-rainy": mdiWeatherLightningRainy,
  partlycloudy: mdiWeatherPartlyCloudy,
  pouring: mdiWeatherPouring,
  rainy: mdiWeatherRainy,
  snowy: mdiWeatherSnowy,
  "snowy-rainy": mdiWeatherSnowyRainy,
  sunny: mdiWeatherSunny,
  windy: mdiWeatherWindy,
  "windy-variant": mdiWeatherWindy,
};

export function weatherIcon(condition: string | undefined): string {
  return (condition && WEATHER[condition]) || mdiWeatherCloudy;
}

/** An inline Material Design icon. */
export function icon(path: string, size = 22, label?: string): SVGTemplateResult {
  return label
    ? svg`<svg viewBox="0 0 24 24" width=${size} height=${size} role="img" aria-label=${label} fill="currentColor"><path d=${path}></path></svg>`
    : svg`<svg viewBox="0 0 24 24" width=${size} height=${size} aria-hidden="true" fill="currentColor"><path d=${path}></path></svg>`;
}

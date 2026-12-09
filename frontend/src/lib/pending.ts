/**
 * Changes the panel has asked for but Home Assistant hasn't reported back yet.
 *
 * Cloud heaters can take a while to confirm a change. Showing what was asked
 * for straight away (marked as sending) keeps the buttons usable, and lets
 * repeated taps build on each other instead of on the stale value.
 */
import type { HassEntity } from "./types";

export const PENDING_TIMEOUT_MS = 90_000;

export interface PendingChange {
  /** Target temperature asked for. */
  target?: number;
  /** HVAC mode asked for. */
  mode?: string;
  since: number;
}

export type Settled = "waiting" | "done" | "failed";

/** Whether HA now shows the change, still hasn't, or never will. */
export function settle(change: PendingChange, entity: HassEntity | undefined, now: number): Settled {
  if (!entity) return "failed";
  const targetDone =
    change.target === undefined || Math.abs(Number(entity.attributes["temperature"]) - change.target) < 0.01;
  const modeDone = change.mode === undefined || entity.state === change.mode;
  if (targetDone && modeDone) return "done";
  return now - change.since > PENDING_TIMEOUT_MS ? "failed" : "waiting";
}

/** The next target after a tap, building on any change still in flight. */
export function nextTarget(
  shown: number,
  delta: number,
  min: number,
  max: number,
): number {
  return Math.min(max, Math.max(min, Math.round((shown + delta) * 10) / 10));
}

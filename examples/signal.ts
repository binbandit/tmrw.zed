/** A small signal pipeline, for previewing Tomorrow's syntax palette. */
export type Channel = "violet" | "cyan" | "rose";

export interface Signal {
  readonly id: string;
  channel: Channel;
  intensity: number;
  active: boolean;
}

const MIN_INTENSITY = 0.08;
const CHANNELS: readonly Channel[] = ["violet", "cyan", "rose"];

// Keep the light. Let everything else fall into the background.
export function resolveSignals(
  signals: readonly Signal[],
  gain = 1.25,
): Signal[] {
  return signals
    .filter(({ active, intensity }) => active && intensity > MIN_INTENSITY)
    .map((signal) => ({
      ...signal,
      intensity: Math.min(1, signal.intensity * gain),
    }))
    .sort((a, b) => b.intensity - a.intensity);
}

export function describe(signal: Signal): string {
  const percent = Math.round(signal.intensity * 100);
  return `${signal.channel} / ${percent}%`;
}

export const spectrum = resolveSignals(
  CHANNELS.map((channel, index) => ({
    id: `signal-${index + 1}`,
    channel,
    intensity: 0.24 + index * 0.18,
    active: true,
  })),
);

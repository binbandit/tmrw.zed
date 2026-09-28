/** Object keys, member access, and text values should scan differently. */
const channel = "violet";
const endpoint = "https://example.com/signals";

export const studio = {
  name: "Tomorrow",
  description: "Light emerging from an unlit space.",
  appearance: "dark",
  enabled: true,
  gain: 1.25,
  channel,
  endpoint,
  display: {
    background: "#09090B",
    foreground: "#E5E5EC",
    cursor: { shape: "block", blink: false, width: 2 },
  },
  headers: {
    "Content-Type": "application/json",
    Accept: "text/event-stream",
  },
  signals: [
    { id: "after-midnight", channel: "cyan", intensity: 0.72 },
    { id: "first-light", channel: "rose", intensity: 0.54 },
  ],
};

export function describe({ name, display, signals } = studio) {
  const active = signals.filter((signal) => signal.intensity > 0.5);
  return `${name}: ${active.length} signals on ${display.background}`;
}

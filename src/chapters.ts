import timing from "./timing.json";

export const chapters = [
  {
    title: "The seed",
    text: "Beneath the soil, a tiny root reaches down. A curved stem lifts the seed towards the light.",
  },
  {
    title: "First leaves",
    text: "A seedling opens its leaves in the foothills of Nepal. It will take years for the young tree to flower.",
  },
  {
    title: "The cherry",
    text: "White blossoms fall away. Clusters of green cherries slowly ripen to a deep red.",
  },
  {
    title: "Inside the fruit",
    text: "Most coffee cherries hold two seeds, their flat sides nestled together. These are the beans.",
  },
  {
    title: "The roast",
    text: "After the fruit is removed and the beans are dried, heat draws out their aroma and turns them a deep brown.",
  },
  {
    title: "The grind",
    text: "A roasted bean breaks into thousands of fragments. Each one gives the water a little more to draw from.",
  },
  {
    title: "The pour",
    text: "The paper filter hangs inside the glass. Hot water meets the grounds, and the first amber drops gather below.",
  },
  {
    title: "Your cup",
    text: "The last drops fall. Take a moment for the aroma before the first sip.",
  },
] as const;

export const end = (timing.frames - 1) / timing.fps;
export const times = timing.starts.map((n) => n / timing.fps);
// Give the slow pour more room and hold the final frame for a little longer.
const hold = 1.4;
export const toProgress = (time: number) =>
  Math.min(1, Math.max(0, time / (end + hold)));
export const toTime = (progress: number) =>
  Math.min(end, Math.max(0, progress * (end + hold)));
export const chapterAt = (time: number) =>
  times.reduce((last, start, i) => (time >= start ? i : last), 0);
export function positionAt(t: number, current: number) {
  const width = (times[current + 1] ?? end) - times[current];
  // Move halfway towards the next stop before changing the chapter.
  const part = (t - times[current]) / width;
  return Math.min(chapters.length - 1, Math.max(0, current - 0.5 + part));
}
export const visitTime = (i: number) =>
  i === 0
    ? 0
    : i === times.length - 1
      ? end - 0.64
      : (times[i] + times[i + 1]) / 2;

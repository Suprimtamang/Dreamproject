import { chapters } from "./chapters";
// A single route drives the gold progress line, climber and all eight jump targets.
const heights = [55, 47, 51, 36, 39, 24, 30, 9];
const number = (i: number) => String(i + 1).padStart(2, "0");
const loc = (i: number) => (i * 100) / (heights.length - 1);
const path = heights
  .map((y, i) =>
    i === 0
      ? `M0 ${y}`
      : `Q${i * 100 - 50} ${(heights[i - 1] + y) / 2 + (i % 2 === 0 ? 7 : -7)} ${i * 100} ${y}`,
  )
  .join(" ");
export const trail = `
<div class="trail" role="group" aria-label="Choose a chapter">
  <svg class="route" viewBox="0 0 700 64" preserveAspectRatio="none" aria-hidden="true" fill="none">
    <path d="${path}" stroke="currentColor" vector-effect="non-scaling-stroke" stroke-dasharray="3 4"/>
    <path id="route-fill" d="${path}" vector-effect="non-scaling-stroke" stroke="var(--gold)" stroke-width="1.5"/>
  </svg>
  ${chapters.map(({ title }, i) => `<button style="--x:${loc(i)}%;--y:${(heights[i] / 64) * 100}%" aria-label="Chapter ${i + 1}, ${title}" title="${title}"><span>${number(i)}</span></button>`).join("")}
  <svg id="climber" viewBox="0 0 26 34" stroke="currentColor" fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="14" cy="5" r="3" stroke="none" fill="currentColor"/>
    <path d="M12 10 10 18M12 11 17 15 21 12M21 10 20 29"/>
    <path stroke-width="4" d="M13 11 10 18M7 10l-2 6" />
    <path id="stride" d="M10 19 9 25 4 31M10 19 16 24 16 31"/>
  </svg>
</div>`;
export function createHike() {
  const trail = document.querySelector<HTMLElement>(".trail")!;
  const stride = document.querySelector("#stride")!;
  const route = document.querySelector<SVGPathElement>("#route-fill")!;
  const flag = document.querySelector<HTMLElement>("#climber")!;
  const length = route.getTotalLength();
  const corners = heights.map((_, i) => {
    let a = 0,
      b = length;
    for (let n = 0; n < 16; n++) {
      const m = (a + b) / 2;
      if (route.getPointAtLength(m).x < i * 100) a = m;
      else b = m;
    }
    return b;
  });
  route.style.strokeDasharray = String(length);
  return (pos: number, reduced: boolean) => {
    const i = Math.min(Math.floor(pos), heights.length - 2);
    const distance = corners[i] + (pos - i) * (corners[i + 1] - corners[i]);
    const { x, y } = route.getPointAtLength(distance);
    route.style.strokeDashoffset = String(length - distance);
    flag.style.left = x / 7 + "%";
    flag.style.top = (y / 64) * 100 + "%";
    const step = reduced ? 3 : 5 * Math.sin(pos * 22);
    stride.setAttribute(
      "d",
      `M10 19l${3 - step * 0.5} 5 -${3 + step * 0.5} ${5 - Math.max(0, -step) * 0.6}M10 19l${3 + step * 0.5} 5 -${3 - step * 0.5} ${5 - Math.max(0, step) * 0.6}`,
    );
    trail.style.setProperty("--pos", String(pos));
  };
}

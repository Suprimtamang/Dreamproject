import {
  chapters,
  times,
  chapterAt,
  toTime,
  toProgress,
  end,
  positionAt,
  visitTime,
} from "./chapters";
import { createHike } from "./ridge";
import { icon } from "./icons";

export function journey() {
  const $ = <T extends HTMLElement = HTMLElement>(s: string) =>
    document.querySelector<T>(s)!;
  const root = $("#ascent"),
    panel = $(".pinned"),
    video = $<HTMLVideoElement>("video"),
    still = $<HTMLImageElement>(".still");
  const stations = Array.from(
    document.querySelectorAll<HTMLButtonElement>(".trail button"),
  );
  const hike = createHike(),
    reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const play = $<HTMLButtonElement>("#play"),
    prev = $<HTMLButtonElement>("#prev"),
    next = $("#next");
  const watch = $("#watch"),
    cue = $(".cue");
  const stillsOnly = () => reduce.matches && !playing;
  let current = -1,
    wanted = 0,
    lastPosition = -1,
    queued = false,
    playing = false,
    broken = false,
    started = false,
    hasFrame = false;
  const travel = () => Math.max(1, root.offsetHeight - panel.offsetHeight);
  const base = () => window.scrollY + root.getBoundingClientRect().top;
  const scrollTime = () => toTime(-root.getBoundingClientRect().top / travel());
  function move(time: number) {
    const y = base() + toProgress(time) * travel();
    if (Math.abs(y - window.scrollY) > 0.5)
      window.scrollTo({ top: y, behavior: "instant" });
  }

  // Only one seek at a time. If scrolling overtakes decoding, skip to the latest target.
  function seek() {
    if (
      !playing &&
      !reduce.matches &&
      !broken &&
      video.readyState >= 1 &&
      !video.seeking &&
      Math.abs(video.currentTime - wanted) > 0.021
    ) {
      video.currentTime = wanted;
    }
  }
  function load() {
    if (started || broken) return;
    started = true;
    const mobile = matchMedia("(max-width: 760px)").matches;
    const saver = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    video.muted = true;
    video.preload = "auto";
    video.src = "./film/" + (mobile || saver ? "small" : "large") + ".mp4";
    video.load();
  }
  function playerUI() {
    const atEnd = wanted >= end - 0.06;
    const name = playing ? "pause" : atEnd ? "replay" : "play";
    if (play.dataset.mode !== name) {
      play.dataset.mode = name;
      play.innerHTML = icon(name);
      play.setAttribute(
        "aria-label",
        playing ? "Pause film" : atEnd ? "Replay film" : "Play film",
      );
    }
    cue.textContent = playing
      ? "Scroll to take over"
      : current === 7
        ? "Meet the drip bag"
        : broken
          ? "Still frames · Scroll to climb"
          : "Scroll to climb";
  }
  function draw(time: number) {
    const i = chapterAt(time);
    const statics = stillsOnly() || broken;
    const pos = statics ? i : positionAt(time, i);
    if (pos !== lastPosition) {
      hike(pos, statics);
      lastPosition = pos;
    }
    if (i !== current) {
      current = i;
      $("#camp").textContent =
        (i === 7 ? "Summit" : "Camp " + String(i + 1).padStart(2, "0")) +
        "  /  08";
      $(".chapter h2").textContent = chapters[i].title;
      $(".chapter p").textContent = chapters[i].text;
      prev.disabled = i === 0;
      next.setAttribute(
        "aria-label",
        i === 7 ? "Explore drip bags" : "Next chapter",
      );
      stations.forEach((b, index) => {
        b.setAttribute("aria-current", String(index === i));
        b.classList.toggle("passed", index < i);
      });
      if (!reduce.matches)
        $(".chapter").animate(
          [
            { opacity: 0.3, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 270, easing: "ease-out" },
        );
      playerUI();
    }
    if (statics || !hasFrame) {
      const poster = statics || i !== 0 ? i + 1 : 0;
      if (still.dataset.shot !== String(poster)) {
        still.src = "./film/" + poster + ".webp";
        still.dataset.shot = String(poster);
      }
    }
    video.classList.toggle("visible", !statics && hasFrame);
    const atEnd = time >= end - 0.06;
    if (!playing && atEnd !== (play.dataset.mode === "replay")) playerUI();
  }
  function update() {
    queued = false;
    if (playing) {
      if (video.readyState >= 2 && !video.seeking) {
        wanted = Math.min(video.currentTime, end);
        move(wanted);
      }
      request();
    } else {
      wanted = scrollTime();
      seek();
    }
    draw(wanted);
  }
  function request() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }
  function stop() {
    if (!playing) return;
    playing = false;
    video.pause();
    playerUI();
    request();
  }
  function go(i: number) {
    stop();
    if (i >= times.length) {
      $("#drip").scrollIntoView();
      return;
    }
    wanted = visitTime(Math.max(i, 0));
    move(wanted);
    if (!reduce.matches) load();
    request();
  }
  async function run(start: number) {
    if (broken) {
      go(0);
      return;
    }
    load();
    wanted = start;
    playing = true;
    move(start);
    playerUI();
    if (Math.abs(video.currentTime - start) > 0.02) video.currentTime = start;
    request();
    try {
      await video.play();
    } catch {
      if (video.paused) stop();
    }
  }
  play.onclick = () =>
    playing ? stop() : void run(wanted >= end - 0.06 ? 0 : wanted);
  watch.onclick = () => {
    root.focus({ preventScroll: true });
    void run(0);
  };
  prev.onclick = () => go(current - 1);
  next.onclick = () => go(current + 1);
  stations.forEach((button, i) => (button.onclick = () => go(i)));
  video.onloadedmetadata = seek;
  video.onloadeddata = () => {
    hasFrame = true;
    request();
  };
  video.onseeked = () => {
    seek();
    request();
  };
  video.onended = () => {
    stop();
    move(end);
    request();
  };
  video.onpause = () => {
    if (!video.ended && video.paused) stop();
  };
  video.onerror = () => {
    broken = true;
    stop();
    play.hidden = true;
    watch.innerHTML = icon("down") + "Seed to Cup";
    playerUI();
    request();
  };
  // Release control at the first user gesture. Native scroll direction and speed stay intact.
  for (const name of ["wheel", "touchstart", "pointerdown"]) {
    window.addEventListener(
      name,
      (event) => {
        if (name === "wheel" || !(event.target as Element)?.closest?.("#play"))
          stop();
      },
      { passive: true },
    );
  }
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" ||
      e.key === "Tab" ||
      e.key.startsWith("Page") ||
      e.key.startsWith("Arrow") ||
      e.key === "Home" ||
      e.key === "End" ||
      (e.key === " " && e.target !== play)
    )
      stop();
    const rect = root.getBoundingClientRect();
    if (
      rect.top > 1 ||
      rect.bottom < panel.offsetHeight - 1 ||
      document.querySelector("dialog[open]")
    )
      return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      go(current + (e.key === "ArrowRight" ? 1 : -1));
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  addEventListener("hashchange", () => {
    stop();
    request();
  });
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  reduce.addEventListener("change", () => {
    stop();
    if (!reduce.matches) load();
    request();
  });
  const near = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !reduce.matches) {
        load();
        near.disconnect();
      }
    },
    { rootMargin: "200px" },
  );
  near.observe(root);
  update();
}

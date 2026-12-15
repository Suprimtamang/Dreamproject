// Runs the production bundle in a DOM with deterministic scroll, timer and media doubles.
// Use a real browser as well to evaluate decoding speed, visual composition and touch feel.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { JSDOM } from "jsdom";

function mount({ mobile = false, reduce = false } = {}) {
  const dom = new JSDOM(readFileSync("dist/index.html", "utf8"), {
    url: "https://example.test/coffee/",
    runScripts: "outside-only",
  });
  const w = dom.window,
    d = w.document;
  const $ = (s) => d.querySelector(s);
  let frame,
    tick,
    now = 0,
    clicked = "";
  w.Date.now = () => now;
  w.setInterval = (f) => {
    tick = f;
    return 1;
  };
  w.clearInterval = () => {
    tick = null;
  };
  w.requestAnimationFrame = (f) => (frame = f);
  function flush() {
    const f = frame;
    frame = null;
    f?.();
  }
  w.matchMedia = (query) => ({
    matches: query.includes("motion") ? reduce : mobile,
    addEventListener() {},
  });
  w.IntersectionObserver = class {
    constructor(f) {
      this.f = f;
    }
    observe() {
      this.f([{ isIntersecting: true }]);
    }
    disconnect() {}
  };
  Object.defineProperty(w.HTMLElement.prototype, "offsetHeight", {
    get() {
      return this.id === "ascent" ? 7600 : 1000;
    },
  });
  w.HTMLElement.prototype.getBoundingClientRect = () => ({
    top: 1000 - w.scrollY,
    bottom: 8600 - w.scrollY,
  });
  w.HTMLElement.prototype.scrollIntoView = function () {
    clicked = this.id;
  };
  w.HTMLElement.prototype.animate = () => {};
  w.SVGElement.prototype.getTotalLength = () => 700;
  w.SVGElement.prototype.getPointAtLength = (x) => ({ x, y: 25 });
  w.scrollTo = ({ top }) => {
    w.scrollY = top;
    w.dispatchEvent(new w.Event("scroll"));
  };
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.onclose();
  };
  const media = w.HTMLMediaElement.prototype;
  media.load = function () {
    Object.defineProperty(this, "readyState", { value: 4 });
    this.onloadedmetadata();
    this.onloadeddata();
  };
  media.play = async function () {
    this.running = true;
  };
  media.pause = function () {
    this.running = false;
  };
  const src = $("script[type=module]").getAttribute("src");
  w.eval(readFileSync("dist/" + src, "utf8"));
  flush();
  return {
    w,
    d,
    $,
    flush,
    video: $("video"),
    advance(ms) {
      now += ms;
      tick?.();
    },
    clicked: () => clicked,
  };
}

test("all navigation targets and media exist under a project subdirectory", () => {
  const { w, d, $, video } = mount();
  for (const a of d.querySelectorAll("a[href]")) assert.ok($(a.hash));
  for (const el of d.querySelectorAll("img,source,video")) {
    assert.ok(
      existsSync(
        "dist/" + (el.getAttribute("src") || el.getAttribute("srcset")),
      ),
    );
  }
  for (let i = 0; i < 9; i++) assert.ok(existsSync("dist/film/" + i + ".webp"));
  assert.match(video.src, /coffee\/film\/large.mp4$/);
  w.close();
});

test("all eight camps work both directions, including jump to product", () => {
  const { w, d, $, video, flush, clicked } = mount({ mobile: true });
  assert.match(video.src, /film\/small.mp4$/);
  const buttons = [...d.querySelectorAll(".trail button")];
  assert.equal(buttons.length, 8);
  let last = -1;
  for (const btn of buttons) {
    btn.click();
    flush();
    assert.equal(btn.getAttribute("aria-current"), "true");
    assert.ok(video.currentTime > last);
    last = video.currentTime;
  }
  assert.equal($(".chapter h2").textContent, "Your cup");
  $("#next").click();
  assert.equal(clicked(), "drip");
  for (let i = 6; i >= 0; i--) {
    $("#prev").click();
    flush();
    assert.ok(video.currentTime < last);
    last = video.currentTime;
  }
  assert.equal($("#prev").disabled, true);
  d.dispatchEvent(new w.KeyboardEvent("keydown", { key: "ArrowRight" }));
  flush();
  assert.equal($(".chapter h2").textContent, "First leaves");
  w.close();
});
test("scrub forward and back, play, interrupt, finish and replay", () => {
  const { w, $, video, flush } = mount();
  w.scrollTo({ top: 7600 });
  flush();
  assert.equal(video.currentTime, 807 / 24);
  w.scrollTo({ top: 4300 });
  flush();
  assert.equal($(".chapter h2").textContent, "The grind");
  $("#watch").click();
  flush();
  assert.ok(video.running);
  assert.equal(video.currentTime, 0);
  video.currentTime = 25;
  flush();
  assert.equal($(".chapter h2").textContent, "The pour");
  w.dispatchEvent(new w.Event("wheel"));
  flush();
  assert.ok(!video.running);
  $("#play").click();
  flush();
  video.currentTime = 808 / 24;
  video.onended();
  flush();
  assert.equal($("#play").dataset.mode, "replay");
  $("#play").click();
  flush();
  assert.equal($(".chapter h2").textContent, "The seed");
  video.onerror();
  flush();
  assert.ok($("#play").hidden);
  assert.match($(".still").src, /1.webp$/);
  w.close();
});
test("reduced motion uses chapter stills without loading a video", () => {
  const { w, $, video, flush } = mount({ reduce: true });
  $(".trail button:last-of-type").click();
  flush();
  assert.match($(".still").src, /8.webp$/);
  assert.ok(!video.hasAttribute("src"));
  w.close();
});
test("mobile menu, guide and 30-second bloom timer reset", () => {
  const { w, $, advance } = mount();
  $("#burger").click();
  assert.ok($("nav").classList.contains("open"));
  $("[data-guide]").click();
  assert.ok(!$("nav").classList.contains("open"));
  assert.ok($("dialog").open);
  $("#timer").click();
  advance(24000);
  assert.equal($("#clock").textContent, "0:06");
  advance(6000);
  assert.equal($("#ready").textContent, "Time to pour.");
  $("[data-close]").click();
  assert.equal($("#clock").textContent, "0:30");
  assert.ok(!$("dialog").open);
  w.close();
});

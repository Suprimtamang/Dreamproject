export function controls() {
  const $ = (s: string) => document.querySelector<HTMLElement>(s)!;
  const menu = $("#burger"),
    nav = $("#navigation");
  const guide = document.querySelector<HTMLDialogElement>("#guide")!;
  function toggle(open: boolean) {
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("open", open);
  }
  menu.onclick = () => toggle(!nav.classList.contains("open"));
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target as Node)) toggle(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      toggle(false);
      menu.focus();
    }
  });
  document.addEventListener("focusin", (event) => {
    if (!(event.target as Element).closest("header")) toggle(false);
  });
  document
    .querySelectorAll<HTMLElement>("[data-guide]")
    .forEach((b) => (b.onclick = () => guide.showModal()));
  $("[data-close]").onclick = () => guide.close();
  guide.onclick = (e) => {
    if (e.target !== guide) return;
    const rect = guide.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    )
      guide.close();
  };
  let interval: number | undefined;
  const label = $("#timer span"),
    clock = $("#clock"),
    message = $("#ready");
  function reset() {
    window.clearInterval(interval);
    interval = undefined;
    clock.textContent = "0:30";
    label.textContent = "Start bloom timer";
    message.textContent = "";
  }
  guide.onclose = reset;
  $("#timer").onclick = () => {
    if (interval !== undefined) return reset();
    const finish = Date.now() + 30000;
    label.textContent = "Reset timer";
    message.textContent = "";
    const tick = () => {
      const s = Math.max(0, Math.ceil((finish - Date.now()) / 1000));
      clock.textContent = "0:" + String(s).padStart(2, "0");
      if (s === 0) {
        window.clearInterval(interval);
        interval = undefined;
        label.textContent = "Start again";
        message.textContent = "Time to pour.";
      }
    };
    interval = window.setInterval(tick, 200);
    tick();
  };
}

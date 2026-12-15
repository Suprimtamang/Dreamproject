const paths = {
  arrow: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
  down: '<path d="M12 2v19m-7-7 7 7 7-7"/>',
  diagonal: '<path d="M4.5 19.5 19 5M6 5h13v13"/>',
  cup: '<path d="M3 9h14v4a7 7 0 0 1-14 0zM17 10h2.5a3 3 0 1 1 0 6h-3M2 22h17M7 6c2-2-2-2 0-5m5 5c2-2-2-2 0-5"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  menu: '<path d="M2 8h20M2 16h20"/>',
  play: '<path fill="currentColor" d="M7.5 4.5v15L20 12z"/>',
  pause: '<path fill="currentColor" d="M6.5 5h3v14h-3zm8 0h3v14h-3z"/>',
  replay: '<path d="M3 4v6h6M3 10a9 9 0 1 1 .8 7"/>',
  bean: '<ellipse cx="12" cy="12" rx="7.5" ry="10.8" transform="rotate(36 12 12)"/><path d="M18 3c-9 4-2 13-12 18"/>',
  timer:
    '<path d="M10 2h4m-2 0v3m6 2 2-2m-8 4v5l3 2"/><circle cx="12" cy="14" r="8.5"/>',
};
export const icon = (name: keyof typeof paths) =>
  `<svg class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
export const mountain = `<svg viewBox="0 0 84 47" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" class="mountain" aria-hidden="true">
<path d="M2 39 12 30 22 17 28 23 39 8 43 2 52 15 58 22 63 17 71 29 82 39M9 39l11-11 2-11m-5 21 9-10 7-7 10-19-3 16-6 7 6-3-7 10 10-7 12 10-7-12 5 2-5-7-5-16M56 25l9 9-2-17m1 9 12 13"/>
<path stroke-width="1" d="m28 37 8-7m8 0 6 6m5 2 10 1M9 42q27-6 48-1l13 1M19 45q16-4 39 0M15 22a9 9 0 0 1 17-6"/>
</svg>`;
export const brand = `<a href="#home" class="brand" aria-label="Suprim Coffee home">${mountain}<span>Suprim<small>Coffee</small></span></a>`;

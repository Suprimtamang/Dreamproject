# Suprim Coffee

A scroll-driven journey from a seed in Nepal to a glass of drip coffee. Built with Vite, TypeScript, CSS, SVG and native video. No server, API key or external font request is required.

## Open in VS Code

Use Node.js 24.15 or later in the 24.x line. Open this folder in VS Code and run the following in the integrated terminal.

```sh
npm ci
npm run dev
```

Open the Local address Vite prints. The source includes both edited films and the still images in `public/film`. The app needs the Vite server during development. Opening the HTML file directly from Finder will skip the build step.

- `npm test` type-checks, builds and runs five automated DOM tests. These simulate the media player, clock, scrolling and route geometry.
- `npm run build` creates the production site in `dist`.
- `npm run preview` serves the last production build locally.

## Preview checklist

1. Try a large screen and a phone. Check that the glass and the box fit on the cover and on the summit frame.
2. Scroll down slowly past the hero, then back up. The eight stops should track the film in either direction. Try the numbered stops, arrow buttons and keyboard left and right.
3. Select Watch Film. Take over with the wheel or touch, resume with Play and confirm the finish holds on the package. Check playback on an actual iPhone or Android device as well.
4. Turn on reduced motion in the operating system. The scroll view should show one still per camp until you choose to play.
5. Check the mobile menu and both Brew Guide buttons. Start the 30-second timer, reset it and close the guide using Escape.

## Where to edit

| File | Purpose |
| --- | --- |
| `src/page.ts` | Cover, product copy, story and guide |
| `src/journey.ts` | Scroll, playback, keyboard controls and fallback |
| `src/ridge.ts` | Trail and animated hiker |
| `src/chapters.ts` | Chapter copy, timing functions and final hold |
| `src/timing.json` | Frame positions from the actual edit |
| `src/controls.ts` | Navigation and brew timer |
| `src/style.css`, `src/journey.css`, `src/sections.css` | Layout, typography, mobile and reduced motion |
| `tools/edit.py` | Optional film rebuild from the original exports, documented in FLOW.md |

[Editable desktop and phone cover designs in Figma](https://www.figma.com/design/EIskPfW0grb9mVlu3F23fJ?node-id=3-2)

## Before launch

This is a pre-launch concept. The product photos and film are visualisations. Replace or approve the packaging artwork and spelling, review the first-person story and test the starter recipe with the final bag. Confirm the farm, lot details, tasting notes, price and inventory before taking orders. No checkout or customer data collection is connected.

## GitHub

The downloadable source folder excludes dependencies, generated builds, hosting configuration and Git history. Commit the source, public assets and lockfile. The relative base works under a GitHub Pages project path. For a static deployment, run `npm ci` and `npm run build` on Node 24 and publish only `dist`. Keep your original Flow exports outside the repository. The website itself needs only the supplied web versions.

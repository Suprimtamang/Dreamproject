import { brand, icon, mountain } from "./icons";
import { trail } from "./ridge";

const hero = `
<section id="home" class="hero" aria-labelledby="headline">
  <picture>
    <source media="(max-aspect-ratio: 1/1)" srcset="./portrait.webp">
    <img class="hero-art" fetchpriority="high" src="./hero.webp" alt="A round glass of coffee and a green Suprim drip coffee box on a wooden terrace in the Himalayas">
  </picture>
  <header>
    ${brand}
    <nav id="navigation" aria-label="Main">
      <a href="#ascent">Seed to Cup</a>
      <a href="#drip">Drip Coffee</a>
      <a href="#story">Our Story</a>
    </nav>
    <div class="top-tools">
      <button class="guide-button" data-guide>${icon("cup")}Brew Guide</button>
      <button id="burger" aria-controls="navigation" aria-label="Open menu" aria-expanded="false">${icon("menu")}${icon("close")}</button>
    </div>
  </header>
  <div class="intro">
    <div class="eyebrow"><span class="rule"></span>From Nepal to Lisbon</div>
    <h1 id="headline">Himalayan<br><em>Drip Coffee</em></h1>
    <p>A little of Nepal in every cup. Single-serve pour-over coffee for wherever the day takes you.</p>
    <div class="actions">
      <a class="pill" href="#drip">Explore Drip Bags ${icon("arrow")}</a>
      <button id="watch"><span class="circle">${icon("play")}</span>Watch Film</button>
    </div>
  </div>
  <a class="scroll-hint" href="#ascent"><span>${icon("down")}</span>Scroll to climb</a>
</section>`;

const ascent = `
<section id="ascent" aria-label="Seed to cup" tabindex="-1">
  <div class="pinned">
    <div class="scene">
      <img class="still" alt="" src="./film/0.webp">
      <video playsinline muted preload="none" disablepictureinpicture aria-hidden="true"></video>
    </div>
    <div class="film-head">
      <a href="#home" aria-label="Back to Suprim Coffee">${mountain} <span>Seed to Cup</span></a>
      <a href="#drip">Skip to coffee ${icon("down")}</a>
    </div>
    <div class="chapter">
      <div class="eyebrow"><span class="rule"></span><span id="camp"></span></div>
      <h2></h2>
      <p></p>
    </div>
    <div class="timeline">
      ${trail}
      <div class="transport">
        <button id="prev" class="circle" aria-label="Previous chapter">${icon("arrow")}</button>
        <button id="play" class="circle" aria-label="Play film">${icon("play")}</button>
        <button id="next" class="circle" aria-label="Next chapter">${icon("arrow")}</button>
        <span class="cue">Scroll to climb</span>
      </div>
    </div>
  </div>
</section>`;

const product = `
<section class="product" id="drip" aria-labelledby="product-name">
  <figure>
    <img width="1600" height="900" src="./brew.webp" alt="Water from a gooseneck kettle falling into the open drip bag inside a glass server" loading="lazy">
    <figcaption>${icon("bean")} Suprim Coffee &nbsp; / &nbsp; No. 01</figcaption>
  </figure>
  <div class="description">
    <div class="eyebrow"><span class="rule"></span>First release · Coming soon</div>
    <h2 id="product-name">The drip <em>bag</em></h2>
    <p>Pack a pour-over in your pocket. Each sachet holds ground coffee in a paper filter that opens over your cup. All you need is a kettle and a few quiet minutes.</p>
    <div class="faq">
      <details>
        <summary>What’s inside?</summary>
        <p>One portion of ground coffee in a hanging filter. The paper arms rest on the rim while the coffee drips straight into your cup.</p>
      </details>
      <details>
        <summary>Where is the coffee from?</summary>
        <p>We’re selecting our first coffee from Nepal. We’ll share the farm, harvest and tasting notes once we’ve chosen the lot.</p>
      </details>
      <details>
        <summary>Which cup should I use?</summary>
        <p>Pick a mug or a heatproof glass with a rim narrow enough for both paper arms to grip. Leave room below the bag for the coffee to collect.</p>
      </details>
    </div>
    <button class="pill dark" data-guide>Open Brew Guide ${icon("diagonal")}</button>
  </div>
</section>`;

const story = `
<section id="story" aria-labelledby="story-title">
  ${mountain}
  <div class="eyebrow">Our story</div>
  <h2 id="story-title">Nepal to <em>Lisbon</em></h2>
  <p>I’m Suprim. I live in Lisbon, and Nepal is home. I started Suprim Coffee because I wanted to share a part of home with friends here. A drip bag felt like the simplest invitation. Bring a cup and I’ll put the kettle on.</p>
  <a href="#ascent" class="back">Climb again ${icon("replay")}</a>
</section>
<footer>${brand}<span>Lisbon, Portugal</span><a class="back" href="#home">Back to top ${icon("down")}</a></footer>`;

const guide = `
<dialog id="guide" aria-labelledby="guide-title">
  <button class="circle" data-close aria-label="Close guide" autofocus>${icon("close")}</button>
  <div class="eyebrow">${icon("cup")} Suprim Coffee</div>
  <h2 id="guide-title">Brew <em>guide</em></h2>
  <ol>
    <li><b>Open the bag</b><p>Tear along the top of the filter. Unfold both paper arms and hook them over the rim of your cup.</p></li>
    <li><b>Let it bloom</b><p>Wet all the grounds with a small splash of hot water. Give them 30 seconds to bloom.</p></li>
    <li><b>Pour slowly</b><p>Add water in small rounds, aiming for 160 ml in total. Once the last drops fall, lift out the filter.</p></li>
  </ol>
  <div class="timer-box"><button id="timer" class="pill dark">${icon("timer")}<span>Start bloom timer</span></button><span id="clock" role="timer">0:30</span></div>
  <div id="ready" role="status"></div>
</dialog>`;

export const page = `<a class="skip" href="#drip">Skip to drip coffee</a><main>${hero}${ascent}${product}${story}</main>${guide}`;

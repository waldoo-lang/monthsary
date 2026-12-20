/* ==========================================================================
   MONTHSARY SCRAPBOOK  |  script.js

   STEP 1: Everything you need to edit is in the three blocks right below
           (CONFIG, PHOTOS, LETTER and CLOSING). You should not need to touch
           anything under the line that says "NO NEED TO EDIT BELOW THIS LINE".
   ========================================================================== */


/* --------------------------------------------------------------------------
   CONFIG: general settings
   -------------------------------------------------------------------------- */
const CONFIG = {
  herName: "Danica my lovess",

  // The monthsary date shown on the calendar. (month is 1 to 12)
  monthsary: { year: 2026, month: 12, day: 21 },

  // MUSIC: put your song inside the "music" folder and type its exact file name here.
  // Example: if your file is music/our-song.mp3, write "music/our-song.mp3".
  musicFile: "music/music.mp3",
  musicVolume: 0.55,            // 0 (silent) to 1 (full)

  // PHOTOS: the folder that holds your pictures (file names are set in PHOTOS below)
  imageFolder: "images/",

  // Little texts around the site
  hintText: "ohhh... spicy",
  calendarFoot: "yes i ?",
  scrapbookTitle: "Our little scrapbook",
  scrapbookSubtitle: "pieces of us, kept in one place",
  scrollHint: "scroll down",

  // Set to true if you want the site to tone down animations on devices
  // that ask for reduced motion. Leave false so the burst always plays.
  respectReducedMotion: false
};


/* --------------------------------------------------------------------------
   PHOTOS: your pictures, in order.
   - file:    the file name inside the "images" folder
   - date:    what is written on the tape (type it however you like, e.g. "Jan 21, 2026")
   - caption: optional handwritten note beside the photo. Leave "" for none.
   The first photo sits on the left, the second on the right, and so on.
   You can add, remove or reorder lines. The site adapts to however many you have.
   -------------------------------------------------------------------------- */
const PHOTOS = [
  { file: "photo1.jpg",  date: "Dec 15", caption: "wala lang, ganda mo langg" },
  { file: "photo2.jpg",  date: "Oct 5", caption: "oh scc-picy" },
  { file: "photo3.jpg",  date: "Nov 19", caption: "thank you so much lovee!" },
  { file: "photo4.jpg",  date: "Nov 20", caption: "elevatorr" },
  { file: "photo5.jpg",  date: "Nov 28", caption: "oiiii" },
  { file: "photo6.jpg",  date: "Nov 28", caption: "siklab? siklong?" },
  { file: "photo7.jpg",  date: "Nov 28", caption: "ft yarnn" },
  { file: "photo8.jpg",  date: "Nov 28", caption: "food trip malala" },
  { file: "photo9.jpg",  date: "Nov 28", caption: "cutiee naten ohh" },
  { file: "photo10.jpg", date: "Nov 28", caption: "sb sb sb" },
  { file: "photo11.jpg", date: "Nov 28", caption: "camping munaa" },
  { file: "photo12.jpg", date: "Dec 15", caption: "ohh spicyy!!" },
  { file: "photo13.jpg", date: "Dec 15", caption: "first proper date!" },
  { file: "photo14.jpg", date: "Dec 15", caption: "mommy and daddy??" },
  { file: "photo15.jpg", date: "Nov 28", caption: "awwwww" }
];


/* --------------------------------------------------------------------------
   LETTER: your message. This is the placeholder, write your own words here.
   - Every line inside quotes is one paragraph. Add as many as you want,
     just keep a comma after each one except the last.
   - To start a new line inside the same paragraph, type \n where the break goes.
   -------------------------------------------------------------------------- */
const LETTER = {
  title: "Happy Monthsary Love!",
  greeting: "Dear Danica,",
  paragraphs: [
    "Hello love, happy monthsary! This is a little something I made for our monthsary. Sorry if I forgot november's monthsary—I only learned about monthsaries and anniversaries recently, so forgive me. I know I am not good at memorizing dates, but I am sure to forever memorize by heart every 21st and your birthday.",
    "Thank you for choosing me, even when I thought nobody would. You are a miracle and a blessing to me. Through it all you're everything to me, but that doesn't mean you are the only thing in my life. It just means, you have become one of the biggest things in my life and I never EVER want to lose you, because I don't see myself growing anymore without you. All of this is all thanks to God—I never stopped praying even when I was slowly losing hope. He knew the right time and works in mysterious ways. Let's never forget God for the blessings He has given us, and I wish for you and I to grow even more in the future. Thank you for everything, love—for the cake, for choosing me, for everything you do, and for supporting me.",
    "Happy Monthsary & I Love You 3000."
  ]
};


/* --------------------------------------------------------------------------
   CLOSING: the signature at the very end
   -------------------------------------------------------------------------- */
const CLOSING = {
  phrase: "With love, always.",
  name: "Waldo",                 // <-- type your name here
  date: "December 21, 2026"
};


/* ==========================================================================
   NO NEED TO EDIT BELOW THIS LINE
   ========================================================================== */

(() => {
  "use strict";

  /* ---------- tiny helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const pad2 = n => String(n).padStart(2, "0");
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const between = (rnd, a, b) => a + rnd() * (b - a);

  // Seeded random: the "handmade" look is slightly different per photo but identical on every visit.
  function seeded(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const reduced = CONFIG.respectReducedMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduced) document.documentElement.classList.add("reduce");

  document.title = "For " + CONFIG.herName;

  /* ======================================================================
     TORN PAPER EDGES
     Builds two jagged outlines (outer pale fringe + inner paper) and hands
     them to the CSS as clip-paths.
     ====================================================================== */
  function tear(el, opts = {}) {
    const a = Object.assign({ top: 6, right: 5, bottom: 8, left: 5 }, opts.amp);
    const n = Object.assign({ x: 26, y: 22 }, opts.steps);
    const inset = opts.inset == null ? 4 : opts.inset;
    const rnd = seeded(opts.seed || 1);

    const edge = (count, max) => {
      const out = [];
      let walk = rnd() * max;
      for (let i = 0; i <= count; i++) {
        walk = clamp(walk + (rnd() - 0.5) * max * 0.9, 0, max);
        out.push(Math.min(max, walk * 0.6 + rnd() * max * 0.5));
      }
      return out;
    };
    const top = edge(n.x, a.top), right = edge(n.y, a.right);
    const bottom = edge(n.x, a.bottom), left = edge(n.y, a.left);

    const P = (xp, xpx, yp, ypx) =>
      `calc(${xp.toFixed(2)}% + ${xpx.toFixed(1)}px) calc(${yp.toFixed(2)}% + ${ypx.toFixed(1)}px)`;

    const outline = extra => {
      const j = () => (extra ? rnd() * 2.5 : 0);
      const pts = [];
      for (let i = 0; i <= n.x; i++)       pts.push(P(i / n.x * 100, 0, 0, top[i] + extra + j()));
      for (let i = 1; i <= n.y; i++)       pts.push(P(100, -(right[i] + extra + j()), i / n.y * 100, 0));
      for (let i = n.x - 1; i >= 0; i--)   pts.push(P(i / n.x * 100, 0, 100, -(bottom[i] + extra + j())));
      for (let i = n.y - 1; i >= 1; i--)   pts.push(P(0, left[i] + extra + j(), i / n.y * 100, 0));
      return `polygon(${pts.join(",")})`;
    };

    el.style.setProperty("--clip-outer", outline(0));
    el.style.setProperty("--clip-inner", outline(inset));
  }

  /* ======================================================================
     1) THE CALENDAR
     ====================================================================== */
  function buildCalendar() {
    const { year, month, day } = CONFIG.monthsary;
    const first = new Date(year, month - 1, 1);
    const daysIn = new Date(year, month, 0).getDate();
    const startDow = first.getDay();                    // 0 = Sunday
    const prevDays = new Date(year, month - 1, 0).getDate();
    const cells = Math.ceil((startDow + daysIn) / 7) * 7;
    const monthName = first.toLocaleDateString("en-US", { month: "long" });

    $("#cal-month").textContent = monthName;
    $("#cal-year").textContent = year;
    $("#cal-foot").textContent = CONFIG.calendarFoot;
    $("#cal-hint-text").textContent = CONFIG.hintText;

    const grid = $("#cal-grid");
    let theDay = null;

    for (let i = 0; i < cells; i++) {
      const n = i - startDow + 1;
      const inMonth = n >= 1 && n <= daysIn;
      const label = inMonth ? n : (n < 1 ? prevDays + n : n - daysIn);
      const isDay = inMonth && n === day;

      const cell = document.createElement(isDay ? "button" : "div");
      cell.className = "cal-day"
        + (inMonth ? "" : " is-out")
        + (i % 7 === 0 ? " is-sun" : "")
        + (inMonth && n < day ? " is-past" : "");

      if (isDay) {
        theDay = cell;
        cell.type = "button";
        cell.classList.add("is-the-day");
        cell.setAttribute("aria-label", `${monthName} ${day}, ${year}. Tap to open our scrapbook.`);
        cell.innerHTML =
          `<span class="glow"></span>` +
          `<span class="mark"><svg viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="M22 20 C 44 4, 86 8, 93 40 C 99 70, 66 96, 38 90 C 12 84, 3 52, 14 30 C 22 14, 52 5, 80 14"/></svg></span>` +
          `<span class="num">${label}</span>` +
          `<span class="cal-tape"></span>` +
          `<svg class="cal-heart" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21 C 4 14, 1 10, 1 6.5 C 1 3.4, 3.4 1.5, 6 1.5 C 8.4 1.5, 10.6 3, 12 5 C 13.4 3, 15.6 1.5, 18 1.5 C 20.6 1.5, 23 3.4, 23 6.5 C 23 10, 20 14, 12 21 Z"/></svg>`;
      } else {
        cell.innerHTML = `<span class="num">${label}</span>`;
      }
      grid.appendChild(cell);
    }
    return theDay;
  }

  // gentle 3D tilt that follows the mouse (desktop only)
  function setupTilt() {
    if (!canHover || reduced) return () => {};
    const scene = $("#calendar-scene");
    const cal = $("#calendar");
    let raf = 0;
    const move = e => {
      const r = cal.getBoundingClientRect();
      const px = clamp((e.clientX - r.left) / r.width - 0.5, -1, 1);
      const py = clamp((e.clientY - r.top) / r.height - 0.5, -1, 1);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        cal.style.setProperty("--ry", (px * 4).toFixed(2) + "deg");
        cal.style.setProperty("--rx", (-py * 3).toFixed(2) + "deg");
      });
    };
    const leave = () => {
      cal.style.setProperty("--ry", "0deg");
      cal.style.setProperty("--rx", "0deg");
    };
    scene.addEventListener("pointermove", move);
    scene.addEventListener("pointerleave", leave);
    return () => { scene.removeEventListener("pointermove", move); scene.removeEventListener("pointerleave", leave); leave(); };
  }

  /* ======================================================================
     2) THE PHOTO SCRAPBOOK
     ====================================================================== */
  function placeholderSrc(fileName, index) {
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">` +
      `<rect width="800" height="1000" fill="#dcc9ab"/>` +
      `<rect x="40" y="40" width="720" height="920" fill="none" stroke="#b98a58" stroke-width="3" stroke-dasharray="14 12"/>` +
      `<text x="400" y="470" text-anchor="middle" font-family="Georgia, serif" font-size="64" fill="#7c5b3f">photo ${index}</text>` +
      `<text x="400" y="540" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="#8f6c4e">${fileName}</text>` +
      `</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function buildScrapbook() {
    $("#sb-title").textContent = CONFIG.scrapbookTitle;
    $("#sb-sub").textContent = CONFIG.scrapbookSubtitle;
    $("#scroll-hint").textContent = CONFIG.scrollHint;

    const host = $("#sb-photos");
    const tapes = ["t-caramel", "t-peach", "t-terracotta", "t-sand", "t-red"];
    const papers = ["p-cream", "p-ivory", "p-sand", "p-peach", "p-kraft"];
    const texture = ["", "p-lined", "", "", "p-grid", "p-lined", ""];
    const spots = ["pos-center", "pos-left", "pos-right", "pos-center", "pos-right", "pos-left"];
    const loads = [];

    PHOTOS.forEach((p, i) => {
      const r = seeded(4000 + i * 97);
      const side = i % 2 === 0 ? "left" : "right";
      const rot = (r() < 0.5 ? -1 : 1) * (0.8 + r() * 2.5);

      const card = document.createElement("article");
      card.className = `card ${side}`;
      card.style.setProperty("--rot", rot.toFixed(2) + "deg");
      card.style.setProperty("--gap", Math.round(between(r, 44, 96)) + "px");
      card.style.setProperty("--shift", Math.round(between(r, 0, 46)) + "px");
      card.style.setProperty("--cap-rot", between(r, -3, 2).toFixed(1) + "deg");

      const paperClass = [papers[(i * 2 + 1) % papers.length], texture[(i * 3) % texture.length]].join(" ");
      const tapeClass = tapes[(i * 2) % tapes.length];
      const tape2 = tapes[(i * 2 + 3) % tapes.length];
      const spot = spots[i % spots.length];
      const corner = side === "left" ? "pos-br" : "pos-bl";

      card.innerHTML =
        `<div class="sheet">` +
          `<div class="paper-wrap"><div class="paper ${paperClass}"></div></div>` +
          `<figure class="print"><div class="photo"><img decoding="async"></div></figure>` +
          `<div class="tape ${tapeClass} ${spot}" style="--tr:${(between(r, -6, 6)).toFixed(1)}deg"><span class="tape-body"><time></time></span></div>` +
          (i % 3 === 1 ? "" : `<div class="tape deco ${tape2} ${corner}"><span class="tape-body"></span></div>`) +
          `<span class="photo-no"></span>` +
        `</div>` +
        `<p class="caption"></p>`;

      // text goes in with textContent, so nothing you type can break the page
      $("time", card).textContent = p.date;
      $(".photo-no", card).textContent = "No. " + pad2(i + 1);
      const cap = $(".caption", card);
      if (p.caption) cap.textContent = p.caption; else cap.remove();

      // torn edges: a different jagged outline for every photo
      tear($(".paper", card), {
        seed: 900 + i * 31,
        amp: { top: 7, right: 5, bottom: 9, left: 5 },
        steps: { x: 24, y: 24 },
        inset: 4
      });

      // the image itself. If a file is missing, a tidy placeholder takes its place.
      const img = $("img", card);
      img.alt = p.caption || `Photo ${i + 1} of us`;
      loads.push(new Promise(resolve => {
        img.addEventListener("load", resolve, { once: true });
        img.addEventListener("error", () => {
          console.warn(`[scrapbook] Could not find ${CONFIG.imageFolder}${p.file}. Showing a placeholder instead.`);
          img.src = placeholderSrc(p.file, i + 1);
        }, { once: true });
        setTimeout(resolve, 6000);                       // never wait forever
      }));
      img.src = CONFIG.imageFolder + p.file;

      host.appendChild(card);
    });

    return Promise.all(loads);
  }

  /* ======================================================================
     3) THE LETTER AND SIGNATURE
     ====================================================================== */
  function buildLetter() {
    $("#letter-title").textContent = LETTER.title;

    const box = $("#letter-text");
    [LETTER.greeting, ...LETTER.paragraphs].forEach((text, i) => {
      const p = document.createElement("p");
      p.textContent = text;
      p.style.setProperty("--i", Math.min(i, 14));
      box.appendChild(p);
    });

    $("#closing-phrase").textContent = CLOSING.phrase;
    $("#signature").textContent = CLOSING.name;
    $("#closing-date").textContent = CLOSING.date;

    tear($("#letter-paper"), {
      seed: 7777,
      amp: { top: 11, right: 8, bottom: 13, left: 8 },
      steps: { x: 40, y: 56 },
      inset: 5
    });
  }

  /* ======================================================================
     4) MUSIC
     ====================================================================== */
  const audio = $("#bgm");
  const musicBtn = $("#music-btn");
  let fadeTimer = 0;
  let musicBroken = false;                              // true if the song file can't be found

  function setupMusic() {
    audio.src = CONFIG.musicFile;
    audio.loop = true;
    audio.volume = 0;
    audio.addEventListener("error", () => {
      console.warn(`[scrapbook] Could not load the song at "${CONFIG.musicFile}". Check the file name in CONFIG.musicFile.`);
      musicBroken = true;
      musicBtn.hidden = true;
    });
    const sync = () => {
      musicBtn.classList.toggle("is-playing", !audio.paused);
      musicBtn.setAttribute("aria-pressed", String(!audio.paused));
      musicBtn.setAttribute("aria-label", audio.paused ? "Play music" : "Pause music");
      $("#music-label").textContent = audio.paused ? "play" : "pause";
    };
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);

    musicBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play().catch(() => {});
        fadeTo(CONFIG.musicVolume, 700);
      } else {
        fadeTo(0, 500, () => audio.pause());
      }
    });
    sync();
  }

  function fadeTo(target, ms, done) {
    clearInterval(fadeTimer);
    const from = audio.volume;
    const t0 = performance.now();
    fadeTimer = setInterval(() => {
      const t = Math.min(1, (performance.now() - t0) / ms);
      audio.volume = clamp(lerp(from, target, t), 0, 1);
      if (t >= 1) { clearInterval(fadeTimer); if (done) done(); }
    }, 40);
  }

  // must be called straight from the click so the browser allows sound
  function startMusic() {
    const p = audio.play();
    if (p && p.then) {
      p.then(() => fadeTo(CONFIG.musicVolume, 2600)).catch(() => {});
    }
    if (musicBroken) return;
    musicBtn.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => musicBtn.classList.add("show")));
  }

  /* ======================================================================
     5) THE TRANSITION: calendar -> photo burst -> scrapbook
     ====================================================================== */
  let imagesReady = Promise.resolve();
  let started = false;
  let endTilt = () => {};

  // measures where every printed photo will sit once the scrapbook is on screen
  function measureTargets() {
    const sb = $("#scrapbook");
    sb.classList.add("measuring");
    const vh = window.innerHeight;
    const items = [...document.querySelectorAll(".card")].map((card, i) => {
      const print = $(".print", card);
      const r = print.getBoundingClientRect();
      return {
        i, card, print,
        w: print.offsetWidth,
        h: print.offsetHeight,
        cx: r.left + r.width / 2,
        cy: r.top + r.height / 2,
        rot: parseFloat(card.style.getPropertyValue("--rot")) || 0,
        // photos that start on screen land exactly in place; the rest drop down into the page
        lands: r.top < vh * 0.82 && r.bottom > 60
      };
    });
    sb.classList.remove("measuring");
    return items;
  }

  async function begin(dayBtn) {
    if (started) return;
    started = true;

    dayBtn.classList.add("is-pressed");
    startMusic();                                        // inside the click, on purpose
    endTilt();

    await Promise.race([imagesReady, new Promise(r => setTimeout(r, 3000))]);

    window.scrollTo(0, 0);
    const scene = $("#calendar-scene");
    const sb = $("#scrapbook");
    const intro = $("#sb-intro");

    const br = dayBtn.getBoundingClientRect();
    const origin = { x: br.left + br.width / 2, y: br.top + br.height / 2 };

    const items = measureTargets();
    items.forEach(it => { if (it.lands) it.card.classList.add("pre-land"); });
    sb.classList.add("live");

    const canAnimate = typeof Element.prototype.animate === "function" && !reduced;
    if (!canAnimate) return simpleReveal(scene, intro, items);

    /* ---- build one small clone of every photo at the date ---- */
    const layer = $("#burst-layer");
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const narrow = vw < 640;
    const D = narrow ? 3300 : 3600;                      // length of each photo's journey
    const STAGGER = 46;                                  // delay between photos

    // evenly spread directions, shuffled, so the burst fans out in every direction
    const angles = items.map((_, k) => (k / items.length) * Math.PI * 2 + (Math.random() - 0.5) * 0.5)
      .sort(() => Math.random() - 0.5);
    const layers = items.map((_, k) => k).sort(() => Math.random() - 0.5);

    let remaining = items.length;
    const finishAll = () => { if (--remaining === 0) finishTransition(); };

    items.forEach((it, k) => {
      const clone = it.print.cloneNode(true);
      clone.classList.add("burst-photo");
      clone.style.width = it.w + "px";
      clone.style.height = it.h + "px";
      clone.style.zIndex = String(layers[k] + 1);
      layer.appendChild(clone);

      const dw = narrow ? between(Math.random, 78, 118) : between(Math.random, 124, 190);
      const s = dw / it.w;                               // scale while scattered
      const dh = it.h * s;
      const reach = between(Math.random, 0.45, 1);
      const sx = clamp(origin.x + Math.cos(angles[k]) * vw * 0.46 * reach, dw / 2 + 10, vw - dw / 2 - 10);
      const sy = clamp(origin.y + Math.sin(angles[k]) * vh * 0.42 * reach, dh / 2 + 10, vh - dh / 2 - 10);
      const dx = sx + between(Math.random, -20, 20);
      const dy = sy + between(Math.random, -16, 16);
      const r0 = between(Math.random, -28, 28);
      const r1 = between(Math.random, -22, 22);
      const r2 = r1 + between(Math.random, -9, 9);

      // x/y here are where the photo's CENTER should be
      const T = (x, y, rot, sc) => `translate(${(x - it.w / 2).toFixed(1)}px, ${(y - it.h / 2).toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${sc})`;

      const endX = it.lands ? it.cx : clamp(it.cx, 40, vw - 40);
      const endY = it.lands ? it.cy : vh + it.h * 0.4;
      const endRot = it.lands ? it.rot : it.rot + between(Math.random, -10, 10);
      const endScale = it.lands ? 1 : 0.8;

      const frames = [
        { offset: 0,    transform: T(origin.x, origin.y, r0, 0.04), opacity: 0, easing: "cubic-bezier(.12,.8,.25,1)" },
        { offset: 0.34, transform: T(sx, sy, r1, s),                opacity: 1, easing: "ease-in-out" },
        { offset: 0.5,  transform: T(dx, dy, r2, s * 1.02),         opacity: 1,
          easing: it.lands ? "cubic-bezier(.5,0,.12,1)" : "cubic-bezier(.5,0,.9,.7)" }
      ];
      if (!it.lands) {
        frames.push({ offset: 0.86, transform: T(lerp(dx, endX, 0.9), lerp(dy, endY, 0.9), lerp(r2, endRot, 0.9), lerp(s, endScale, 0.9)), opacity: 1, easing: "linear" });
      }
      frames.push({ offset: 1, transform: T(endX, endY, endRot, endScale), opacity: it.lands ? 1 : 0 });

      const anim = clone.animate(frames, { duration: D, delay: k * STAGGER, fill: "both" });
      let done = false;
      const land = () => {
        if (done) return;
        done = true;
        if (it.lands) {                                   // swap the flying copy for the real photo, same spot
          it.card.classList.remove("pre-land");
          it.card.classList.add("landed");
        }
        clone.remove();
        finishAll();
      };
      anim.addEventListener("finish", land);
      setTimeout(land, D + k * STAGGER + 1500);           // safety net
    });

    /* ---- the rest of the choreography ---- */
    setTimeout(() => scene.classList.add("leaving"), 500);
    setTimeout(() => { scene.hidden = true; }, 2000);
    setTimeout(() => intro.classList.add("show"), 1900);

    function finishTransition() {
      document.documentElement.classList.remove("locked");
      setupReveals();
      showScrollHint();
    }
  }

  // fallback for very old browsers or when reduced motion is on
  function simpleReveal(scene, intro, items) {
    scene.classList.add("leaving");
    setTimeout(() => { scene.hidden = true; }, 1400);
    items.forEach(it => it.card.classList.remove("pre-land"));
    setTimeout(() => intro.classList.add("show"), 600);
    setTimeout(() => {
      document.documentElement.classList.remove("locked");
      setupReveals();
      showScrollHint();
    }, 900);
  }

  /* ======================================================================
     6) SCROLL REVEALS
     ====================================================================== */
  function setupReveals() {
    const cards = [...document.querySelectorAll(".card:not(.landed)")];
    const letter = $("#letter-sheet");
    const closing = $("#closing");

    if (!("IntersectionObserver" in window)) {
      cards.forEach(c => c.classList.add("in"));
      letter.classList.add("in");
      closing.classList.add("in");
      return;
    }
    const watch = (els, options, cls) => {
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add(cls); io.unobserve(e.target); }
        });
      }, options);
      els.forEach(el => io.observe(el));
    };
    watch(cards, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }, "in");
    watch([letter], { threshold: 0.1, rootMargin: "0px 0px -8% 0px" }, "in");
    watch([closing], { threshold: 0.6, rootMargin: "0px 0px -6% 0px" }, "in");
  }

  function showScrollHint() {
    const hint = $("#scroll-hint");
    setTimeout(() => hint.classList.add("on"), 700);
    const hide = () => {
      if (window.scrollY > 40) {
        hint.classList.remove("on");
        window.removeEventListener("scroll", hide);
      }
    };
    window.addEventListener("scroll", hide, { passive: true });
  }

  /* ======================================================================
     START
     ====================================================================== */
  const dayBtn = buildCalendar();
  imagesReady = buildScrapbook();
  buildLetter();
  setupMusic();
  endTilt = setupTilt();

  if (dayBtn) dayBtn.addEventListener("click", () => begin(dayBtn));
  else console.warn("[scrapbook] The monthsary day was not found on the calendar. Check CONFIG.monthsary.");
})();

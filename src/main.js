/* ------------------------------------------------------------------ */
/* Content — pulled from the main portfolio (Prathamesh_Kulkarni_portfolio) */
/* ------------------------------------------------------------------ */

import { ASCII_BIG, ASCII_SMALL } from "./ascii.js";

const EMAIL = "prathameshkulkarni22092004@gmail.com";

const PROJECTS = [
  {
    index: "01",
    title: "flakeguard",
    year: "2026",
    category: "Open source · developer tooling",
    summary:
      "A CLI that finds the tests which randomly pass and fail, ranks them by how unreliable they are, and shows you why — so you can trust your test suite again.",
    outcomes: [
      "Reads JUnit XML, TAP and Jest JSON — one tool for any language",
      "Explainable flakiness score, plus failure-signature clustering",
      "Zero runtime dependencies; ships a GitHub Action that reports on pull requests",
    ],
    stack: ["Python", "CLI", "GitHub Actions", "MIT · PyPI"],
    repo: "https://github.com/PrathameshKulkarni2k4/flakeguard",
  },
  {
    index: "02",
    title: "CineMatch",
    year: "2026",
    category: "Recommender · live demo",
    summary:
      "A content-based movie recommender with a streaming-style interface. Pick a film and it ranks all 4,806 titles in its library by metadata similarity.",
    outcomes: [
      "Ranks 4,806 titles by similarity across genres, keywords, cast and crew",
      "Posters, official trailers and a where-to-watch lookup via TMDB / JustWatch",
      "A single self-contained page — no build step and no server",
    ],
    stack: ["JavaScript", "TMDB API", "Cosine similarity"],
    live: "https://prathameshkulkarni2k4.github.io/cinematch/",
    repo: "https://github.com/PrathameshKulkarni2k4/cinematch",
  },
  {
    index: "03",
    title: "RoomBuddy",
    year: "2025 — now",
    category: "Real-time booking platform",
    summary:
      "A PG room-booking platform for students and owners, with live availability and separate role-based access for the two sides of the marketplace.",
    outcomes: [
      "Real-time room availability pushed over Socket.IO",
      "JWT auth with role-based access, rate limits and a booking state machine",
      "Razorpay webhook with HMAC check; Cloudinary image pipeline",
      "Redesigned UI on design tokens, lazy routes and WebP images",
    ],
    stack: ["React 19", "Vite", "Express", "MongoDB", "Socket.IO", "JWT"],
    live: "https://roombuddyforstudent.vercel.app/",
    repo: "https://github.com/PrathameshKulkarni2k4/room-booking-system",
  },
  {
    index: "04",
    title: "TiffinSplit",
    year: "2026",
    category: "Full-stack web app",
    summary:
      "A meal-cost sharing app that settles shared tiffin expenses fairly across a group, built type-safe end to end on Next.js and Supabase.",
    outcomes: [
      "Shared TypeScript types across the client and the server",
      "PostgreSQL through Supabase, with SSR auth via @supabase/ssr",
      "Vitest unit tests alongside a typed typecheck",
    ],
    stack: ["TypeScript", "Next.js", "Supabase (PostgreSQL)", "Tailwind CSS", "Vitest"],
    live: "https://tiffinsplit.vercel.app",
    repo: "https://github.com/PrathameshKulkarni2k4/tiffinsplit",
  },
  {
    index: "05",
    title: "Digipanchayat",
    year: "2025 — now",
    category: "Applied AI · rural governance",
    summary:
      "A rural governance portal that automates citizen services, with an LLM assistant that answers questions about government schemes in plain language.",
    outcomes: [
      "LLM assistant on the Anthropic API answering citizen scheme queries",
      "Role-based dashboards for admins, officers and citizens",
      "Eight government schemes modelled and seeded for eligibility lookup",
    ],
    stack: ["React", "Express", "MongoDB", "Anthropic API", "JWT"],
    live: "https://airgss-megaproject.vercel.app",
    repo: "https://github.com/PrathameshKulkarni2k4/AIRGSS-megaproject",
  },
  {
    index: "06",
    title: "Narratia",
    year: "2025",
    category: "Collaborative writing",
    summary:
      "A storytelling platform where each contributor drafts in their own space, and the drafts are merged into one coherent narrative.",
    outcomes: [
      "Per-member draft spaces with a merge step that reconciles them",
      "React 19 and Vite on the front end, Express and MongoDB behind it",
      "JWT auth and a Cloudinary media pipeline",
    ],
    stack: ["React 19", "Vite", "Express", "MongoDB", "JWT"],
    repo: "https://github.com/PrathameshKulkarni2k4/Narratia",
  },
  {
    index: "07",
    title: "MLOps Production Hub",
    year: "2026",
    category: "ML engineering",
    summary:
      "My MLOps track — what happens after the notebook, from reproducible dependency pinning to a tested and linted Python project.",
    outcomes: [
      "Reproducible environment with uv and pinned requirements",
      "pytest suite plus ruff lint and format checks",
      "One-command setup, sync, test and lint through Make targets",
    ],
    stack: ["Python", "uv", "pytest", "ruff", "Make"],
    repo: "https://github.com/PrathameshKulkarni2k4/mlops-production-hub",
  },
  {
    index: "08",
    title: "Freefall",
    year: "2026",
    category: "Open source · Windows support",
    summary:
      "Contributing the Windows side of an open-source voice + screen agent: it types into the right window, by name, without stealing your focus.",
    outcomes: [
      "UI Automation path that types into a background window and reads the value back to verify it",
      "Occlusion measurements (0/9 vs 9/9 runs) that produced the off-target-window rule",
      "PR reviews, benchmarks and CLI fixes across the Windows client",
    ],
    stack: ["Rust", "Windows UI Automation", "Python", "GitHub"],
    repo: "https://github.com/PrathameshKulkarni2k4/freefall",
  },
  {
    index: "09",
    title: "Ekagra",
    year: "2025",
    category: "Android app · focus timer",
    summary:
      "Ekagra (एकाग्र) — one-pointed focus. A focus timer for Android with real app blocking, not a countdown you can ignore.",
    outcomes: [
      "Flutter UI over a native Kotlin blocking engine",
      "Blocked apps stay blocked while a session runs",
      "Private build — Android only",
    ],
    stack: ["Flutter", "Kotlin", "Android"],
  },
  {
    index: "10",
    title: "Rust games",
    year: "2026",
    category: "Personal · Bevy engine",
    summary:
      "Two games written in Rust on the Bevy engine: Lamplighter, a roguelike against shadows, and Wanderer, a GTA-like city rebuilt as the Lohagad fort.",
    outcomes: [
      "Lamplighter: seeded 9-room cellars, fog of war, lamps and relic weight",
      "Wanderer: generated city, drivable car, police chases, minimap and shards",
      "Plugin-per-feature structure with a shared GameSet ordering enum",
    ],
    stack: ["Rust", "Bevy"],
    repo: "https://github.com/PrathameshKulkarni2k4/rust-games",
  },
];

const SKILL_GROUPS = [
  { title: "Languages", items: ["Java", "C++", "C", "Python", "JavaScript", "TypeScript", "SQL"] },
  { title: "Frontend", items: ["React", "Next.js", "Angular", "Tailwind CSS", "Vite", "HTML/CSS"] },
  { title: "Backend", items: ["Node.js", "Express", ".NET", "REST APIs", "JWT Auth", "Socket.IO"] },
  { title: "Databases", items: ["MongoDB", "PostgreSQL (Supabase)", "MySQL", "MSSQL", "Oracle"] },
  { title: "Mobile", items: ["Flutter", ".NET MAUI", "Android"] },
  {
    title: "AI & ML",
    items: ["Generative AI / LLM APIs (Anthropic)", "Machine Learning (scikit-learn)", "NLP"],
  },
  {
    title: "Testing & tooling",
    items: ["Vitest", "pytest", "GitHub Actions", "Git", "Vercel", "Cloudinary", "Figma"],
  },
  {
    title: "Fundamentals",
    items: ["Data Structures & Algorithms", "DBMS", "OOP", "Operating Systems"],
  },
];

const TIMELINE = [
  {
    title: "Software Developer",
    org: "Xperate · Pune, India",
    period: "Apr 2026 — Present",
    year: "2026",
    detail:
      "Building bespoke software for law firms, vendors and SME businesses at an international product and services company (UK HQ, teams across India, UK, Canada and Australia).",
  },
  {
    title: "Trainee Software Developer",
    org: "Xperate · Pune, India",
    period: "Dec 2025 — Apr 2026",
    year: "2025",
    detail:
      "Joined the engineering team while finishing my degree, and was promoted to Software Developer within four months.",
  },
  {
    title: "Salesforce Developer Intern",
    org: "SmartInternz · Virtual",
    period: "2024",
    year: "2024",
    detail:
      "Completed 30+ development tasks with 100% on-time delivery across Apex triggers, Flows, Lightning components and CRM workflows.",
  },
  {
    title: "Android Developer Intern",
    org: "Google Developers · Virtual",
    period: "2024",
    year: "2024",
    detail:
      "Built through guided Android fundamentals — app architecture, lifecycle and UI construction.",
  },
  {
    title: "B.Tech, Computer Science & Engineering",
    org: "DKTE Society's Textile & Engineering Institute, Ichalkaranji",
    period: "2022 — 2026",
    year: "2026",
    detail: "CGPA 8.74 · GATE 2025 qualified",
  },
  {
    title: "Higher Secondary Certificate",
    org: "P.V.P. Mahavidyalaya, Kavathe Mahankal",
    period: "2020 — 2022",
    year: "2022",
    detail: "83.17%",
  },
  {
    title: "Secondary School Certificate",
    org: "Hanuman Vidyalaya, Agalgaon",
    period: "2019 — 2020",
    year: "2020",
    detail: "93.40%",
  },
];

const BEYOND = [
  "Registered Design No. 467176-001 — Patent Office of India (2025)",
  "AWS Academy Cloud Foundations (2025)",
  "200+ problems solved on LeetCode",
  "Cisco Networking Essentials certified",
  "Smart India Hackathon participant",
];

const projectBody = (p) => `
  <p>${p.summary}</p>
  <ul>${p.outcomes.map((o) => `<li>${o}</li>`).join("")}</ul>
  <p>${p.stack.map((s) => `<span class="pill">${s}</span>`).join("")}</p>
  <p>${p.live ? `<a href="${p.live}" target="_blank" rel="noreferrer">Live →</a>` : ""}
     ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noreferrer">Code →</a>` : ""}</p>
`;

const PEOPLE = [
  {
    id: "about",
    num: "01",
    chapter: "About",
    name: "The Chronicler",
    photo: "chronicler",
    year: "2026",
    pos: [22, 36],
    slides: [
      {
        eyebrow: "Chapter 01 · About",
        title: "The Chronicler",
        year: "2026",
        label: "The Record",
        body: `
          <p><strong>Prathamesh Kulkarni</strong> — full-stack and AI engineer, Software Developer at Xperate, Pune.</p>
          <p>I build full-stack products with the MERN stack — and wire in machine learning where it actually earns its place.
          The rest of the record is in <a href="#/work">the Architect's wing</a>,
          <a href="#/experience">the Keeper's ledger</a>, <a href="#/stack">the Smith's forge</a>
          and <a href="#/contact">the Herald's post</a>.</p>
        `,
      },
      {
        eyebrow: "Chapter 01 · About",
        title: "The Numbers",
        year: "2025",
        label: "The Numbers",
        body: `
          <p>What the record counts:</p>
          <p><span class="pill">8.74 CGPA</span><span class="pill">GATE 2025 qualified</span>
          <span class="pill">200+ LeetCode solved</span><span class="pill">10 projects shipped</span></p>
        `,
      },
      {
        eyebrow: "Chapter 01 · About",
        title: "The Forge",
        year: "2026",
        label: "The Forge",
        body: `
          <p>Software Developer at <a href="https://www.linkedin.com/company/xperate" target="_blank" rel="noreferrer">Xperate</a>, Pune — building bespoke software for law firms and SME businesses.
          B.Tech in Computer Science from DKTE Society's Textile &amp; Engineering Institute.</p>
          <p>I care about systems that ship: clean APIs, real-time data, and interfaces people can actually use.
          Open to full-stack and AI engineering roles.</p>
        `,
      },
      {
        eyebrow: "Chapter 01 · About",
        title: "Also Worth Knowing",
        year: "2025",
        label: "Also Worth Knowing",
        body: `<ul>${BEYOND.map((b) => `<li>${b}</li>`).join("")}</ul>`,
      },
    ],
  },
  {
    id: "work",
    num: "02",
    chapter: "Work",
    name: "The Architect",
    photo: "architect",
    year: "2026",
    pos: [53, 26],
    slides: [
      {
        eyebrow: "Chapter 02 · Work",
        title: "The Architect",
        year: "2026",
        label: "The Blueprints",
        body: `
          <p>Ten things I have drawn and built — an open-source flaky-test hunter, a movie recommender,
          a room-booking platform, a meal-cost splitter, a rural governance portal, a writing platform,
          an MLOps track, a Windows contribution and two Rust games.</p>
          <p>Scroll, or use ↓, to walk through the blueprints.</p>
        `,
      },
      ...PROJECTS.map((p) => ({
        eyebrow: `Chapter 02 · Work · ${p.category}`,
        title: p.title,
        year: p.year,
        label: p.title,
        body: projectBody(p),
      })),
    ],
  },
  {
    id: "experience",
    num: "03",
    chapter: "Experience",
    name: "The Keeper",
    photo: "keeper",
    year: "2026",
    pos: [80, 50],
    slides: [
      {
        eyebrow: "Chapter 03 · Experience",
        title: "The Keeper",
        year: "2026",
        label: "The Ledger",
        body: `
          <p>Six years in one ledger — two roles at Xperate, two internships, a B.Tech and two school records.</p>
        `,
      },
      ...TIMELINE.map((t) => ({
        eyebrow: `Chapter 03 · Experience · ${t.period}`,
        title: t.title,
        year: t.year,
        label: t.org.split(" · ")[0],
        body: `<p>${t.org}</p><p>${t.detail}</p>`,
      })),
    ],
  },
  {
    id: "stack",
    num: "04",
    chapter: "Stack",
    name: "The Smith",
    photo: "smith",
    year: "2026",
    pos: [37, 70],
    slides: [
      {
        eyebrow: "Chapter 04 · Stack",
        title: "The Smith",
        year: "2026",
        label: "The Forge",
        body: `
          <p>The tools I work at every day, grouped as they are actually used — not as one long list.</p>
          <p>Everything here has been used to ship something in <a href="#/work">the Architect's wing</a>.</p>
        `,
      },
      ...SKILL_GROUPS.map((g) => ({
        eyebrow: "Chapter 04 · Stack",
        title: g.title,
        year: "2026",
        label: g.title,
        body: `<p>${g.items.map((i) => `<span class="pill">${i}</span>`).join("")}</p>`,
      })),
    ],
  },
  {
    id: "contact",
    num: "05",
    chapter: "Contact",
    name: "The Herald",
    photo: "herald",
    year: "2026",
    pos: [67, 72],
    slides: [
      {
        eyebrow: "Chapter 05 · Contact",
        title: "The Herald",
        year: "2026",
        label: "The Post",
        body: `
          <p>Currently building software at Xperate in Pune. Open to full-stack and AI engineering roles — if you want to talk about a role, a project or a collaboration, email is the fastest way to reach me. I reply to everything.</p>
        `,
      },
      {
        eyebrow: "Chapter 05 · Contact",
        title: "The Channels",
        year: "2026",
        label: "The Channels",
        body: `
          <p><a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="tel:+919322812459">+91 93228 12459</a></p>
          <p><a href="https://github.com/PrathameshKulkarni2k4" target="_blank" rel="noreferrer">GitHub</a> ·
          <a href="https://www.linkedin.com/in/prathameshkulkarni2k4/" target="_blank" rel="noreferrer">LinkedIn</a> ·
          <a href="https://leetcode.com/u/PrathameshKulkarni2k4/" target="_blank" rel="noreferrer">LeetCode</a></p>
          <p>Pune, Maharashtra, India</p>
        `,
      },
      {
        eyebrow: "Chapter 05 · Contact",
        title: "The Dossier",
        year: "2026",
        label: "The Dossier",
        body: `
          <p>One page, everything on it.</p>
          <p><a href="/Prathamesh_Kulkarni_Resume.pdf" target="_blank" rel="noreferrer">Download résumé →</a></p>
        `,
      },
    ],
  },
];

const byId = (id) => PEOPLE.find((p) => p.id === id);
const $ = (id) => document.getElementById(id);

/* ------------------------------------------------------------------ */
/* sound: a quiet ambient drone + UI clicks, all synthesised          */
/* ------------------------------------------------------------------ */

const Sound = (() => {
  let ctx = null;
  let master = null;
  let on = false;
  let ambient = null;

  function ensure() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
  }

  function startAmbient() {
    if (ambient) return;
    const g = ctx.createGain();
    g.gain.value = 0.5;
    g.connect(master);

    // two low detuned sines through a lowpass — the drone
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 240;
    lp.Q.value = 0.6;
    lp.connect(g);

    [55, 82.4, 110.5].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const og = ctx.createGain();
      og.gain.value = i === 0 ? 0.5 : 0.22;
      o.connect(og).connect(lp);
      o.start();
    });

    // slow swell
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.06;
    const lfoG = ctx.createGain();
    lfoG.gain.value = 0.22;
    lfo.connect(lfoG).connect(g.gain);
    lfo.start();

    // air: filtered noise
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.35;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 620;
    bp.Q.value = 0.5;
    const ng = ctx.createGain();
    ng.gain.value = 0.05;
    src.connect(bp).connect(ng).connect(g);
    src.start();

    ambient = g;
  }

  function blip(freq, dur, gain, type = "sine") {
    if (!ctx || !on) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  function whoosh() {
    if (!ctx || !on) return;
    const t = ctx.currentTime;
    const len = ctx.sampleRate * 0.45;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.4;
    bp.frequency.setValueAtTime(320, t);
    bp.frequency.exponentialRampToValueAtTime(1400, t + 0.4);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.11, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    src.connect(bp).connect(g).connect(master);
    src.start(t);
  }

  function fade(to, secs) {
    if (!master) return;
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(to, t + secs);
  }

  return {
    isOn: () => on,
    start() {
      ensure();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      startAmbient();
      on = true;
      fade(0.55, 2.2);
    },
    stop() {
      on = false;
      fade(0, 0.5);
    },
    click: () => blip(880, 0.07, 0.07),
    hover: () => blip(1320, 0.035, 0.02),
    ping: () => blip(440, 0.5, 0.05),
    whoosh,
  };
})();

const soundBtn = $("sound-btn");
soundBtn.addEventListener("click", () => {
  if (Sound.isOn()) {
    Sound.stop();
    soundBtn.setAttribute("aria-pressed", "false");
  } else {
    Sound.start();
    soundBtn.setAttribute("aria-pressed", "true");
    Sound.click();
  }
});

$("chapters-btn").addEventListener("click", () => {
  Sound.click();
  $("drawer").classList.toggle("hidden");
});

/* ------------------------------------------------------------------ */
/* ripple field — expanding rings + drifting dust                      */
/* ------------------------------------------------------------------ */

const fxCanvas = $("fx");
const fxc = fxCanvas.getContext("2d");
let rings = [];
let dust = [];
let w = 0;
let h = 0;

function sizeFx() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = window.innerWidth;
  h = window.innerHeight;
  fxCanvas.width = w * dpr;
  fxCanvas.height = h * dpr;
  fxc.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = Math.round((w * h) / 30000);
  dust = Array.from({ length: Math.min(70, n) }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 0.4 + Math.random() * 1.3,
    vy: 0.05 + Math.random() * 0.22,
    vx: -0.12 + Math.random() * 0.24,
    a: 0.06 + Math.random() * 0.22,
    ph: Math.random() * 6.28,
  }));
}

function addRing(x, y, maxR, alpha = 0.22) {
  rings.push({ x, y, r: 0, maxR, alpha });
}

function drawFx(t) {
  fxc.clearRect(0, 0, w, h);

  for (const d of dust) {
    d.y -= d.vy;
    d.x += d.vx + Math.sin(t / 1800 + d.ph) * 0.1;
    if (d.y < -8) {
      d.y = h + 8;
      d.x = Math.random() * w;
    }
    fxc.beginPath();
    fxc.fillStyle = `rgba(200, 214, 230, ${d.a})`;
    fxc.arc(d.x, d.y, d.r, 0, 6.283);
    fxc.fill();
  }

  for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i];
    r.r += 1.4 + r.maxR / 420;
    const k = r.r / r.maxR;
    if (k >= 1) {
      rings.splice(i, 1);
      continue;
    }
    const a = r.alpha * (1 - k) * (1 - k);
    fxc.beginPath();
    fxc.strokeStyle = `rgba(214, 226, 240, ${a})`;
    fxc.lineWidth = 1;
    fxc.arc(r.x, r.y, r.r, 0, 6.283);
    fxc.stroke();
  }
  requestAnimationFrame(drawFx);
}

let ringTimer = 0;
function tickRings() {
  const cx = w * (0.25 + Math.random() * 0.5);
  const cy = h * (0.25 + Math.random() * 0.5);
  addRing(cx, cy, Math.min(w, h) * (0.35 + Math.random() * 0.3), 0.16);
  ringTimer = window.setTimeout(tickRings, 1100 + Math.random() * 900);
}

window.addEventListener("resize", sizeFx);
window.addEventListener("pointerdown", (e) => {
  addRing(e.clientX, e.clientY, Math.min(w, h) * 0.45, 0.3);
  Sound.ping();
});
sizeFx();
requestAnimationFrame(drawFx);
tickRings();

/* ------------------------------------------------------------------ */
/* loader                                                              */
/* ------------------------------------------------------------------ */

const loaderEl = $("loader");
const loaderBar = $("loader-bar");
const loaderNum = $("loader-num");
const gateEl = $("gate");

let loadPct = 0;
const loadTimer = setInterval(() => {
  loadPct = Math.min(100, loadPct + 3 + Math.random() * 6);
  loaderBar.style.width = loadPct + "%";
  loaderNum.textContent = Math.round(loadPct);
  if (loadPct >= 100) {
    clearInterval(loadTimer);
    setTimeout(() => {
      loaderEl.classList.add("hidden");
      if (!routed) {
        gateEl.classList.remove("hidden");
        buildGate();
      }
    }, 420);
  }
}, 80);

/* ------------------------------------------------------------------ */
/* gate: five chapter nodes around a dashed circle                     */
/* ------------------------------------------------------------------ */

let gatePick = null;

function buildGate() {
  const picker = $("gate-picker");
  if (picker.dataset.built) return;
  picker.dataset.built = "1";
  const n = PEOPLE.length;
  PEOPLE.forEach((p, i) => {
    const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
    const btn = document.createElement("button");
    btn.className = "gate-node";
    btn.type = "button";
    btn.innerHTML = `<span>${p.num}<small>${p.chapter}</small></span>`;
    btn.style.left = `calc(50% + ${Math.cos(a) * 36}% - 43px)`;
    btn.style.top = `calc(50% + ${Math.sin(a) * 36}% - 43px)`;
    btn.addEventListener("mouseenter", () => Sound.hover());
    btn.addEventListener("click", () => {
      gatePick = p.id;
      picker.querySelectorAll(".gate-node").forEach((x) => x.classList.remove("on"));
      btn.classList.add("on");
      Sound.click();
    });
    btn.addEventListener("dblclick", () => go(p.id));
    picker.appendChild(btn);
  });
}

$("gate-enter").addEventListener("click", () => {
  document.body.classList.remove("at-gate");
  Sound.start();
  soundBtn.setAttribute("aria-pressed", "true");
  Sound.click();
  if (gatePick) go(gatePick);
  else go("");
});

/* ------------------------------------------------------------------ */
/* routing                                                             */
/* ------------------------------------------------------------------ */

let routed = false;

function go(id) {
  location.hash = id ? "#/" + id : "#/";
}

function route() {
  routed = true;
  document.body.classList.remove("at-gate");
  const id = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  gateEl.classList.add("hidden");
  loaderEl.classList.add("hidden");
  $("view-index").classList.add("hidden");
  $("view-person").classList.add("hidden");
  $("drawer").classList.add("hidden");

  if (id && byId(id)) showPerson(byId(id));
  else showIndex();
}

window.addEventListener("hashchange", route);

/* ------------------------------------------------------------------ */
/* the portrait field (index)                                          */
/* ------------------------------------------------------------------ */

function showIndex() {
  const view = $("view-index");
  view.classList.remove("hidden");
  const field = $("field");
  field.innerHTML = "";
  const lines = $("field-lines");
  lines.setAttribute("viewBox", "0 0 100 100");
  lines.setAttribute("preserveAspectRatio", "none");

  PEOPLE.forEach((p) => {
    const b = document.createElement("button");
    b.className = "portrait";
    b.type = "button";
    b.style.left = p.pos[0] + "%";
    b.style.top = p.pos[1] + "%";
    b.innerHTML = `
      <span class="frame">
        <pre class="ascii ascii-sm" aria-hidden="true">${ASCII_SMALL[p.id]}</pre>
        <span class="num">${p.num}</span>
      </span>
      <span class="name">${p.name}</span>`;
    b.setAttribute("aria-label", `${p.name} — ${p.chapter}`);
    b.addEventListener("mouseenter", () => Sound.hover());
    b.addEventListener("click", () => {
      Sound.click();
      go(p.id);
    });
    field.appendChild(b);
  });

  const pairs = [
    [0, 1],
    [1, 2],
    [2, 4],
    [4, 3],
    [3, 0],
    [0, 2],
    [1, 3],
  ];
  lines.innerHTML = pairs
    .map(([a, b]) => {
      const [x1, y1] = PEOPLE[a].pos;
      const [x2, y2] = PEOPLE[b].pos;
      const mx = (x1 + x2) / 2 + (y2 - y1) * 0.18;
      const my = (y1 + y2) / 2 - (x2 - x1) * 0.18;
      return `<path vector-effect="non-scaling-stroke" d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}"/>`;
    })
    .join("");
}

/* ------------------------------------------------------------------ */
/* the person page: full-screen slides                                 */
/* ------------------------------------------------------------------ */

let current = null;
let dotsEl = null;
let lastSlide = -1;

function showPerson(p) {
  current = p;
  $("view-person").classList.remove("hidden");
  const host = $("slides");
  host.innerHTML = "";
  host.scrollTop = 0;
  lastSlide = -1;

  p.slides.forEach((s, i) => {
    const sec = document.createElement("section");
    sec.className = "slide" + (i === 0 ? " slide--symbol" : "");
    sec.dataset.year = s.year;
    const px = 46 + ((i % 3) - 1) * 12;
    const py = 42 + (i % 2) * 10;
    sec.innerHTML = `
      <img class="slide-art" src="/photos/${p.photo}-wide.jpg" alt="" loading="lazy"
           style="object-position:${px}% ${py}%" />
      ${i === 0 ? `<pre class="ascii ascii-lg" aria-hidden="true">${ASCII_BIG[p.id]}</pre>` : ""}
      <div class="slide-copy">
        <p class="eyebrow">${s.eyebrow}</p>
        <h2>${s.title}</h2>
        ${s.body}
      </div>`;
    host.appendChild(sec);
  });

  dotsEl = $("dots");
  dotsEl.innerHTML = "";
  p.slides.forEach((s, i) => {
    const d = document.createElement("button");
    d.className = "dot" + (i === 0 ? " on" : "");
    d.type = "button";
    d.setAttribute("aria-label", s.label);
    d.addEventListener("click", () => host.children[i].scrollIntoView({ behavior: "smooth" }));
    dotsEl.appendChild(d);
  });
  const lab = document.createElement("span");
  lab.className = "dot-label";
  lab.id = "dot-label";
  lab.textContent = p.slides[0].label;
  dotsEl.appendChild(lab);

  $("rail-name").textContent = p.name;
  $("rail-year").textContent = p.slides[0].year;

  observeSlides();
}

let io = null;
function observeSlides() {
  if (io) io.disconnect();
  const host = $("slides");
  io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const i = [...host.children].indexOf(en.target);
        const s = current.slides[i];
        if (!s) continue;
        if (lastSlide !== -1 && i !== lastSlide) Sound.whoosh();
        lastSlide = i;
        dotsEl.querySelectorAll(".dot").forEach((d, k) => d.classList.toggle("on", k === i));
        const lab = $("dot-label");
        if (lab) lab.textContent = s.label;
        $("rail-year").textContent = s.year;
      }
    },
    { root: host, threshold: 0.55 }
  );
  [...host.children].forEach((el) => io.observe(el));
}

function stepSlide(dir) {
  const host = $("slides");
  if (!host || host.classList.contains("hidden")) return;
  const n = host.children.length;
  const idx = Math.round(host.scrollTop / host.clientHeight);
  const next = Math.max(0, Math.min(n - 1, idx + dir));
  host.children[next].scrollIntoView({ behavior: "smooth" });
}

$("btn-back").addEventListener("click", () => {
  Sound.click();
  go("");
});

/* ------------------------------------------------------------------ */
/* drawer + search                                                     */
/* ------------------------------------------------------------------ */

$("btn-menu").addEventListener("click", () => {
  Sound.click();
  $("drawer").classList.toggle("hidden");
});

$("drawer-list").innerHTML =
  PEOPLE.map((p) => `<a href="#/${p.id}"><span>${p.num}</span>${p.chapter} — ${p.name}</a>`).join("") +
  `<a href="#/"><span>✳</span>The Field</a>`;

$("btn-search").addEventListener("click", () => {
  Sound.click();
  $("search").classList.remove("hidden");
  $("search-input").focus();
});
$("search-close").addEventListener("click", () => $("search").classList.add("hidden"));

const SEARCH_INDEX = [];
PEOPLE.forEach((p) => {
  SEARCH_INDEX.push({ label: p.name, kind: "Who", href: "#/" + p.id, text: p.chapter });
  p.slides.forEach((s) => {
    SEARCH_INDEX.push({
      label: s.title,
      kind: "What",
      href: "#/" + p.id,
      text: s.label + " " + s.year,
      hay: (s.title + " " + s.label + " " + s.body).toLowerCase(),
    });
  });
});

const resultsEl = $("search-results");
$("search-input").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) {
    resultsEl.innerHTML = "";
    return;
  }
  const hits = SEARCH_INDEX.filter(
    (it) => it.label.toLowerCase().includes(q) || (it.hay || "").includes(q)
  ).slice(0, 12);
  resultsEl.innerHTML = hits.length
    ? hits
        .map(
          (h) =>
            `<li><a href="${h.href}"><small>${h.kind}</small>${h.label}<small>${h.text || ""}</small></a></li>`
        )
        .join("")
    : `<li><a><small>—</small>No results</a></li>`;
});

/* ------------------------------------------------------------------ */
/* keyboard                                                            */
/* ------------------------------------------------------------------ */

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    $("search").classList.add("hidden");
    $("drawer").classList.add("hidden");
    if (!$("view-person").classList.contains("hidden")) go("");
  }
  if (e.key === "ArrowDown" || e.key === "PageDown") stepSlide(1);
  if (e.key === "ArrowUp" || e.key === "PageUp") stepSlide(-1);
});

/* ------------------------------------------------------------------ */
/* boot                                                                */
/* ------------------------------------------------------------------ */

const bootId = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
if (bootId && byId(bootId)) route();


/* ------------------------------------------------------------------ */
/* symbol portraits shimmer                                            */
/* ------------------------------------------------------------------ */

const SYMS = " .`',:;~-=+*x#%&@";
setInterval(() => {
  document.querySelectorAll("pre.ascii").forEach((pre) => {
    if (!pre.offsetParent) return;
    const rows = pre.textContent.split("\n");
    for (let k = 0; k < 2; k++) {
      const r = Math.floor(Math.random() * rows.length);
      const c = Math.floor(Math.random() * rows[r].length);
      rows[r] = rows[r].slice(0, c) + SYMS[Math.floor(Math.random() * SYMS.length)] + rows[r].slice(c + 1);
    }
    pre.textContent = rows.join("\n");
  });
}, 160);

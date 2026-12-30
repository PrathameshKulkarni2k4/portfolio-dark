/* ------------------------------------------------------------------ */
/* Content — pulled from the main portfolio (Prathamesh_Kulkarni_portfolio) */
/* ------------------------------------------------------------------ */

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
    accent: "#22c55e",
    year: "2026",
    pos: [22, 36],
    photo: "/avatar.jpg",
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
    accent: "#f59e0b",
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
    accent: "#2dd4bf",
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
    accent: "#84cc16",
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
    accent: "#ef4444",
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

/* ------------------------------------------------------------------ */
/* small helpers                                                       */
/* ------------------------------------------------------------------ */

const $ = (id) => document.getElementById(id);

/* procedural art: a portrait card and a full-bleed slide backdrop ---- */

function portraitArt(p, i) {
  const a = p.accent;
  if (p.photo) {
    return `<img class="photo" src="${p.photo}" alt="${p.name} — ${p.chapter}" loading="lazy" />`;
  }
  return `
  <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="pg${i}" cx="50%" cy="72%" r="72%">
        <stop offset="0" stop-color="${a}" stop-opacity="0.34"/>
        <stop offset="0.55" stop-color="#08110e" stop-opacity="0.85"/>
        <stop offset="1" stop-color="#05060a"/>
      </radialGradient>
      <linearGradient id="pb${i}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#131a1c"/>
        <stop offset="1" stop-color="#070a0c"/>
      </linearGradient>
    </defs>
    <rect width="200" height="250" fill="#06090b"/>
    <rect width="200" height="250" fill="url(#pg${i})"/>
    <g opacity="0.5">
      ${Array.from({ length: 12 }, (_, k) => `<line x1="0" y1="${k * 22}" x2="200" y2="${k * 22}" stroke="#ffffff" stroke-opacity="0.04"/>`).join("")}
    </g>
    <path d="M100 54c-23 0-36 19-36 42 0 23 13 40 36 40s36-17 36-40c0-23-13-42-36-42z" fill="url(#pb${i})" stroke="${a}" stroke-opacity="0.45"/>
    <path d="M34 250c0-54 29-88 66-88s66 34 66 88z" fill="url(#pb${i})" stroke="${a}" stroke-opacity="0.35"/>
    <path d="M100 54c-23 0-36 19-36 42 0 8 2 15 5 22 6-16 18-27 31-27s25 11 31 27c3-7 5-14 5-22 0-23-13-42-36-42z" fill="${a}" fill-opacity="0.12"/>
    <text x="100" y="232" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="4" fill="${a}" fill-opacity="0.7">${p.num}</text>
  </svg>`;
}

function slideArt(accent, index, glyph) {
  const rings = [70, 120, 170, 220, 270]
    .map((r, k) => `<circle cx="1180" cy="470" r="${r}" stroke="${accent}" stroke-opacity="${0.22 - k * 0.03}" stroke-width="1"/>`)
    .join("");
  const ticks = Array.from({ length: 24 }, (_, k) => {
    const ang = (k / 24) * Math.PI * 2;
    const x1 = 1180 + Math.cos(ang) * 290;
    const y1 = 470 + Math.sin(ang) * 290;
    const x2 = 1180 + Math.cos(ang) * 312;
    const y2 = 470 + Math.sin(ang) * 312;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${accent}" stroke-opacity="0.22"/>`;
  }).join("");
  const poly = (n, r, rot) =>
    `<polygon points="${Array.from({ length: n }, (_, k) => {
      const a = (k / n) * Math.PI * 2 + rot;
      return `${(1180 + Math.cos(a) * r).toFixed(0)},${(470 + Math.sin(a) * r).toFixed(0)}`;
    }).join(" ")}" fill="none" stroke="${accent}" stroke-opacity="0.18"/>`;
  const polys = [poly(6, 150, 0.2), poly(3, 190, -0.4), poly(4, 110, 0.6)].join("");
  return `
  <svg class="slide-art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="sg${glyph}${index}" cx="72%" cy="50%" r="78%">
        <stop offset="0" stop-color="${accent}" stop-opacity="0.26"/>
        <stop offset="0.45" stop-color="#08110d" stop-opacity="0.85"/>
        <stop offset="1" stop-color="#04060a"/>
      </radialGradient>
    </defs>
    <rect width="1600" height="900" fill="#04060a"/>
    <rect width="1600" height="900" fill="url(#sg${glyph}${index})"/>
    <g>${rings}${ticks}${polys}</g>
    <text x="1180" y="470" text-anchor="middle" dominant-baseline="middle"
      font-family="Inter, sans-serif" font-size="120" font-weight="300"
      fill="${accent}" fill-opacity="0.07">${glyph}</text>
  </svg>`;
}

/* ------------------------------------------------------------------ */
/* embers — cheap 2D particle field                                    */
/* ------------------------------------------------------------------ */

const emberCanvas = $("embers");
const ectx = emberCanvas.getContext("2d");
let embers = [];

function sizeEmbers() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  emberCanvas.width = window.innerWidth * dpr;
  emberCanvas.height = window.innerHeight * dpr;
  ectx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = Math.round((window.innerWidth * window.innerHeight) / 26000);
  embers = Array.from({ length: Math.min(90, n) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 0.5 + Math.random() * 1.6,
    vy: 0.12 + Math.random() * 0.35,
    vx: -0.18 + Math.random() * 0.36,
    a: 0.12 + Math.random() * 0.4,
    ph: Math.random() * 6.28,
  }));
}

function drawEmbers(t) {
  ectx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const e of embers) {
    e.y -= e.vy;
    e.x += e.vx + Math.sin(t / 1600 + e.ph) * 0.12;
    if (e.y < -10) {
      e.y = window.innerHeight + 10;
      e.x = Math.random() * window.innerWidth;
    }
    ectx.beginPath();
    ectx.fillStyle = `rgba(74, 222, 128, ${e.a})`;
    ectx.arc(e.x, e.y, e.r, 0, 6.283);
    ectx.fill();
  }
  requestAnimationFrame(drawEmbers);
}

window.addEventListener("resize", sizeEmbers);
sizeEmbers();
requestAnimationFrame(drawEmbers);

/* ------------------------------------------------------------------ */
/* loader → gate                                                       */
/* ------------------------------------------------------------------ */

const loaderEl = $("loader");
const loaderBar = $("loader-bar");
const loaderNum = $("loader-num");
const loaderText = $("loader-text");
const gateEl = $("gate");

const LOAD_LINES = ["Waking the ruins…", "Lighting the fog…", "Reading the record…", "Ready."];

let loadPct = 0;
const loadTimer = setInterval(() => {
  loadPct = Math.min(100, loadPct + 4 + Math.random() * 7);
  loaderBar.style.width = loadPct + "%";
  loaderNum.textContent = Math.round(loadPct);
  loaderText.textContent = LOAD_LINES[Math.min(LOAD_LINES.length - 1, Math.floor(loadPct / 26))];
  if (loadPct >= 100) {
    clearInterval(loadTimer);
    setTimeout(() => {
      loaderEl.classList.add("hidden");
      if (!routed) {
        gateEl.classList.remove("hidden");
        buildGate();
      }
    }, 380);
  }
}, 90);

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
    btn.style.left = `calc(50% + ${Math.cos(a) * 36}% - 46px)`;
    btn.style.top = `calc(50% + ${Math.sin(a) * 36}% - 46px)`;
    btn.addEventListener("click", () => {
      gatePick = p.id;
      picker.querySelectorAll(".gate-node").forEach((x) => x.classList.remove("on"));
      btn.classList.add("on");
    });
    btn.addEventListener("dblclick", () => go(p.id));
    picker.appendChild(btn);
  });
}

$("gate-enter").addEventListener("click", () => {
  if (gatePick) go(gatePick);
  else go(""); // the field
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

  PEOPLE.forEach((p, i) => {
    const b = document.createElement("button");
    b.className = "portrait";
    b.type = "button";
    b.style.left = p.pos[0] + "%";
    b.style.top = p.pos[1] + "%";
    b.style.setProperty("--accent", p.accent);
    b.innerHTML = `<span class="frame">${portraitArt(p, i)}</span><span class="name">${p.name}</span>`;
    b.setAttribute("aria-label", `${p.name} — ${p.chapter}`);
    b.addEventListener("click", () => go(p.id));
    field.appendChild(b);
  });

  // faint dashed links between the portraits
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

function showPerson(p) {
  current = p;
  $("view-person").classList.remove("hidden");
  const host = $("slides");
  host.innerHTML = "";
  host.scrollTop = 0;
  document.documentElement.style.setProperty("--accent", p.accent);

  p.slides.forEach((s, i) => {
    const sec = document.createElement("section");
    sec.className = "slide";
    sec.dataset.year = s.year;
    sec.innerHTML = `
      ${slideArt(p.accent, i, p.num)}
      <div class="slide-copy">
        <p class="eyebrow">${s.eyebrow}</p>
        <h2>${s.title}</h2>
        ${s.body}
      </div>`;
    host.appendChild(sec);
  });

  // dots (bottom-left) + right rail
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

$("btn-back").addEventListener("click", () => go(""));

/* ------------------------------------------------------------------ */
/* drawer + search                                                     */
/* ------------------------------------------------------------------ */

$("btn-menu").addEventListener("click", () => {
  $("drawer").classList.toggle("hidden");
});

$("drawer-list").innerHTML =
  PEOPLE.map(
    (p) => `<a href="#/${p.id}"><span>${p.num}</span>${p.chapter} — ${p.name}</a>`
  ).join("") + `<a href="#/"><span>✳</span>The Field</a>`;

$("btn-search").addEventListener("click", () => {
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

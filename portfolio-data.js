/* ============================================================
   PORTFOLIO DATA — JOURNEY, EXPERIENCE, FOCUS, CREDENTIALS, SKILLS
   ============================================================ */

// ---------- JOURNEY ----------
// ---------- JOURNEY ----------
// ---------- JOURNEY ----------
// ---------- JOURNEY ----------
const JOURNEY_DATA = [
  {
    title: "B.A. Economics — Sri Venkateswara College, DU",
    date: "Aug 2025 – Aug 2026",
    paragraphs: [
      "Started a B.A. Economics after CUET 2025. A few months in, my interest in the course kept dropping — it wasn't matching where I actually wanted to go with finance.",
      "So I made the call to sit CUET again — a harder decision than it sounds, since most people in the same spot were told to just \"adjust\" for two more years."
    ],
    images: [
      {
        src: "venky-4.webp",
        alt: "Sri Venkateswara College campus"
      },
      {
        src: "venky-5.webp",
        alt: "Live at a concert"
      },
      {
        src: "venky-6.webp",
        alt: "College fest night event"
      },
      {
        src: "venky-2.webp",
        alt: "With friends at Sri Venkateswara College"
      },
      {
        src: "venky-3.webp",
        alt: "On a college trip"
      },
      {
        src: "venky-1.webp",
        alt: "A quieter moment during that year"
      }
    ]
  },
  {
    title: "Retook CUET — By Choice",
    date: "Jan 2026",
    paragraphs: [
      "Alongside the B.A. Economics, I was also pursuing a B.Com (Hons) dual degree through DU SOL — and it was going well, unlike the main course. That gap told me exactly what to fix.",
      "I went back into full CUET preparation while still attending regular classes, aiming for a straightforward B.Com (Hons) seat this time — no more mismatch between course and goal."
    ]
  },
  {
    title: "B.Com (Hons) — Atma Ram Sanatan Dharma College, DU",
    date: "Jul 2026 – 2029",
    paragraphs: [
      "Secured a B.Com (Hons) seat at ARSD — the exact course I'd been trying to reach since the beginning. The parallel B.Com (Hons) from DU SOL was withdrawn once this was confirmed, since two degrees can't run at once within DU.",
      "This is where the real build starts: building finance and automation skills around the degree."
    ]
  },
  {
    title: "A NEW JOURNEY BEGINS ",
    date: "14th August 2026",
    paragraphs: [
      "Today was the first day of a new chapter. A new college, a new environment, new people, and honestly, a completely different phase of life. It feels strange to think about how much has changed and how much is still waiting to happen. I don't know exactly where this journey will take me, but this is where I'm starting again — with a fresh college life, new goals, and a lot of things I want to build over the next six months. Maybe one day I'll look back at this first day and realize just how much changed from here."
    ]
  }
];
window.JOURNEY_DATA = JOURNEY_DATA;

// ---------- YASH OS / CURRENT STATE ----------
// Edit values here; the visual components do not need to change.
const YASH_OS_DATA = {
  title: "YASH OS",
  subtitle: "A live snapshot of the current chapter.",
  status: "Currently building",
  items: [
    { label: "Education", value: "B.Com (Hons.)", state: "active" },
    { label: "Current Focus", value: "Voice Over × Finance", state: "active" },
    { label: "Exploring", value: "AI & Automation", state: "exploring" },
    { label: "Building", value: "Voice Studio / n8n Workflows", state: "building" },
    { label: "Current Goal", value: "Build a strong voice portfolio and practical automation work", state: "editable" }
  ]
};
window.YASH_OS_DATA = YASH_OS_DATA;

// ---------- CURRENTLY ----------
// Keep this small snapshot current as life changes.
const CURRENTLY_DATA = [
  { label: "Studying", value: "B.Com (Hons.)" },
  { label: "Exploring", value: "Finance & Valuation" },
  { label: "Building", value: "Voice demos & AI workflows" },
  { label: "Learning", value: "n8n, AI agents and practical finance" }
];
window.CURRENTLY_DATA = CURRENTLY_DATA;

// ---------- JOURNEY YEAR INDEX ----------
// Only years with real entries are shown. Add a new populated record here when a new chapter is ready.
const JOURNEY_YEAR_DATA = [
  { year: "2025", entries: [
    { category: "Education", title: "B.A. Economics", text: "Started B.A. Economics at Sri Venkateswara College after CUET 2025." },
    { category: "Societies", title: "Campus community work", text: "Contributed to student communities at Connecting Dreams Foundation SVC, ASCEND (E-Cell) and TEDxSVC." }
  ] },
  { year: "2026", entries: [
    { category: "Milestone", title: "Retook CUET by choice", text: "Went back into CUET preparation while continuing the academic year." },
    { category: "Education", title: "B.Com (Hons.) at ARSD", text: "Secured the B.Com (Hons.) seat at Atma Ram Sanatan Dharma College, DU." },
    { category: "Current chapter", title: "A new journey begins", text: "Started a new college chapter and began building around commerce, finance, voice work and automation." }
  ] }
];
window.JOURNEY_YEAR_DATA = JOURNEY_YEAR_DATA;

// ---------- EXPERIENCE ----------
const EXPERIENCE_DATA = [
  {
    group: "voice",
    role: "Voice Over & Dubbing",
    org: "Voice Studio · Independent practice",
    date: "Building · 2026",
    desc: "Developing a voice portfolio across commercial, storytelling, documentary and character-dubbing formats."
  },
  {
    group: "automation",
    role: "AI Automation & Finance",
    org: "Independent projects · Current build",
    date: "Building · 2026",
    desc: "Building practical n8n workflows and AI-agent experiments alongside B.Com (Hons.) finance studies."
  },
  {
    group: "campus",
    role: "Campus Societies",
    org: "Connecting Dreams Foundation SVC · ASCEND (E-Cell) · TEDxSVC",
    date: "2025 – 2026",
    desc: "Contributed to campus communities at Sri Venkateswara College while studying at the University of Delhi."
  }
];
window.EXPERIENCE_DATA = EXPERIENCE_DATA;

// ---------- CURRENT FOCUS ----------
const FOCUS_DATA = {
  window: "2026 – 2027",
  items: [
    {
      label: "CGPA",
      value: "In progress",
      desc: "Focused on building a strong academic record in B.Com (Hons.) at ARSD."
    },
    {
      label: "Voice Studio",
      value: "Building",
      desc: "Developing a demo portfolio for commercial, storytelling, documentary and character-dubbing formats."
    },
    {
      label: "AI Automation",
      value: "Building",
      desc: "Learning hands-on n8n workflows and AI agents through practical projects."
    }
  ]
};
window.FOCUS_DATA = FOCUS_DATA;

// ---------- PURSUING ----------
const PURSUING_DATA = [];
window.PURSUING_DATA = PURSUING_DATA;

// ---------- CREDENTIALS ----------
const CREDENTIALS_DATA = {
  voice: [],
  tech: [],
  finance: [
    { id: "bcom-arsd", title: "B.Com (Hons.)", issuer: "Atma Ram Sanatan Dharma College, University of Delhi", type: "Academic", status: "Active", date: "2026–2029", summary: "Currently pursuing a Bachelor of Commerce (Honours) at Atma Ram Sanatan Dharma College, University of Delhi.", desc: "Currently pursuing a Bachelor of Commerce (Honours) at Atma Ram Sanatan Dharma College, University of Delhi.", skills: ["Accounting", "Finance", "Valuation"], featured: true, order: 1 },
    { id: "goldman-sachs-operations-simulation", title: "Goldman Sachs — Operations Job Simulation", issuer: "Forage · August 2026", type: "Certification", status: "Completed", date: "August 2026", summary: "Completed a simulation modeled on an Operations Analyst role — analyzed financial data to identify trade settlement and asset transfer issues for ultra-high-net-worth clients, and worked across Trading, Compliance, and IT to resolve operational trade fails while applying risk management and regulatory compliance (KYC/AML) practices.", desc: "Completed a simulation modeled on an Operations Analyst role — analyzed financial data to identify trade settlement and asset transfer issues for ultra-high-net-worth clients, and worked across Trading, Compliance, and IT to resolve operational trade fails while applying risk management and regulatory compliance (KYC/AML) practices.", certImg: "credential-goldman-sachs.webp", certAlt: "Goldman Sachs Operations Job Simulation certificate — Yash Chaudhary", skills: ["Data Analysis", "Problem Solving", "Risk Management", "Transaction Management", "Process Improvement", "Cross-Functional Teams"], verifyUrl: "https://www.theforage.com/completion-certificates/MBA4MnZTNFEoJZGnk/wNge9cjzNTXD2acrv_MBA4MnZTNFEoJZGnk_6a775096beeabacfe3675dcc_1786215893595_completion_certificate.pdf", featured: false, order: 2 }
  ],
  strategy: [
    { id: "junior-consultant-180dc", title: "Junior Consultant", issuer: "180 Degrees Consulting (ARSD)", type: "Role", status: "Active", date: "Current", summary: "Active junior consultant with 180 Degrees Consulting at ARSD.", desc: "Active junior consultant with 180 Degrees Consulting at ARSD.", skills: ["Consulting", "Research", "Problem Solving"], featured: true, order: 1 },
    { id: "entrepreneurship-cell-arsd", title: "Entrepreneurship Cell", issuer: "Atma Ram Sanatan Dharma College", type: "Leadership", status: "Active", date: "Current", summary: "Active involvement with the Entrepreneurship Cell at ARSD.", desc: "Active involvement with the Entrepreneurship Cell at ARSD.", skills: ["Entrepreneurship", "Leadership"], featured: false, order: 2 }
  ]
};
window.CREDENTIALS_DATA = CREDENTIALS_DATA;

// ---------- SKILLS ----------
const SKILLS_DATA = [
  {
    title: "Voice Over & Dubbing",
    level: "Primary",
    desc: "Deep-voice performance for Hindi, English and Hinglish narration, commercials, audiobooks, documentary and character-dubbing formats."
  },
  {
    title: "AI & Automation",
    level: "n8n workflows & AI agents",
    desc: "Building practical n8n workflows and AI-agent solutions for useful, repeatable tasks."
  },
  {
    title: "Finance & Valuation",
    level: "B.Com (Hons.)",
    desc: "Developing a foundation in accounting, financial analysis, valuation and business fundamentals."
  },
  {
    title: "Excel & Data Analysis",
    level: "Excel & analysis",
    desc: "Using spreadsheets, formulas and structured analysis to organise information and support decisions."
  }
];
window.SKILLS_DATA = SKILLS_DATA;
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
const EXPERIENCE_STATS_DATA = [
  { label: "2,758+ LinkedIn Followers", sublabel: "Building in public", order: 1 },
  { label: "5 Active/Past Roles", sublabel: "Consulting · Freelance · Campus", order: 2 }
];
window.EXPERIENCE_STATS_DATA = EXPERIENCE_STATS_DATA;
const EXPERIENCE_DATA = [
  {
    id: "junior-consultant-180dc-arsd",
    group: "strategy",
    accent: "#60A5FA",
    role: "Junior Consultant",
    org: "180 Degrees Consulting ARSD",
    date: "Sep 2026 – Present",
    duration: "Current",
    status: "Active",
    category: "Strategy & Consulting",
    desc: "Contributing to strategy and consulting work with 180 Degrees Consulting ARSD.",
    details: "Working with the campus chapter on structured research, problem-solving and practical recommendations.",
    highlight: "",
    skills: ["Strategy & Consulting"]
  },
  {
    id: "freelance-video-editor",
    group: "freelance",
    accent: "#F59E0B",
    role: "Freelance Video Editor",
    org: "Freelance | Self-Employed",
    date: "Jul 2025 – Feb 2026",
    duration: "8 mos",
    status: "Completed",
    category: "Video Editing & Content",
    desc: "Edited short-form video content for digital platforms.",
    details: "Handled editing and content preparation across freelance assignments.",
    highlight: "",
    skills: ["Video Editing", "Instagram Marketing", "Content"]
  },
  {
    id: "connecting-dreams-foundation-svc-design-content",
    group: "campus",
    accent: "#2DD4BF",
    role: "Design & Content Team Member",
    org: "Connecting Dreams Foundation SVC",
    date: "Sep 2025 – Jul 2026",
    duration: "11 mos",
    status: "Completed",
    category: "Campus Society",
    desc: "Created posters and reels for the society's annual event.",
    highlight: "",
    skills: ["Social Media Content", "Design", "Marketing"]
  },
  {
    id: "ascend-e-cell-design-content",
    group: "campus",
    accent: "#2DD4BF",
    role: "Design & Content Team Member",
    org: "ASCEND — E Cell, Sri Venkateswara College",
    date: "Sep 2025 – Jul 2026",
    duration: "11 mos",
    status: "Completed",
    category: "Campus Society",
    desc: "Designed social media creatives and edited videos for the society's Instagram and events.",
    highlight: "",
    skills: ["Video Editing", "Design", "Instagram Marketing"]
  },
  {
    id: "tedxsvc-design-content",
    group: "campus",
    accent: "#2DD4BF",
    role: "Design & Content Team Member",
    org: "TEDxSVC",
    date: "Sep 2025 – Feb 2026",
    duration: "6 mos",
    status: "Completed",
    category: "Campus Society",
    desc: "Contributed to the TEDxSVC design and content team.",
    highlight: "",
    skills: ["Instagram Marketing", "Content"]
  }
];
window.EXPERIENCE_DATA = EXPERIENCE_DATA;

// ---------- CURRENT FOCUS ----------
const FOCUS_DATA = {
  window: "2026 – 2027",
  items: [
    {
      id: "academics-finance",
      label: "Academics & Finance",
      subtitle: "B.Com (Hons.) @ ARSD College, DU (2026–2029)",
      status: "Active",
      progress: null,
      progressLabel: "Building Strong CGPA",
      timeline: "2026–2029",
      desc: "Core finance, accounting, valuation fundamentals & consulting prep.",
      nextMilestone: "Build a strong academic foundation",
      accent: "blue"
    },
    {
      id: "ai-automation-n8n",
      label: "AI Automation (n8n)",
      subtitle: "Learning Sprint",
      status: "Learning",
      progress: 35,
      progressLabel: "~35% Complete",
      timeline: "~60 Days Remaining",
      desc: "Learning n8n workflows, webhooks, API integrations & AI agents through hands-on builds.",
      nextMilestone: "Complete core automation stack & ship first live client workflow",
      accent: "violet"
    },
    {
      id: "voice-studio-prelaunch",
      label: "Voice Studio",
      subtitle: "Pre-Launch / Demo Setup",
      status: "Preparing",
      progress: null,
      progressLabel: "Preparing first 4 demos",
      timeline: "Pre-launch",
      desc: "Recording & enhancing my first 4 real voice demos—Master Reel, Commercial, Storytelling and Documentary—before opening commercial bookings.",
      nextMilestone: "Record & upload 4 demos to #/voice",
      accent: "amber"
    },
    {
      id: "consulting-building-public",
      label: "Consulting & Building in Public",
      subtitle: "180DC ARSD + LinkedIn",
      status: "Active",
      progress: null,
      progressLabel: "Active role & public learning",
      timeline: "2026–2027",
      desc: "Delivering real strategy work at 180 Degrees Consulting ARSD and sharing raw AI/tech/student insights with 2,758+ followers on LinkedIn.",
      nextMilestone: "Share the next project or learning insight on LinkedIn",
      accent: "teal"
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

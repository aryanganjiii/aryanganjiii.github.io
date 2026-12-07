export const profile = {
  name: "Arian Ganji",
  title: "AI Experience Designer & Senior AI Engineer",
  location: "Tehran, Iran",
  email: "aryanganji2003@gmail.com",
  linkedin: "https://www.linkedin.com/in/arian-ganji",
  linkedinLabel: "linkedin.com/in/arian-ganji",
  statement: "I design intelligent experiences and engineer them into reality.",
  summary:
    "AI Experience Designer & Senior AI Engineer turning applied AI, conversational UX, and React into clear, shipped products.",
};

export type ProductScreen = {
  id: string;
  label: string;
  caption: string;
  src: string;
  device: "macbook" | "iphone";
  scrollPan?: boolean;
  hasBuiltInStatusBar?: boolean;
  theme?: "light" | "dark";
};

export type ProjectShowcase = {
  layout: "orbit" | "macbook-iphone" | "dual-iphone";
  accentHex: string;
  secondaryHex: string;
  defaultDesktopId?: string;
  defaultMobileIds?: [string] | [string, string];
  screens: ProductScreen[];
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  period: string;
  organization: string;
  role: string;
  summary: string;
  capabilities: string[];
  metrics: ProjectMetric[];
  evidenceNote: string;
  cardLabel: string;
  featured: boolean;
  showcase: ProjectShowcase;
};

export const projects: Project[] = [
  {
    slug: "captainorca",
    name: "CaptainOrca",
    category: "AI-assisted discovery · Real estate",
    period: "Sep 2025 — Sep 2026",
    organization: "OrcaLinx",
    role: "AI Experience Designer & Senior AI Engineer",
    summary:
      "Modular multi-LLM property agent embedded inside client websites with adaptive UI.",
    capabilities: ["Conversational UX", "Multi-LLM systems", "Hybrid RAG + MCP", "React"],
    metrics: [
      { value: "~90%", label: "Internal intent-matching accuracy" },
      { value: "Multi-LLM", label: "Orchestration & MCP tool calling" },
      { value: "Modular", label: "Client-embedded adaptive UI" },
    ],
    evidenceNote:
      "CaptainOrca shipped as a modular agent embedded across client websites rather than one fixed UI. The animated workflow, 3D architecture map, and interactive demo are clearly labeled reconstructions.",
    cardLabel: "Flagship AI system",
    featured: true,
    showcase: {
      layout: "orbit",
      accentHex: "#667dff",
      secondaryHex: "#6fe3c4",
      screens: [],
    },
  },
  {
    slug: "smart-hse",
    name: "Smart HSE",
    category: "Enterprise safety · Industrial operations",
    period: "Aug 2023 — Sep 2025",
    organization: "Aranuma",
    role: "AI / Machine Learning Engineer; later Team Lead (Part-time, Hybrid)",
    summary:
      "AI + IoT industrial safety platform with live SOS alerts and worker vitals monitoring.",
    capabilities: ["Product delivery", "AI + IoT", "Enterprise deployment", "Decision support"],
    metrics: [
      { value: "40–50%", label: "Fewer reported unplanned incidents" },
      { value: "~50%", label: "Less weekly manual reporting" },
      { value: "AI + IoT", label: "Live safety & vitals monitoring" },
    ],
    evidenceNote:
      "Interactive 3D showcase displaying Smart HSE mobile views with demonstration data. Impact figures reflect resume-reported baselines.",
    cardLabel: "Enterprise product",
    featured: true,
    showcase: {
      layout: "dual-iphone",
      accentHex: "#3b82f6",
      secondaryHex: "#38bdf8",
      defaultMobileIds: ["dashboard", "worker-health"],
      screens: [
        {
          id: "dashboard",
          label: "HSE Command Dashboard",
          caption: "Live workforce attendance, SOS incident alerts, and employee health breakdown.",
          src: "/assets/products/smart-hse/dashboard-mobile.webp",
          device: "iphone",
          hasBuiltInStatusBar: true,
          theme: "light",
        },
        {
          id: "worker-health",
          label: "Employee Vitals & History",
          caption: "Individual worker monitoring with 30-day health summary, SpO2, heart rate, blood pressure, and body temperature.",
          src: "/assets/products/smart-hse/worker-health-mobile.webp",
          device: "iphone",
          scrollPan: true,
          hasBuiltInStatusBar: true,
          theme: "light",
        },
      ],
    },
  },
  {
    slug: "smart-pro",
    name: "Smart Pro",
    category: "Industrial intelligence · Analytics",
    period: "Aug 2023 — Sep 2025",
    organization: "Aranuma",
    role: "AI / Machine Learning Engineer; later Team Lead (Part-time, Hybrid)",
    summary:
      "Predicted-vs-actual production dashboards and equipment telemetry for plant operators.",
    capabilities: ["Forecasting", "Anomaly detection", "KPI translation", "Operator workflows"],
    metrics: [
      { value: "3–5%", label: "Efficiency lift on high-cost lines" },
      { value: "Live KPIs", label: "Predicted vs. actual dashboards" },
      { value: "Archive", label: "Equipment time-series telemetry" },
    ],
    evidenceNote:
      "Interactive 3D showcase displaying Smart Pro (Smart Factory) mobile operator dashboards with demonstration data.",
    cardLabel: "Industrial intelligence",
    featured: true,
    showcase: {
      layout: "dual-iphone",
      accentHex: "#10b981",
      secondaryHex: "#4f7cf7",
      defaultMobileIds: ["production-home", "hpgr-archive"],
      screens: [
        {
          id: "production-home",
          label: "Production Line KPIs",
          caption: "Actual vs. planned concentrate output, stockpile levels, weight recovery, water rate, and operating hours.",
          src: "/assets/products/smart-pro/production-home-mobile.webp",
          device: "iphone",
          scrollPan: true,
          theme: "light",
        },
        {
          id: "hpgr-archive",
          label: "Equipment Telemetry Archive",
          caption: "HPGR hydraulic pressure time-series chart across hourly, shift, and monthly windows with summary metrics.",
          src: "/assets/products/smart-pro/hpgr-archive-mobile.webp",
          device: "iphone",
          scrollPan: true,
          theme: "light",
        },
      ],
    },
  },
  {
    slug: "pejixfit",
    name: "PejixFit",
    category: "Fitness · AI coaching product",
    period: "Nov 2024 — Present",
    organization: "Freelance",
    role: "AI Experience Designer & Senior AI Engineer (Part-time)",
    summary:
      "Fitness web platform and mobile PWA featuring AI body-composition analysis.",
    capabilities: ["Product thinking", "Responsive React", "UI/UX", "AI assistant UX"],
    metrics: [
      { value: "Web + PWA", label: "End-to-end responsive product" },
      { value: "AI Vision", label: "Body-composition region mapping" },
      { value: "Coaching", label: "Personalized plan & chat flow" },
    ],
    evidenceNote:
      "Interactive 3D showcase displaying the PejixFit web landing page and mobile PWA screens with demonstration records.",
    cardLabel: "AI fitness product",
    featured: true,
    showcase: {
      layout: "macbook-iphone",
      accentHex: "#a855f7",
      secondaryHex: "#ec4899",
      defaultDesktopId: "landing",
      defaultMobileIds: ["body-analysis"],
      screens: [
        {
          id: "landing",
          label: "Web Landing Page",
          caption: "Responsive dark-mode web landing introducing personalized programs, video demos, and direct PWA install.",
          src: "/assets/products/pejixfit/landing-desktop.webp",
          device: "macbook",
          theme: "dark",
        },
        {
          id: "body-analysis",
          label: "AI Body Analysis",
          caption: "Smart assistant body-composition breakdown with visual region mapping, BMI estimates, and progress trends.",
          src: "/assets/products/pejixfit/body-analysis-mobile.webp",
          device: "iphone",
          scrollPan: true,
          theme: "dark",
        },
        {
          id: "app-home",
          label: "Mobile PWA Home",
          caption: "Member home screen featuring coaching packages, onboarding flow, and quick access to the AI assistant.",
          src: "/assets/products/pejixfit/app-home-mobile.webp",
          device: "iphone",
          theme: "dark",
        },
      ],
    },
  },
  {
    slug: "tavano",
    name: "Tavano",
    category: "Care-home management · Independent product",
    period: "Nov 2024 — Present",
    organization: "Freelance",
    role: "AI Experience Designer & Senior AI Engineer (Part-time)",
    summary:
      "Care-home web platform and mobile PWA for daily shifts, attendance, and digital cardexes.",
    capabilities: ["Product thinking", "Responsive interfaces", "Workflow design", "React"],
    metrics: [
      { value: "Web + PWA", label: "Unified care-home ecosystem" },
      { value: "Cardex", label: "Digital prescriptions & nursing logs" },
      { value: "Live Shifts", label: "Attendance & contract reminders" },
    ],
    evidenceNote:
      "Interactive 3D showcase displaying Tavano Web and Care-Home Operations PWA screens with demonstration data.",
    cardLabel: "Care operations",
    featured: true,
    showcase: {
      layout: "macbook-iphone",
      accentHex: "#2563eb",
      secondaryHex: "#14b8a6",
      defaultDesktopId: "landing",
      defaultMobileIds: ["care-home"],
      screens: [
        {
          id: "landing",
          label: "Tavano Web Landing",
          caption: "Marketing and demo-onboarding site highlighting unified care-home management and vital-sign monitoring.",
          src: "/assets/products/tavano/landing-desktop.webp",
          device: "macbook",
          theme: "light",
        },
        {
          id: "care-home",
          label: "Care-Home Dashboard PWA",
          caption: "Daily staff shifts, resident attendance, age and gender distribution, schedules, and contract reminders.",
          src: "/assets/products/tavano/care-home-mobile.webp",
          device: "iphone",
          scrollPan: true,
          theme: "light",
        },
        {
          id: "resident-cardex",
          label: "Medication Cardex",
          caption: "Digital resident profile with active prescriptions, dietary directives, nursing notes, and printable cardex.",
          src: "/assets/products/tavano/resident-cardex-mobile.webp",
          device: "iphone",
          scrollPan: true,
          theme: "light",
        },
      ],
    },
  },
  {
    slug: "tavano-pay",
    name: "Tavano Pay",
    category: "Financial product · Care-home fintech PWA",
    period: "Nov 2024 — Present",
    organization: "Freelance",
    role: "AI Experience Designer & Senior AI Engineer (Part-time)",
    summary:
      "Fintech PWA for care-center billing, collection rates, and online family payments.",
    capabilities: ["Fintech UX", "Design systems", "Mobile PWA", "React · TypeScript"],
    metrics: [
      { value: "Fintech PWA", label: "Dedicated billing & receivables" },
      { value: "Ledger", label: "Cycle progress & family payments" },
      { value: "Clarity", label: "Overdue, pending & settled views" },
    ],
    evidenceNote:
      "Interactive 3D showcase displaying Tavano Pay financial PWA interfaces with sample resident billing records.",
    cardLabel: "Financial product",
    featured: true,
    showcase: {
      layout: "dual-iphone",
      accentHex: "#0869e8",
      secondaryHex: "#0d9458",
      defaultMobileIds: ["pay-overview", "pay-ledger"],
      screens: [
        {
          id: "pay-overview",
          label: "Financial Overview",
          caption: "Monthly collection rate, pending receivables, resident payment status donut chart, and quick actions.",
          src: "/assets/products/tavano/pay-overview-mobile.webp",
          device: "iphone",
          theme: "light",
        },
        {
          id: "pay-ledger",
          label: "Resident Billing Ledger",
          caption: "Per-resident billing cycle progress, family online payments, medical charges, and printable statements.",
          src: "/assets/products/tavano/pay-ledger-mobile.webp",
          device: "iphone",
          theme: "light",
        },
        {
          id: "pay-residents",
          label: "Resident Accounts Directory",
          caption: "Searchable directory of care-home residents filtered by settled, pending, and overdue balances.",
          src: "/assets/products/tavano/pay-residents-mobile.webp",
          device: "iphone",
          theme: "light",
        },
      ],
    },
  },
];

export type ExperienceMark = {
  src: string;
  alt: string;
  tone?: "light" | "dark";
  padded?: boolean;
};

export type Experience = {
  company: string;
  location: string;
  role: string;
  period: string;
  detail: string;
  marks?: ExperienceMark[];
};

export const experience: Experience[] = [
  {
    company: "Aranuma",
    location: "Tehran & Kerman (Golgohar Steel)",
    role: "Team Lead (Part-time, Hybrid · On-Site)",
    period: "Oct 2026 — Present",
    detail:
      "Lead Smart HSE & Smart Pro delivery, experience design, agentic workflows, and on-site factory AI + IoT integration.",
    marks: [{ src: "/assets/aranuma-mark.webp", alt: "Aranuma", tone: "light" }],
  },
  {
    company: "OrcaLinx",
    location: "Toronto, Canada · Remote",
    role: "AI Experience Designer & Senior AI Engineer",
    period: "Sep 2025 — Sep 2026",
    detail:
      "Owned UX, React interface, and multi-LLM orchestration (RAG, MCP, guardrails) for CaptainOrca.",
    marks: [{ src: "/assets/orcalinx-mark.webp", alt: "OrcaLinx", tone: "dark" }],
  },
  {
    company: "Freelance · Self-employed",
    location: "Tehran · Remote",
    role: "AI Experience Designer & Senior AI Engineer (Part-time)",
    period: "Nov 2024 — Present",
    detail:
      "Designed and shipped PejixFit, Tavano, and Tavano Pay across React/TypeScript, Python APIs, and AI UX.",
    marks: [
      { src: "/assets/pejixfit-mark.webp", alt: "PejixFit", tone: "dark" },
      { src: "/assets/tavano-mark.webp", alt: "Tavano", tone: "light", padded: true },
    ],
  },
  {
    company: "Aranuma",
    location: "Tehran & Kerman, Iran",
    role: "AI / Machine Learning Engineer",
    period: "Aug 2023 — Sep 2025",
    detail:
      "Built predictive, anomaly, and operator analytics workflows for Smart HSE and Smart Pro.",
    marks: [{ src: "/assets/aranuma-mark.webp", alt: "Aranuma", tone: "light" }],
  },
  {
    company: "Fahim Yavar Tan",
    location: "Semnan, Iran",
    role: "Machine Learning Engineer",
    period: "Feb 2023 — Jul 2023",
    detail:
      "Built ML preprocessing, training, and validation pipelines for medical and tabular deep-learning models.",
    marks: [{ src: "/assets/fahim-yavar-tan-mark.webp", alt: "Fahim Yavar Tan", tone: "light" }],
  },
];

export const skillGroups = [
  {
    title: "Experience design",
    items: [
      "AI experience design",
      "Interaction design",
      "UI/UX",
      "Conversational UX",
      "User flows",
      "Rapid prototyping",
      "Product roadmaps",
      "Design handoff",
    ],
  },
  {
    title: "Applied AI",
    items: [
      "Multi-LLM orchestration",
      "RAG",
      "MCP",
      "A2A",
      "Prompt evaluation",
      "Guardrails",
      "Semantic search",
    ],
  },
  {
    title: "Engineering & ML",
    items: [
      "React",
      "TypeScript",
      "Python",
      "Pandas",
      "TensorFlow",
      "FastAPI",
      "SQL",
      "REST APIs",
      "Git",
    ],
  },
  {
    title: "AI & creative tools",
    items: [
      "Claude",
      "Codex",
      "ChatGPT",
      "Antigravity",
      "Google AI Studio",
      "Google Stitch",
      "Google Flow",
      "ElevenLabs",
      "UI/UX Pro Max",
      "Figma",
    ],
  },
];

export const education = [
  {
    school: "Islamic Azad University",
    program: "B.Sc. in Computer Engineering",
    period: "2022 — 2026",
  },
  {
    school: "Shahid Beheshti University",
    program: "Guest Student, Computer Engineering",
    period: "2023 — 2024",
  },
];

export const certifications = [
  "Agile & Scrum — Scrum Alliance Course, 2023",
  "JavaScript, jQuery & Ajax, 2025",
  "Deep Learning with Python, Tehran Institute of Technology, 2023",
  "Data Analysis & Machine Learning, Tehran Institute of Technology, 2023",
];

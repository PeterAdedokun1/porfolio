export type Fact = {
  value: string;
  label: string;
};

export type ClientProject = {
  name: string;
  kind: string;
  summary: string;
  stack: string[];
  url: string | null;
  image: string | null;
  facts?: Fact[];
};

export type HackathonProject = {
  name: string;
  event: string;
  chain: string;
  summary: string;
  stack: string[];
  url: string;
  source: string;
  image: string;
};

export const featuredProjects: ClientProject[] = [
  {
    name: "Eventpadi",
    kind: "Event ticketing platform",
    summary:
      "Ticketing and event management that handles real payments for real crowds. I built the buyer and organiser flows to stay fast and dependable on launch nights, when ticket sales spike.",
    stack: ["React", "TypeScript", "Chakra UI", "CI/CD"],
    url: "https://eventpadi.com/",
    image: "/eventpadi.jpeg",
    facts: [
      { value: "70K+", label: "ticket buyers" },
      { value: "$40K+", label: "revenue processed" },
      { value: "500+", label: "events" },
    ],
  },
  {
    name: "TAB Global Link",
    kind: "Product catalogue for an electrical dealer",
    summary:
      "A searchable catalogue for a Lagos dealer of lighting, switches, breakers and transformers. Customers browse specifications and ask for a quote on WhatsApp in one tap. Staff manage products and photos from an admin dashboard.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Zod"],
    url: "https://tabglobal-eta.vercel.app/",
    image: "/projects/tabglobal.png",
    facts: [
      { value: "935", label: "products listed" },
      { value: "7", label: "product ranges" },
    ],
  },
];

export const clientProjects: ClientProject[] = [
  {
    name: "Dolearnn",
    kind: "Exam prep for JAMB, WAEC, NECO and Post-UTME",
    summary:
      "Finds the exact topics costing a student marks, then targets them: 4,000+ questions across 20 subjects, a full CBT-style UTME mock, a Daily quiz and Arena battles, tutors and weekly WhatsApp reports for parents.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://www.dolearnn.com/",
    image: "/projects/dolearnn.jpg",
  },
  {
    name: "Nail Maestro",
    kind: "Luxury studio website",
    summary:
      "A brand site for a premium nail studio, with a full-screen gallery, tiered services and booking through WhatsApp and Instagram.",
    stack: ["Next.js", "TypeScript", "Framer Motion"],
    url: "https://www.nailmaestro.com/",
    image: "/nailmaestro.png",
  },
  {
    name: "Primal Journals",
    kind: "Academic publishing platform",
    summary:
      "A content system for an academic publisher. Better SEO structure and faster pages brought more readers to its journals.",
    stack: ["React", "TypeScript", "SEO"],
    url: "https://primaljournals.org/",
    image: "/primalJournal.png",
    facts: [{ value: "50%", label: "traffic growth" }],
  },
  {
    name: "Devupshot",
    kind: "Learning management system",
    summary:
      "Course creation, instructor dashboards and admin settings for running online courses from start to finish.",
    stack: ["React", "Chakra UI", "Node.js"],
    url: "https://educrat-rho.vercel.app/",
    image: "/devupshot.png",
  },
  {
    name: "Kairolexx",
    kind: "Marketing agency website",
    summary:
      "Clear service pages, case-study proof and quick consultation booking by WhatsApp or email for a strategy-and-execution agency.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://kairolexx.vercel.app/",
    image: "/kairalexx.png",
  },
  {
    name: "Edssistance",
    kind: "School management platform",
    summary:
      "One codebase serving several schools, with separate spaces for admins, teachers, students and parents.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Role-based access"],
    url: null,
    image: null,
  },
];

export const hackathonProjects: HackathonProject[] = [
  {
    name: "CircleSeal",
    event: "QIE Hackathon 3.0",
    chain: "QIE",
    summary:
      "Savings-circle receipts signed by both the collector and the member and recorded on-chain, so nobody can fake or deny a payment. Members need no crypto because a relayer pays the fees.",
    stack: ["Solidity", "EIP-712", "Meta-transactions", "Next.js"],
    url: "https://circleseal.vercel.app/",
    source: "https://github.com/opxy16/circleseal",
    image: "/projects/circleseal.png",
  },
  {
    name: "MeterPass",
    event: "Aevum Builder Challenge #1",
    chain: "QDay Aevum",
    summary:
      "AI agents pay for each API call with a signed voucher, and the merchant settles hundreds of calls in one transaction. In testing, 250 calls used about 178 times less gas than paying per call.",
    stack: ["x402", "ERC-4337", "Solidity", "Next.js"],
    url: "https://meterpass.vercel.app/",
    source: "https://github.com/opxy16/meterpass",
    image: "/projects/meterpass.jpg",
  },
  {
    name: "Oracle Scout",
    event: "Concordium Trusted Agents Hackathon",
    chain: "Concordium",
    summary:
      "An AI agent that gathers sourced evidence for forecasting markets. Every step goes into a hash-chained audit log anchored on Concordium, and other agents can buy its evidence packs over x402.",
    stack: ["AI agents", "MCP", "x402", "TypeScript"],
    url: "https://web-gilt-phi-11.vercel.app/",
    source: "https://github.com/opxy16/oracle-scout",
    image: "/projects/oracle-scout.jpg",
  },
  {
    name: "Omni Autopilot",
    event: "Reactive Omni Buildathon",
    chain: "Reactive Network",
    summary:
      "One reactive contract watches a wallet on three chains, rebalances it to a target mix and raises price-range alerts, with no bot or server. Each reaction lands in one to two seconds.",
    stack: ["Solidity", "Foundry", "Cross-chain", "Next.js"],
    url: "https://omni-autopilot.vercel.app/",
    source: "https://github.com/opxy16/omni-autopilot",
    image: "/projects/omni-autopilot.jpg",
  },
];

export const contact = {
  email: "peteradedokun167@gmail.com",
  phone: "+234 916 764 7648",
  phoneHref: "tel:+2349167647648",
  linkedin: "https://linkedin.com/in/peter-adedokun/",
  github: "https://github.com/PeterAdedokun1",
};

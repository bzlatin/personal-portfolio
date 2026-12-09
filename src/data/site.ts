export const site = {
  name: "Ben Zlatin",
  url: "https://bzlatin.dev",
  email: "btzlatin@gmail.com",
  location: "Arlington, VA",
  role: "Associate Software Engineer at Innovative Defense Technologies",
  github: "https://github.com/bzlatin",
  linkedin: "https://www.linkedin.com/in/benjamin-zlatin/",
  description:
    "Ben Zlatin is a software engineer and product builder. Associate Software Engineer at Innovative Defense Technologies, founder of Tended and Push/Pull.",
};

export type Measure = {
  what: string;
  where: string;
  before: string;
  after: string;
  /** after as a fraction of before, drawn at true scale */
  ratio: number;
  delta: string;
};

export const measures: Measure[] = [
  {
    what: "Median mobile load time (LCP)",
    where: "Tended, live client migration",
    before: "9.7 s",
    after: "1.2 s",
    ratio: 1.2 / 9.7,
    delta: "8× faster",
  },
  {
    what: "Missile-defense simulation runtime",
    where: "SciTec",
    before: "40 min",
    after: "10 min",
    ratio: 0.25,
    delta: "−75%",
  },
  {
    what: "Idle memory, graph and vector retrieval backend",
    where: "Innovative Defense Technologies",
    before: "700 MB",
    after: "70 MB",
    ratio: 0.1,
    delta: "−90%",
  },
  {
    what: "Prompt size, legacy-code refactoring pipeline",
    where: "Innovative Defense Technologies",
    before: "100%",
    after: "21.1%",
    ratio: 0.211,
    delta: "−78.9%",
  },
  {
    what: "Client onboarding time",
    where: "EmberQA",
    before: "3 weeks",
    after: "5 hours",
    ratio: 5 / 120,
    delta: "24× faster",
  },
];

export type Role = {
  period: string;
  title: string;
  org: string;
  current?: boolean;
  points: string[];
};

export const roles: Role[] = [
  {
    period: "Aug 2026 – Now",
    title: "Associate Software Engineer",
    org: "Innovative Defense Technologies",
    current: true,
    points: [
      "Built an agentic pipeline that refactors legacy C/C++ into C++20 microservices using a local vLLM, Tree-sitter AST pruning and LangGraph loops. Prompt size fell 78.9% and more than 75% of first passes compile clean.",
      "Asked to join a parallel cybersecurity team to architect an air-gapped multi-agent compliance pipeline (FastAPI, LangGraph, local models) that automates vulnerability triage and NIST SP 800-53 / OSCAL gating.",
      "Replaced Neo4j with one hybrid graph and vector retrieval backend on PostgreSQL 16, Apache AGE and pgvector. Idle memory went from 700 MB to 70 MB and a GPLv3 licensing blocker went away.",
      "Hardened rootless Podman/Alpine containers to zero high or critical CVEs so the local AI toolchain could deploy air-gapped, and wrote the core architecture specs the team works from.",
      "Built the human-review side of autonomous code generation: a React/TypeScript review dashboard, a diff-to-requirement blast-radius analyzer, and fault-tolerant MLflow and OpenTelemetry logging.",
    ],
  },
  {
    period: "Aug 2025 – May 2026",
    title: "AI Agent Software Engineer Extern",
    org: "IBM",
    points: [
      "Designed and built NLIP-compliant backend agents inside a multi-agent swarm that supports agricultural decision-making in Uganda, Tanzania and Kenya.",
      "Added multilingual transcription of field audio for farmers and agronomists with Whisper and OpenAI.",
    ],
  },
  {
    period: "May – Aug 2025",
    title: "Software Engineer Intern",
    org: "SciTec",
    points: [
      "Cut missile-defense simulation runtime 75%, from 40 minutes to 10, with multithreading and early-exit logic.",
      "Evaluated 12 system parameters across seven scenarios to find range sensitivities, and built a Python trajectory simulation and visualization tool that informed senior interceptor architecture decisions.",
    ],
  },
  {
    period: "May 2022 – Aug 2023",
    title: "Full Stack Software Engineer Intern",
    org: "EmberQA (formerly RingFlare)",
    points: [
      "Built and iterated on web and mobile apps in React, Node.js and Electron used across 900+ client facilities, and cut onboarding from 3 weeks to 5 hours.",
    ],
  },
];

export const skills: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Python", "C/C++20", "TypeScript", "JavaScript", "Java", "SQL", "Protobuf"] },
  { label: "AI and backend", items: ["Hybrid RAG", "LangGraph", "vLLM", "MCP", "Claude / Codex SDK", "Agent harnesses", "Tree-sitter", "FastAPI"] },
  { label: "Frontend and cloud", items: ["React", "React Native", "Next.js", "Node.js", "Cloudflare Workers", "PostgreSQL", "Redpanda", "Redis", "Stripe"] },
  { label: "Infra and security", items: ["Podman / Docker", "Linux (RHEL / Alpine)", "OpenTelemetry", "MLflow", "Semgrep", "NIST 800-53 / OSCAL"] },
];

export const education = {
  school: "University of Delaware",
  degree: "B.S. Computer Science",
  period: "2022 – 2026",
  cert: "Microsoft Azure AI Fundamentals (AI-900)",
};

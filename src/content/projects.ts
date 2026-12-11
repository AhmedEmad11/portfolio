// Facts only from cv.md, output/freelance/mostaql-portfolio.md and the
// project READMEs. Metrics listed here are the only ones allowed on the site.

export type Metric = { value: string; label: string };
export type Shot = { src: string; alt: string; w: number; h: number };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  /** Only where the year is known from the CV, a repo or memory. */
  year?: string;
  kind: string;
  featured: boolean;
  stack: string[];
  live?: { label: string; href: string; note?: string };
  source?: string;
  /** One proof line on the card. */
  proof?: Metric;
  summary: string;
  /** Case-study content, featured projects only. */
  problem?: string;
  built?: string[];
  decisions?: { title: string; body: string }[];
  results?: Metric[];
  diagram?: "docagent" | "lendloop" | "analyst";
  shots?: Shot[];
};

export const projects: Project[] = [
  {
    slug: "docagent",
    name: "DocAgent",
    tagline: "Document Q&A API with RAG and an LLM agent",
    year: "2026",
    kind: "Personal project",
    featured: true,
    stack: [
      "C#",
      ".NET 10",
      "ASP.NET Core",
      "Microsoft Agent Framework",
      "PostgreSQL",
      "pgvector",
      ".NET Aspire",
      "OpenTelemetry",
      "Docker",
    ],
    live: {
      label: "Live demo",
      href: "https://doc-agent-gilt.vercel.app",
      note: "The API runs on a free tier and sleeps when idle, so the first request can take about a minute.",
    },
    source: "https://github.com/AhmedEmad11/DocAgent",
    proof: { value: "89% → 100%", label: "top-1 retrieval on a near-duplicate test corpus, after adding exact-term search" },
    summary:
      "Users upload documents and ask questions in English or Arabic. An LLM agent answers through retrieval-augmented generation with citations, and says “not found” when the documents don't cover the question.",
    problem:
      "Document Q&A tools often answer confidently when the documents don't contain the answer, and plain vector search misses exact terms such as codes, names and Arabic phrases. DocAgent had to cite its sources, refuse to guess, and work in two languages.",
    built: [
      "An ASP.NET Core API where users upload PDF, Word, text and Markdown files, which are chunked and embedded in-process with a multilingual model.",
      "Hybrid retrieval: pgvector similarity search combined with exact-term full-text matching in PostgreSQL.",
      "An agent (Microsoft Agent Framework) that searches the user's documents with tools, followed by a separate verification pass that removes unsupported claims. If the verifier gives no usable reply, the answer is withheld.",
      "Streaming answers over Server-Sent Events, plus document summary and compare endpoints.",
      "Bring-your-own-key for OpenRouter, Anthropic, OpenAI or Gemini. Keys are validated, stored encrypted and never returned; a free model serves a limited demo.",
    ],
    decisions: [
      {
        title: "Hybrid search, not vector only",
        body: "On a test corpus with near-duplicate distractors, vector search alone reached 89% top-1 accuracy. Adding exact-term full-text matching raised it to 100%, and Arabic exact-term questions from 33% to 100%.",
      },
      {
        title: "Fail closed",
        body: "A verification step checks the agent's answer against the retrieved text. If the verifier gives no usable reply, the API returns “not found” instead of an unchecked answer.",
      },
      {
        title: "Security reviewed",
        body: "Reviewed against the OWASP API Security Top 10. Provider endpoints are fixed constants, so users can't redirect calls, and provider error text is never passed through.",
      },
    ],
    results: [
      { value: "32/32", label: "answerable questions correct with citations, on a 40-question English/Arabic eval set (local gemma4:12b)" },
      { value: "8/8", label: "unanswerable questions answered “not found” on the same eval set" },
      { value: "33% → 100%", label: "Arabic exact-term retrieval on the same test corpus" },
      { value: "623", label: "automated tests, incl. integration on real PostgreSQL (Testcontainers)" },
    ],
    diagram: "docagent",
    shots: [
      {
        src: "/projects/docagent-overview.jpg",
        alt: "DocAgent overview: ingest, embed, retrieve and answer pipeline with evaluation results",
        w: 1280,
        h: 640,
      },
    ],
  },
  {
    slug: "lendloop",
    name: "LendLoop",
    tagline: "Neighborhood tool-lending board with signed n8n automations",
    year: "2026",
    kind: "Personal project",
    featured: true,
    stack: [
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Clerk",
      "Convex",
      "n8n",
      "Vitest",
      "Docker",
    ],
    live: {
      label: "Live app",
      href: "https://lendloop-puce-nu.vercel.app",
      note: "Notifications run only while the n8n instance is started for review. The app still works without it; notifications then show as failed after their retries.",
    },
    source: "https://github.com/AhmedEmad11/lendloop",
    proof: { value: "88", label: "tests on roles, state transitions and signatures" },
    summary:
      "Neighbors list tools, request them for a date range, and manage approvals and returns. n8n workflows send request notifications and daily overdue reminders.",
    problem:
      "A lending app needs reliable notifications and reminders, but wiring an app to a workflow tool usually means unsigned webhooks, duplicate messages and silent failures. LendLoop treats the integration as part of the product.",
    built: [
      "A public read-only tool list, plus signed-in views for tools, my listings, my requests, incoming requests and an admin area.",
      "User and admin roles enforced in Convex server functions, not just hidden in the UI.",
      "n8n workflows for request notifications, a daily overdue reminder that writes its result back, and an error workflow so failures are visible.",
      "Each loan card shows its latest automation event, for example “Reminder sent 2 days ago” or a failed notice in red.",
      "One-command local setup: self-hosted Convex and n8n in docker-compose, bootstrapped by an idempotent script.",
    ],
    decisions: [
      {
        title: "Signed in both directions",
        body: "Every call between the app and n8n carries an HMAC-SHA256 signature that the other side verifies.",
      },
      {
        title: "Idempotent and retried",
        body: "Write-backs from n8n are idempotent, and the Convex scheduler retries failed notifications before marking them failed.",
      },
      {
        title: "Secrets never in git",
        body: "Secrets live only in environment variables and n8n credentials, and a gitleaks pre-commit hook scans every commit.",
      },
    ],
    results: [
      { value: "88", label: "Vitest tests (role checks, state transitions, signature verification)" },
      { value: "3", label: "n8n workflows: notifications, overdue reminders, error handling" },
    ],
    diagram: "lendloop",
    shots: [
      { src: "/projects/lendloop-tools.jpg", alt: "LendLoop tools board with category filter and availability", w: 1280, h: 1026 },
      { src: "/projects/lendloop-borrow-dialog.jpg", alt: "LendLoop dialog for requesting a tool for a date range", w: 1280, h: 900 },
      { src: "/projects/lendloop-incoming.jpg", alt: "LendLoop incoming requests with approve and decline actions", w: 1280, h: 900 },
      { src: "/projects/lendloop-public.jpg", alt: "LendLoop public page with the read-only tool list", w: 1440, h: 900 },
    ],
  },
  {
    slug: "data-analyst-agent",
    name: "Agentic Data-Analyst",
    tagline: "Ask business questions of your database in plain language",
    kind: "Personal project",
    featured: true,
    stack: ["Python", "FastAPI", "LLM agents", "SQL", "MCP"],
    proof: { value: "Read-only", label: "generated SQL is checked as non-destructive before it runs" },
    summary:
      "Users connect a company database read-only and ask questions in natural language. The agent reasons over the schema, generates SQL, checks that it is non-destructive and explains the answer with evidence.",
    problem:
      "Business users have questions their database can answer but can't write SQL. Letting an LLM run queries is only acceptable if it can never change data and can show where its answer came from.",
    built: [
      "A FastAPI platform where a company database is connected with read-only access.",
      "An agent that reasons over the schema, generates SQL and validates that it is non-destructive before running it.",
      "Answers that explain the result together with the evidence behind it.",
      "An MCP server add-on so a customer's own AI agents can use the same capability, with context packs for systems such as Odoo.",
    ],
    decisions: [
      {
        title: "Safety in layers",
        body: "The connection itself is read-only, and every generated query is also validated as non-destructive before execution.",
      },
      {
        title: "Usable from other agents",
        body: "Exposing the capability over the Model Context Protocol lets customers plug it into the AI tools they already use.",
      },
    ],
    diagram: "analyst",
  },
  {
    slug: "agency-erp",
    name: "Agency ERP",
    tagline: "Multi-tenant SaaS ERP for marketing agencies",
    kind: "Personal project",
    featured: false,
    stack: ["Python", "Django REST Framework", "PostgreSQL", "Next.js"],
    summary:
      "Client lifecycle, tasks, documents, approvals, reports, workflows and a sales CRM. A DRF API on PostgreSQL with row-level security for tenant isolation, and a Next.js App Router frontend.",
  },
  {
    slug: "odoo-mcp",
    name: "Self-Hosted Odoo MCP Server",
    tagline: "Read-only Odoo access for AI agents",
    kind: "Personal project",
    featured: false,
    stack: ["Python", "MCP", "Docker"],
    summary:
      "An MCP server that exposes full read-only access to core Odoo modules, packaged as a Docker image for self-hosted deployments.",
  },
  {
    slug: "smart-attendance",
    name: "Smart Attendance System",
    tagline: "Facial-recognition attendance platform",
    year: "2022",
    kind: "Graduation project",
    featured: false,
    stack: ["Python", "Django REST Framework", "Angular", "TensorFlow.js", "Firebase", "Vercel"],
    live: { label: "Live site", href: "https://smart-attendance-13c82.firebaseapp.com" },
    source: "https://github.com/AhmedEmad11/sas-backend-app",
    summary:
      "A DRF backend with token login and an Angular frontend. Professors see attendance for the subjects they teach; students see their own. CI/CD pipelines deploy both services.",
    shots: [
      { src: "/projects/sas-login.jpg", alt: "Smart Attendance System sign-in page", w: 1280, h: 800 },
    ],
  },
  {
    slug: "home-assistant",
    name: "Customized Home Assistant Build",
    tagline: "Home Assistant core with a custom frontend",
    kind: "Project",
    featured: false,
    stack: ["Python", "TypeScript"],
    summary:
      "Forked Home Assistant core and replaced the frontend packages it imports with my own customized frontend.",
  },
];

export const featured = projects.filter((p) => p.featured);
export const more = projects.filter((p) => !p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

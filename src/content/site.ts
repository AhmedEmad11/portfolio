// Every fact on this site comes from career-ops/cv.md, the freelance kit or
// the project READMEs. Do not add numbers or claims that are not there.

export const site = {
  url: "https://ahmed-emad-khaki.vercel.app",
  name: "Ahmed Emad Mahfouz",
  role: "Software engineer",
  headline: "Software engineer building backends and LLM applications.",
  description:
    "Software engineer in Cairo with 4+ years of backend work in Python and Node.js/TypeScript, building LLM applications: agents, RAG, NL-to-SQL and MCP servers.",
  summary:
    "4+ years of backend and full-stack work in Python (Django, FastAPI), Node.js/TypeScript and Next.js. Most recently R&D Software Engineer at Creative Automation, building the backend behind connected smart home products. My personal projects focus on LLM applications: a .NET RAG API on pgvector and a natural-language-to-SQL agent.",
  availability:
    "Open to full-time roles, remote work and freelance projects, based in Cairo (UTC+2)",
  email: "ahmeddemadd11@gmail.com",
  phone: "+20 100 065 0208",
  phoneHref: "tel:+201000650208",
  linkedin: "https://www.linkedin.com/in/ahmed-emad-5a82a4173",
  github: "https://github.com/AhmedEmad11",
  cv: "/Ahmed-Emad-Mahfouz-CV.pdf",
};

export type Experience = {
  company: string;
  role: string;
  place: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    company: "Creative Automation",
    role: "R&D Software Engineer",
    place: "Sharjah, UAE",
    period: "Dec 2024 – Jun 2026",
    points: [
      "Designed the software architecture behind connected smart home products and built the backend services and APIs that handle real-time data from sensors and actuators over MQTT and HTTP.",
      "Built the company's new website in Next.js and Supabase, with an inquiry tool that routes leads to the sales team, and maintained the previous cPanel-hosted site until it was replaced.",
      "Built a client configurator where customers design their smart home setup before installation, so the delivered system matches what they chose.",
      "Programmed KNX and Tuya devices and wrote Python scripts that automate device import and configuration into Home Assistant and Inspinia's SkyPlatform, calling third-party .NET APIs from Python.",
      "Implemented JWT/OAuth authentication to secure user data and enforce access control across services.",
      "Worked with hardware and product teams to diagnose integration issues and improve end-to-end reliability.",
    ],
  },
  {
    company: "Freelance",
    role: "Full-Stack Developer",
    place: "Remote",
    period: "Aug 2022 – Dec 2024",
    points: [
      "Built and deployed full-stack applications with Python/Django backends and Next.js/React frontends, owning APIs and production releases end to end.",
      "Built a custom inventory management system with Node.js and React that cut a client's manual tracking time by 40%.",
      "Managed the full delivery lifecycle for multiple clients, from requirements gathering through deployment on Vercel, Firebase and Heroku.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "C# (.NET 10)"],
  },
  {
    group: "Backend",
    items: [
      "Django",
      "Django REST Framework",
      "FastAPI",
      "Node.js",
      "Express",
      "ASP.NET Core",
      "REST API design",
    ],
  },
  {
    group: "AI & LLM",
    items: [
      "Agent architecture",
      "RAG",
      "NL-to-SQL generation & validation",
      "MCP servers",
      "Microsoft Agent Framework",
    ],
  },
  {
    group: "Data & messaging",
    items: [
      "PostgreSQL",
      "pgvector",
      "Row-level security",
      "Supabase",
      "Convex",
      "Redis",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    group: "IoT & automation",
    items: ["MQTT", "KNX", "Tuya", "Home Assistant", "n8n"],
  },
  {
    group: "Delivery",
    items: [
      "Docker",
      "CI/CD",
      "Vercel",
      "Firebase",
      "AWS",
      "Linux",
      "JWT/OAuth",
      "Unit & integration testing",
    ],
  },
  {
    group: "Frontend",
    items: ["Next.js", "React", "Angular", "Tailwind CSS"],
  },
];

export const services = [
  {
    title: "Python backends",
    body: "Django, DRF and FastAPI APIs with authentication, PostgreSQL schemas and tests, deployed with Docker.",
  },
  {
    title: "Full-stack web apps",
    body: "Next.js frontends on top of your API or a managed backend, from requirements to a live deployment.",
  },
  {
    title: "AI & automation",
    body: "Document Q&A with citations, agents that query your data safely, MCP servers and n8n workflows.",
  },
];

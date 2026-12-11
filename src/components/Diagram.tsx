import type { Project } from "@/content/projects";

type Step = { k: string; title: string; detail: string; tone?: "accent" };
type Flow = { caption: string; steps: Step[]; links?: string[]; side?: Step };

const flows: Record<NonNullable<Project["diagram"]>, Flow> = {
  docagent: {
    caption: "Request path from upload to a cited answer",
    steps: [
      { k: "Ingest", title: "Upload", detail: "PDF, Word, text, Markdown in English or Arabic" },
      { k: "Embed", title: "Chunk + embed", detail: "Multilingual model, in-process" },
      { k: "Retrieve", title: "Hybrid search", detail: "pgvector + exact-term full-text in PostgreSQL" },
      { k: "Reason", title: "Agent", detail: "Searches documents with tools", tone: "accent" },
      { k: "Check", title: "Verify", detail: "Removes unsupported claims, fails closed" },
      { k: "Answer", title: "Cited answer", detail: "Or “not found”, streamed over SSE" },
    ],
  },
  lendloop: {
    caption: "How the app, backend and automations talk to each other",
    steps: [
      { k: "Client", title: "Next.js + Clerk", detail: "Public list, signed-in views, sign-in" },
      { k: "Backend", title: "Convex", detail: "Data, role checks, scheduler retries", tone: "accent" },
      { k: "Automation", title: "n8n", detail: "Notifications, overdue reminders, error workflow" },
    ],
    links: ["Clerk token", "HMAC-SHA256, both directions"],
  },
  analyst: {
    caption: "From a plain-language question to an answer with evidence",
    steps: [
      { k: "Ask", title: "Question", detail: "Plain-language business question" },
      { k: "Reason", title: "Schema", detail: "Agent reasons over the database schema", tone: "accent" },
      { k: "Generate", title: "SQL", detail: "Agent writes the query" },
      { k: "Guard", title: "Validate", detail: "Checks the SQL is non-destructive before it runs" },
      { k: "Run", title: "Read-only DB", detail: "Company database, read-only connection" },
      { k: "Answer", title: "Explain", detail: "Answer plus the evidence behind it" },
    ],
    side: {
      k: "Add-on",
      title: "MCP server",
      detail: "The same capability for a customer's own AI agents, with context packs for systems such as Odoo",
    },
  },
};

export function Diagram({ kind }: { kind: NonNullable<Project["diagram"]> }) {
  const flow = flows[kind];
  const grid = flow.steps.length > 4;
  return (
    <figure className="rounded-2xl border border-line bg-card p-5 sm:p-8">
      <ol
        className={`flex flex-col gap-2 ${grid ? "lg:grid lg:grid-cols-3 lg:gap-4" : "lg:flex-row lg:items-stretch lg:gap-0"}`}
      >
        {flow.steps.map((s, i) => (
          <li key={s.title} className={`flex flex-col ${grid ? "" : "lg:flex-1 lg:flex-row lg:items-center"}`}>
            <div
              className={`h-full flex-1 rounded-xl border p-4 ${s.tone === "accent" ? "border-accent/40 bg-accent-soft" : "border-line bg-paper"}`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{s.k}</p>
              <p className="mt-1 font-medium">{s.title}</p>
              <p className="mt-1 text-sm leading-snug text-muted">{s.detail}</p>
            </div>
            {i < flow.steps.length - 1 && (
              <div
                aria-hidden="true"
                className={`flex items-center justify-center gap-2 py-1 text-muted ${grid ? "lg:hidden" : "lg:w-auto lg:flex-col lg:px-2 lg:py-0"}`}
              >
                <span className="rotate-90 lg:rotate-0">→</span>
                {flow.links?.[i] && (
                  <span className="font-mono text-xs leading-tight lg:max-w-24 lg:text-center">
                    {flow.links[i]}
                  </span>
                )}
              </div>
            )}
          </li>
        ))}
      </ol>
      {flow.links && (
        <p className="sr-only">Connections: {flow.links.join("; ")}.</p>
      )}
      {flow.side && (
        <div className="mt-4 rounded-xl border border-dashed border-line p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{flow.side.k}</p>
          <p className="mt-1 font-medium">{flow.side.title}</p>
          <p className="mt-1 text-sm text-muted">{flow.side.detail}</p>
        </div>
      )}
      <figcaption className="mt-5 font-mono text-xs text-muted">{flow.caption}</figcaption>
    </figure>
  );
}

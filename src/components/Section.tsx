import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="mb-12 grid gap-2 md:grid-cols-[12rem_1fr] md:gap-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
          <h2 id={`${id}-title`} className="font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export function Chips({ items, small, label = "Stack" }: { items: string[]; small?: boolean; label?: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((s) => (
        <li
          key={s}
          className={`rounded-full border border-line bg-card font-mono text-muted ${small ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-xs"}`}
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform group-hover:translate-x-0.5">
      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function External() {
  return (
    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M4 2h6v6M10 2 3 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

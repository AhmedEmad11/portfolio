import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featured, getProject } from "@/content/projects";
import { site } from "@/content/site";
import { Chips, Arrow, External } from "@/components/Section";
import { Diagram } from "@/components/Diagram";

export const dynamicParams = false;

export function generateStaticParams() {
  return featured.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}/` },
    openGraph: {
      type: "article",
      siteName: site.name,
      title: p.name,
      description: p.summary,
      url: `/projects/${p.slug}/`,
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
  };
}

const h2 = "font-display text-3xl tracking-tight sm:text-4xl";
const row = "grid gap-4 border-t border-line py-12 md:grid-cols-[12rem_1fr] md:gap-10";

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.featured) notFound();

  const i = featured.findIndex((f) => f.slug === p.slug);
  const next = featured[(i + 1) % featured.length];

  return (
    <article className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
      <Link
        href="/#work"
        className="group inline-flex items-center gap-2 text-sm text-muted underline underline-offset-4 hover:text-ink"
      >
        <span aria-hidden="true">←</span> Back to all work
      </Link>

      <header className="mt-10 max-w-4xl pb-12">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
          {p.kind}
          {p.year ? ` · ${p.year}` : ""}
        </p>
        <h1 className="mt-4 font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl">{p.name}</h1>
        <p className="mt-4 text-xl text-muted">{p.tagline}</p>
        <div className="mt-6">
          <Chips items={p.stack} />
        </div>
        {(p.live || p.source) && (
          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              {p.live && (
                <a
                  href={p.live.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
                >
                  {p.live.label} <External />
                </a>
              )}
              {p.source && (
                <a
                  href={p.source}
                  className="group inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
                >
                  View source <External />
                </a>
              )}
            </div>
            {p.live?.note && <p className="mt-3 max-w-xl text-sm text-muted">{p.live.note}</p>}
          </div>
        )}
      </header>

      {p.problem && (
        <section aria-labelledby="problem" className={row}>
          <h2 id="problem" className={h2}>Problem</h2>
          <p className="max-w-3xl text-lg leading-relaxed">{p.problem}</p>
        </section>
      )}

      {p.built && (
        <section aria-labelledby="built" className={row}>
          <h2 id="built" className={h2}>What I built</h2>
          <ul className="max-w-3xl space-y-4 leading-relaxed">
            {p.built.map((b) => (
              <li key={b} className="flex gap-3">
                <span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-accent" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.diagram && (
        <section aria-labelledby="architecture" className={row}>
          <h2 id="architecture" className={h2}>Architecture</h2>
          <Diagram kind={p.diagram} />
        </section>
      )}

      {p.decisions && (
        <section aria-labelledby="decisions" className={row}>
          <h2 id="decisions" className={h2}>Key decisions</h2>
          <ul className={`grid gap-4 ${p.decisions.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
            {p.decisions.map((d) => (
              <li key={d.title} className="rounded-2xl border border-line bg-card p-6">
                <h3 className="font-display text-2xl leading-tight">{d.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{d.body}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.results && (
        <section aria-labelledby="results" className={row}>
          <h2 id="results" className={h2}>Results</h2>
          <dl className="grid gap-4 sm:grid-cols-2">
            {p.results.map((r) => (
              <div key={r.label} className="rounded-2xl border border-line bg-card p-6">
                <dt className="font-display text-5xl leading-none text-accent">{r.value}</dt>
                <dd className="mt-3 text-sm text-muted">{r.label}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {p.shots && (
        <section aria-labelledby="screenshots" className={row}>
          <h2 id="screenshots" className={h2}>Screenshots</h2>
          <ul className="grid gap-6 lg:grid-cols-2">
            {p.shots.map((s, idx) => (
              <li key={s.src} className={p.shots!.length === 1 || (p.shots!.length === 3 && idx === 0) ? "lg:col-span-2" : ""}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={s.w}
                  height={s.h}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-auto w-full rounded-xl border border-line"
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label="Next project" className="border-t border-line pt-12">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Next project</p>
        <Link
          href={`/projects/${next.slug}/`}
          className="group mt-3 inline-flex items-center gap-3 font-display text-4xl tracking-tight hover:text-accent sm:text-5xl"
        >
          {next.name} <Arrow />
        </Link>
        <p className="mt-2 text-muted">{next.tagline}</p>
      </nav>
    </article>
  );
}

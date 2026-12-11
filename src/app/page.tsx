import Image from "next/image";
import Link from "next/link";
import { site, experience, skills, services } from "@/content/site";
import { featured, more, type Project } from "@/content/projects";
import { Section, Chips, Arrow, External } from "@/components/Section";

const btnPrimary =
  "group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent";
const btnGhost =
  "group inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 text-sm font-medium transition-colors hover:bg-ink hover:text-paper";
const textLink =
  "group inline-flex items-center gap-1.5 text-sm font-medium underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent";

function FeaturedCard({ p, index }: { p: Project; index: number }) {
  const shot = p.shots?.[0];
  return (
    <article className="overflow-hidden rounded-3xl border border-line bg-card">
      <div className="grid lg:grid-cols-[5fr_6fr]">
        <div className="flex flex-col p-6 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            {String(index + 1).padStart(2, "0")} · {p.kind}
            {p.year ? ` · ${p.year}` : ""}
          </p>
          <p className="mt-8 font-display text-6xl leading-none tracking-tight text-accent sm:text-7xl">
            {p.proof?.value}
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted">{p.proof?.label}</p>
          <h3 className="mt-10 font-display text-3xl leading-tight sm:text-4xl">{p.name}</h3>
          <p className="mt-1 text-lg text-muted">{p.tagline}</p>
          <p className="mt-4 leading-relaxed">{p.summary}</p>
          <div className="mt-6">
            <Chips items={p.stack} small />
          </div>
          <div className="mt-8">
            <Link href={`/projects/${p.slug}/`} className={textLink}>
              Read the case study <span className="sr-only">for {p.name}</span>
              <Arrow />
            </Link>
          </div>
        </div>
        <div className="border-t border-line bg-paper lg:border-l lg:border-t-0">
          {shot ? (
            <div className="flex h-full items-center p-4 sm:p-8">
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.w}
                height={shot.h}
                sizes="(min-width: 1024px) 640px, 100vw"
                className="h-auto w-full rounded-xl border border-line"
              />
            </div>
          ) : (
            <div className="flex h-full min-h-64 flex-col justify-center gap-3 p-6 font-mono text-sm sm:p-10">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">Read-only pipeline</p>
              <ol className="space-y-2">
                {["Question", "Schema", "SQL", "Validate (non-destructive)", "Read-only DB", "Answer + evidence"].map(
                  (s, i) => (
                    <li key={s} className="flex items-center gap-3">
                      <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1 rounded-lg border border-line bg-card px-3 py-2">{s}</span>
                    </li>
                  ),
                )}
              </ol>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-title" className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <p className="flex items-start gap-3 font-mono text-xs text-muted sm:text-sm">
          <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-live" />
          {site.availability}
        </p>
        <h1 id="hero-title" className="mt-10 font-mono text-sm uppercase tracking-[0.18em] text-accent">
          {site.name}
        </h1>
        <p className="mt-6 max-w-4xl font-display text-4xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          {site.headline}
        </p>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-end">
          <p className="max-w-2xl text-lg leading-relaxed text-muted lg:col-start-1">{site.summary}</p>
          <div className="order-first flex flex-col gap-3 sm:flex-row lg:order-none lg:flex-col lg:items-stretch">
            <a href="#work" className={btnPrimary}>
              View work <Arrow />
            </a>
            <a href={site.cv} className={btnGhost}>
              Download CV
            </a>
            <a href={`mailto:${site.email}`} className={btnGhost}>
              Email me
            </a>
          </div>
        </div>
      </section>

      <Section id="work" eyebrow="Selected work" title="Selected projects">
        <div className="space-y-8">
          {featured.map((p, i) => (
            <FeaturedCard key={p.slug} p={p} index={i} />
          ))}
        </div>
        <h3 className="mb-6 mt-20 font-display text-3xl">More work</h3>
        <ul className="grid gap-6 md:grid-cols-2">
          {more.map((p) => (
            <li key={p.slug} className="flex flex-col rounded-2xl border border-line bg-card p-6">
              {p.shots?.[0] && (
                <Image
                  src={p.shots[0].src}
                  alt={p.shots[0].alt}
                  width={p.shots[0].w}
                  height={p.shots[0].h}
                  sizes="(min-width: 768px) 280px, 100vw"
                  className="mb-5 h-auto w-full max-w-[280px] rounded-lg border border-line"
                />
              )}
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {p.kind}
                {p.year ? ` · ${p.year}` : ""}
              </p>
              <h4 className="mt-3 font-display text-2xl leading-tight">{p.name}</h4>
              <p className="mt-1 text-muted">{p.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed">{p.summary}</p>
              <div className="mt-4">
                <Chips items={p.stack} small />
              </div>
              {(p.live || p.source) && (
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {p.live && (
                    <a href={p.live.href} className={textLink}>
                      {p.live.label} <External />
                    </a>
                  )}
                  {p.source && (
                    <a href={p.source} className={textLink}>
                      Source <External />
                    </a>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" eyebrow="Experience" title="Where I've worked">
        <ol className="divide-y divide-line">
          {experience.map((e) => (
            <li key={e.company} className="grid gap-4 py-8 first:pt-0 last:pb-0 md:grid-cols-[14rem_1fr] md:gap-10">
              <div>
                <p className="font-mono text-xs text-muted">{e.period}</p>
                <p className="mt-1 font-mono text-xs text-muted">{e.place}</p>
              </div>
              <div>
                <h3 className="font-display text-2xl">
                  {e.role}, {e.company}
                </h3>
                <ul className="mt-4 space-y-3 leading-relaxed">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" eyebrow="Skills" title="What I work with">
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {skills.map((g) => (
            <div key={g.group}>
              <dt className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-accent">{g.group}</dt>
              <dd>
                <Chips items={g.items} label={g.group} />
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="services" eyebrow="Freelance" title="Work with me on your project">
        <ul className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <li key={s.title} className="rounded-2xl border border-line bg-card p-6">
              <h3 className="font-display text-2xl">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let's talk">
        <p className="flex max-w-2xl items-start gap-3 font-mono text-sm text-muted">
          <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-live" />
          {site.availability}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={`mailto:${site.email}`} className={btnPrimary}>
            {site.email}
          </a>
          <a href={site.phoneHref} className={btnGhost}>
            {site.phone}
          </a>
          <a href={site.cv} className={btnGhost}>
            Download CV
          </a>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <li>
            <a href={site.linkedin} className={textLink}>
              LinkedIn <External />
            </a>
          </li>
          <li>
            <a href={site.github} className={textLink}>
              GitHub <External />
            </a>
          </li>
        </ul>
      </Section>
    </>
  );
}

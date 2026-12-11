import Link from "next/link";
import { site } from "@/content/site";

const nav = [
  { href: "/#work", label: "Work", always: true },
  { href: "/#experience", label: "Experience", always: false },
  { href: "/#skills", label: "Skills", always: false },
  { href: "/#contact", label: "Contact", always: true },
];

const brand = site.name.split(" ").slice(0, 2).join(" ");

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="font-display text-2xl leading-none tracking-tight">
          {brand}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          <ul className="flex items-center gap-0 sm:gap-1">
            {nav.map((n) => (
              <li key={n.href} className={n.always ? "" : "hidden md:block"}>
                <Link
                  href={n.href}
                  className="rounded-md px-2 py-2 text-sm text-muted sm:px-3 transition-colors hover:text-ink"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={site.cv}
            className="rounded-full border border-ink px-4 py-2 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            CV <span className="sr-only">(PDF)</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

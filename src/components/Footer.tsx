import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© 2026 {site.name}. Cairo, Egypt.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><a className="hover:text-ink" href={`mailto:${site.email}`}>Email</a></li>
          <li><a className="hover:text-ink" href={site.phoneHref}>{site.phone}</a></li>
          <li><a className="hover:text-ink" href={site.linkedin}>LinkedIn</a></li>
          <li><a className="hover:text-ink" href={site.github}>GitHub</a></li>
          <li><a className="hover:text-ink" href={site.cv}>CV (PDF)</a></li>
        </ul>
      </div>
    </footer>
  );
}

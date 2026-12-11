import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-32 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">404</p>
      <h1 className="mt-4 font-display text-5xl tracking-tight sm:text-6xl">Page not found</h1>
      <p className="mt-4 text-muted">That page does not exist.</p>
      <Link href="/" className="mt-8 inline-block underline underline-offset-4 hover:text-accent">
        Back to the home page
      </Link>
    </div>
  );
}

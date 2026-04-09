import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center gap-6 px-6 py-16 text-center">
      <p className="eyebrow">Wrong lane</p>
      <h1 className="text-4xl font-semibold text-white md:text-5xl">That page is not in the queue.</h1>
      <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted md:text-lg">
        If the route does not exist, the public surface should still feel intentional. Head back to the main argument and pick up the thread from there.
      </p>
      <Link
        className="focus-ring mx-auto inline-flex rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-slate-950"
        href="/"
      >
        Return to the site
      </Link>
    </main>
  );
}
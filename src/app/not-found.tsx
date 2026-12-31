import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found | Yusfaith Global Enterprises" };

export default function NotFound() {
  return (
    <main className="container-main flex min-h-[60vh] flex-col items-start justify-center py-20">
      <h1 className="font-heading text-5xl font-semibold text-[var(--foreground)] sm:text-6xl">We can&apos;t find that page</h1>
      <p className="mt-4 max-w-md text-lg leading-8 text-[var(--muted)]">It may have moved. Start again from the homepage, or go straight to our cement prices.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="inline-flex min-h-12 items-center rounded-full bg-[#ef850f] px-7 font-bold text-[#0f1a3d] hover:bg-[#ff9a26]">
          Go to homepage
        </Link>
        <Link href="/cement" className="inline-flex min-h-12 items-center rounded-full border border-[var(--border)] px-7 font-semibold text-[var(--foreground)] hover:border-[var(--gold)]">
          Request a cement price
        </Link>
      </div>
    </main>
  );
}

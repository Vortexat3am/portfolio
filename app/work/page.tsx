import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "Projects — Romeo Culp";
const DESCRIPTION = "The projects page has moved. Browse all projects by Romeo Culp.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/projects/",
  },
  robots: { index: false, follow: true },
};

export default function LegacyWorkPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink px-5 text-center text-paper">
      <div>
        <h1 className="font-display text-5xl uppercase sm:text-7xl">Projects moved</h1>
        <p className="mt-4 font-serif text-paper/60">The project archive now has a new home.</p>
        <Link
          href="/projects/"
          className="mt-8 inline-flex rounded bg-paper px-6 py-3 font-sans text-xs font-bold uppercase tracking-[0.18em] text-ink transition-transform hover:scale-105"
        >
          Browse projects
        </Link>
      </div>
    </main>
  );
}

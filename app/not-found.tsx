import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 pt-32 pb-24">
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden="true" />
      <div className="absolute h-80 w-80 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
      <div className="relative text-center">
        <p className="font-mono text-sm text-primary">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
          Page <span className="text-gradient">not found</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">The page you opened does not exist. It may have moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-xl bg-gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground glow-blue">
            Go to home page
          </Link>
          <Link href="/#projects" className="rounded-xl glass px-6 py-3 text-sm font-medium hover:bg-surface-elevated">
            See projects
          </Link>
        </div>
      </div>
    </main>
  );
}

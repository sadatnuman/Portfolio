import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/reveal";
import { Chip, ProjectCard, ext } from "@/components/ui";
import { ArrowUpRightIcon, GithubIcon } from "@/components/icons";
import { allProjects, getProject, profile, siteUrl } from "@/lib/data";
import { buildProjectJsonLd } from "@/lib/jsonld";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.title.split(":")[0]}: ${p.kind === "work" ? "Byte Innovations project" : "case study"}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    keywords: [p.title, ...p.tech, profile.name, "Sadat Numan", p.kind === "work" ? "Byte Innovations" : "AIUB project"],
    openGraph: {
      type: "article",
      url: `/projects/${p.slug}`,
      siteName: profile.name,
      locale: "en_US",
      title: `${title} | ${profile.shortName}`,
      description: p.summary,
      authors: [profile.name],
      images: [{ url: `/og/${p.slug}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: `${p.title} by ${profile.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${profile.shortName}`,
      description: p.summary,
      creator: "@sadat_numan2003",
      images: [{ url: `/og/${p.slug}.jpg`, alt: `${p.title} by ${profile.name}` }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = allProjects.findIndex((x) => x.slug === p.slug);
  const more = [1, 2].map((n) => allProjects[(idx + n) % allProjects.length]);
  const jsonLd = buildProjectJsonLd(p);
  const live = p.links.filter((l) => !l.href.includes("github.com"));
  const code = p.links.filter((l) => l.href.includes("github.com"));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Reveal />
      <main id="main" className="relative overflow-hidden pt-32 pb-24 md:pt-36">
        <div
          className="absolute inset-x-0 top-0 h-[32rem] grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
          aria-hidden="true"
        />
        <div className="absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />

        <article className="relative mx-auto max-w-6xl px-6" aria-labelledby="project-title">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={p.kind === "work" ? "/#experience" : "/#projects"} className="hover:text-primary">
                  {p.kind === "work" ? "Work" : "Projects"}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                {p.title.split(":")[0]}
              </li>
            </ol>
          </nav>

          <header className="mt-8 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-primary">{p.category}</p>
            <h1 id="project-title" className="mt-3 font-display text-4xl leading-tight font-bold md:text-5xl">
              {p.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{p.summary}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {live.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  {...ext}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground glow-blue transition-transform hover:scale-105"
                >
                  {l.label} <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              ))}
              {code.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  {...ext}
                  className="inline-flex items-center gap-2 rounded-xl glass px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface-elevated"
                >
                  <GithubIcon className="h-4 w-4" /> {l.label}
                </a>
              ))}
            </div>
          </header>

          {p.image ? (
            <figure className="reveal mt-12 overflow-hidden rounded-3xl border border-border glass p-2">
              <Image
                src={p.image.src}
                alt={p.image.alt}
                width={p.image.width}
                height={p.image.height}
                sizes="(min-width: 1152px) 1100px, 100vw"
                priority
                className="h-auto w-full rounded-2xl"
              />
            </figure>
          ) : null}

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
            <div className="space-y-10">
              <section aria-labelledby="overview" className="reveal">
                <h2 id="overview" className="font-display text-2xl font-bold">
                  Overview
                </h2>
                <ul className="points mt-4 leading-relaxed text-muted-foreground">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </section>
              {p.features?.map((f, i) => (
                <section key={f.title} aria-labelledby={`f-${i}`} className="reveal">
                  <h2 id={`f-${i}`} className="font-display text-2xl font-bold">
                    {f.title}
                  </h2>
                  <ul className="points mt-4 leading-relaxed text-muted-foreground">
                    {f.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <aside className="reveal lg:sticky lg:top-28 lg:self-start" aria-label="Project details">
              <div className="glass rounded-2xl p-6">
                <h2 className="font-display text-lg font-semibold">Project details</h2>
                <dl className="mt-4 divide-y divide-border text-sm">
                  {[
                    ["Role", p.role],
                    ["Context", p.context],
                    ...(p.year ? [["Year", p.year]] : []),
                    ...(p.status ? [["Status", p.status]] : []),
                    ["Built by", profile.name],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <h3 className="mt-6 text-sm font-semibold">Tech stack</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <li key={t}>
                      <Chip>{t}</Chip>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 text-sm font-semibold">Highlights</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {p.highlights.map((h) => (
                    <li key={h} className="rounded-md bg-primary/10 px-2 py-1 text-[11px] font-medium text-primary">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 glass rounded-2xl p-6">
                <p className="font-display font-semibold">Want something similar?</p>
                <p className="mt-1 text-sm text-muted-foreground">I build full-stack products with Next.js, NestJS and Laravel.</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  {profile.email} <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>
            </aside>
          </div>

          <section aria-labelledby="more-title" className="mt-24">
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 id="more-title" className="font-display text-2xl font-bold">
                More projects
              </h2>
              <Link href="/#projects" className="text-sm font-medium text-primary hover:underline">
                View all
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {more.map((m) => (
                <ProjectCard key={m.slug} p={m} />
              ))}
            </div>
          </section>

          <p className="sr-only">
            Canonical page: {siteUrl}/projects/{p.slug}
          </p>
        </article>
      </main>
    </>
  );
}

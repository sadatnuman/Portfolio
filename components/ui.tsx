import Image from "next/image";
import Link from "next/link";
import { profile, type Project } from "@/lib/data";
import { ArrowUpRightIcon, CodeIcon, FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon, XIcon } from "@/components/icons";

export const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function SectionHeading({
  kicker,
  title,
  accent,
  id,
  children,
  className = "mb-14",
}: {
  kicker: string;
  title: string;
  accent: string;
  id: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`reveal max-w-2xl ${className}`}>
      <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-primary">
        <span className="h-px w-8 bg-primary" aria-hidden="true" /> {kicker}
      </p>
      <h2 id={id} className="font-display text-4xl font-bold md:text-5xl">
        {title} <span className="text-gradient">{accent}</span>
      </h2>
      {children}
    </div>
  );
}

export const socialLinks = [
  { href: profile.github, label: "GitHub", Icon: GithubIcon },
  { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: profile.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: profile.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: profile.x, label: "X (Twitter)", Icon: XIcon },
  { href: profile.whatsapp, label: "WhatsApp", Icon: WhatsappIcon },
];

export function Socials({ size = "h-11 w-11", className = "" }: { size?: string; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {socialLinks.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...ext}
            aria-label={label === "WhatsApp" ? `Message ${profile.name} on WhatsApp` : `${label} profile of ${profile.name}`}
            className={`flex ${size} items-center justify-center rounded-xl glass text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/40 hover:text-primary`}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return <span className="rounded border border-border px-2 py-0.5 text-[11px] text-muted-foreground">{children}</span>;
}

/** Card used on the home page and in "more projects". `featured` gives a wide, two-column layout. */
export function ProjectCard({ p, featured = false, headingLevel = 3 }: { p: Project; featured?: boolean; headingLevel?: 3 | 4 }) {
  const H = headingLevel === 3 ? "h3" : "h4";
  const url = `/projects/${p.slug}`;
  return (
    <article
      aria-labelledby={`${p.slug}-title`}
      className={`reveal group relative flex flex-col overflow-hidden rounded-2xl glass transition-all hover:-translate-y-1 hover:border-primary/50 ${
        featured ? "md:col-span-2 md:grid md:grid-cols-[1.15fr_1fr] md:items-stretch" : ""
      }`}
    >
      <Link
        href={url}
        tabIndex={-1}
        aria-hidden="true"
        className={`relative block overflow-hidden ${featured ? "md:flex md:h-full md:items-center md:bg-surface/40 md:p-6" : ""}`}
      >
        {p.image ? (
          <Image
            src={p.image.src}
            alt=""
            width={p.image.width}
            height={p.image.height}
            sizes={featured ? "(min-width: 768px) 600px, 100vw" : "(min-width: 768px) 540px, 100vw"}
            className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${featured ? "aspect-[1200/630] md:rounded-xl md:border md:border-border md:shadow-xl md:shadow-black/30" : "aspect-[1200/630]"}`}
          />
        ) : (
          <div className="relative flex aspect-[1200/630] h-full w-full items-center justify-center overflow-hidden bg-surface">
            <div className="absolute inset-0 grid-bg opacity-60" />
            <div className="absolute h-40 w-40 rounded-full bg-primary/30 blur-3xl" />
            <div className="relative flex flex-col items-center gap-3 text-primary">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/40 bg-background/60 glow-blue">
                <CodeIcon className="h-7 w-7" />
              </span>
              <span className="font-mono text-xs text-muted-foreground">{p.tech.slice(0, 3).join(" · ")}</span>
            </div>
          </div>
        )}
        {p.status ? (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-background/80 px-2.5 py-1 text-[11px] font-medium backdrop-blur">
            <span className={`h-1.5 w-1.5 rounded-full ${p.status === "Live" ? "bg-emerald-400" : "bg-amber-400"}`} aria-hidden="true" />
            {p.status}
          </span>
        ) : null}
      </Link>

      <div className={`relative flex flex-1 flex-col p-6 ${featured ? "md:p-8" : ""}`}>
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-primary/0 blur-3xl transition-all duration-500 group-hover:bg-primary/25"
          aria-hidden="true"
        />
        <p className="font-mono text-xs uppercase tracking-wider text-primary">{p.category}</p>
        <H id={`${p.slug}-title`} className={`mt-2 font-display font-bold leading-tight ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}>
          <Link href={url} className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-primary">
            {p.title}
          </Link>
        </H>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{featured ? p.points.join(" ") : p.points[0]}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Highlights">
          {p.highlights.map((h) => (
            <li key={h} className="rounded-md bg-primary/10 px-2 py-1 text-[11px] font-medium text-primary">
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
            <ul className="flex flex-1 flex-wrap gap-1.5" aria-label="Technologies">
              {p.tech.slice(0, featured ? 8 : 5).map((t) => (
                <li key={t}>
                  <Chip>{t}</Chip>
                </li>
              ))}
              {p.tech.length > (featured ? 8 : 5) ? (
                <li>
                  <Chip>+{p.tech.length - (featured ? 8 : 5)}</Chip>
                </li>
              ) : null}
            </ul>
            <span className="relative z-10 inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary" aria-hidden="true">
              Case study{" "}
              <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

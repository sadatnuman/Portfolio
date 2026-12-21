import Image from "next/image";
import Navbar from "@/components/navbar";
import Typed from "@/components/typed";
import Reveal from "@/components/reveal";
import PreviewButton from "@/components/preview-button";
import {
  ArrowUpRightIcon,
  AwardIcon,
  BrainIcon,
  BriefcaseIcon,
  CodeIcon,
  DbIcon,
  DownloadIcon,
  EyeIcon,
  FacebookIcon,
  GithubIcon,
  GradIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SendIcon,
  UsersIcon,
  WhatsappIcon,
  XIcon,
} from "@/components/icons";
import {
  academicProjects,
  certificates,
  education,
  faqs,
  interests,
  proficiency,
  profile,
  research,
  roles,
  skillLogos,
  skills,
  typedRoles,
  workProjects,
  type Project,
} from "@/lib/data";
import { buildJsonLd } from "@/lib/jsonld";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function SectionHeading({ kicker, title, accent, id, children }: { kicker: string; title: string; accent: string; id: string; children?: React.ReactNode }) {
  return (
    <div className="reveal mb-14 max-w-2xl">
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

function Socials({ size = "h-11 w-11", className = "" }: { size?: string; className?: string }) {
  const items = [
    { href: profile.github, label: "GitHub", Icon: GithubIcon },
    { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: profile.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: profile.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: profile.x, label: "X (Twitter)", Icon: XIcon },
    { href: profile.whatsapp, label: "WhatsApp", Icon: WhatsappIcon },
  ];
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          {...ext}
          aria-label={label === "WhatsApp" ? `Message ${profile.name} on WhatsApp` : `${label} profile of ${profile.name}`}
          className={`flex ${size} items-center justify-center rounded-xl glass text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/40 hover:text-primary`}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const primary = p.links[0];
  return (
    <article
      id={p.slug}
      aria-labelledby={`${p.slug}-title`}
      className="reveal group relative flex flex-col overflow-hidden rounded-2xl glass p-6 transition-all hover:-translate-y-1.5 hover:border-primary/50"
    >
      {p.image ? (
        <div className="relative mb-5 overflow-hidden rounded-xl">
          <Image
            src={p.image.src}
            alt={p.image.alt}
            width={p.image.width}
            height={p.image.height}
            sizes="(min-width: 768px) 540px, 100vw"
            className="h-auto w-full"
          />
        </div>
      ) : null}
      <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-primary/0 blur-3xl transition-all duration-500 group-hover:bg-primary/30" aria-hidden="true" />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-primary">{p.category}</p>
          <h3 id={`${p.slug}-title`} className="mt-2 font-display text-xl font-bold leading-tight transition-colors group-hover:text-primary">
            {p.title}
          </h3>
        </div>
        {primary ? (
          <a
            href={primary.href}
            {...ext}
            aria-label={`Open ${p.title}: ${primary.label}`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
          >
            <ArrowUpRightIcon className="h-5 w-5 transition-transform group-hover:rotate-12" />
          </a>
        ) : (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground" aria-hidden="true">
            <CodeIcon />
          </span>
        )}
      </div>
      <ul className="points relative mt-4 text-sm leading-relaxed text-muted-foreground">
        {p.points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
      <div className="relative mt-5 flex flex-wrap gap-1.5">
        {p.highlights.map((h) => (
          <span key={h} className="rounded-md bg-primary/10 px-2 py-1 text-[11px] font-medium text-primary">
            {h}
          </span>
        ))}
      </div>
      <div className="relative mt-auto pt-5">
        <div className="flex flex-wrap items-end justify-between gap-3 border-t border-border pt-4">
          <ul className="flex flex-1 flex-wrap gap-1.5" aria-label="Technologies">
            {p.tech.map((t) => (
              <li key={t} className="rounded border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
                {t}
              </li>
            ))}
          </ul>
          {p.links.length ? (
            <div className="flex flex-col items-end gap-1.5">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} {...ext} className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                  {l.href.includes("github.com") ? <GithubIcon className="h-4 w-4" /> : <ArrowUpRightIcon className="h-4 w-4" />}
                  {l.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const jsonLd = buildJsonLd();
  const year = new Date().getFullYear();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a href="#main" className="sr-only z-[60] rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Skip to content
      </a>
      <Navbar />
      <Reveal />

      <main id="main">
        {/* Hero */}
        <section id="home" aria-labelledby="hero-title" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
          <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
          <div className="absolute -top-32 -left-32 h-96 w-96 animate-glow-pulse rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
          <div className="absolute -right-32 -bottom-32 h-96 w-96 animate-glow-pulse rounded-full bg-primary-glow/20 blur-3xl" aria-hidden="true" />

          <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-[1.3fr_1fr] md:gap-16">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                {profile.role} at {profile.company}
              </p>
              <h1 id="hero-title" className="mt-6 font-display text-5xl leading-[1.05] font-bold md:text-6xl lg:text-7xl">
                MD. Nazmus
                <br />
                Sadat <span className="text-gradient">Numan</span>
              </h1>
              <p className="mt-6 flex min-h-8 items-center font-display text-xl text-muted-foreground md:text-2xl">
                <Typed words={typedRoles} />
              </p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                Associate Software Engineer at{" "}
                <a href={profile.companyUrl} {...ext} className="font-medium text-foreground hover:text-primary">
                  Byte Innovations
                </a>{" "}
                since December 2026 and final-year BSc CSE student at AIUB, majoring in Software Engineering. I designed,
                built and deployed the Expert ATS recruitment platform, redesigned and extended SHOCHOL HRMS, and
                implemented the Byte Innovations website and Expert POS landing page.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PreviewButton
                  fileId={profile.cvId}
                  title="CV Preview"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-elevated"
                >
                  <EyeIcon /> Preview CV
                </PreviewButton>
                <a
                  href={profile.cvDownload}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground glow-blue transition-transform hover:scale-105"
                >
                  <DownloadIcon /> Download CV
                </a>
                <a href="#contact" className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-elevated">
                  <SendIcon /> Contact Me
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Socials />
                <div className="ml-2 hidden items-center gap-4 text-xs text-muted-foreground sm:flex">
                  <a href={profile.phoneHref} className="flex items-center gap-1.5 hover:text-foreground">
                    <PhoneIcon className="h-3.5 w-3.5" /> {profile.phone}
                  </a>
                  <span className="flex items-center gap-1.5">
                    <MapPinIcon className="h-3.5 w-3.5" /> Dhaka, BD
                  </span>
                </div>
              </div>
            </div>

            <div className="relative mx-auto flex w-full max-w-sm items-center justify-center">
              <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl" aria-hidden="true" />
              <div className="relative">
                <div className="absolute -inset-4 animate-glow-pulse rounded-3xl bg-gradient-primary opacity-30 blur-2xl" aria-hidden="true" />
                <figure className="relative animate-float overflow-hidden rounded-3xl border border-primary/30 glass">
                  <Image
                    src={profile.photo}
                    alt="MD. Nazmus Sadat Numan, Associate Software Engineer at Byte Innovations"
                    width={900}
                    height={1124}
                    sizes="(min-width: 768px) 384px, 90vw"
                    priority
                    className="h-auto w-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" aria-hidden="true" />
                </figure>
                <div className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-3 text-xs" aria-hidden="true">
                  <div className="font-mono text-primary">$ whoami</div>
                  <div className="text-muted-foreground">Software.Engineer</div>
                </div>
                <div className="absolute -top-4 -right-4 glass rounded-xl px-4 py-3 text-xs" aria-hidden="true">
                  <div className="font-mono text-primary">CGPA 3.68</div>
                  <div className="text-muted-foreground">AIUB · CSE</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" aria-labelledby="about-title" className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="About" title="Engineering" accent="scalable systems" id="about-title" />
            <div className="grid gap-10 md:grid-cols-[1.1fr_1fr]">
              <div className="reveal space-y-5 leading-relaxed text-muted-foreground">
                <p>{profile.summary}</p>
                <p>
                  Since <span className="font-medium text-foreground">December 2026</span> I have worked full time as an{" "}
                  <span className="font-medium text-foreground">Associate Software Engineer at Byte Innovations</span>, after
                  completing my three-month software engineering internship there (1 September to 30 November 2026).
                </p>
                <p>
                  My toolkit includes{" "}
                  <span className="font-medium text-foreground">
                    Next.js, React, NestJS, Laravel, Vue 3, TypeScript, PostgreSQL, MySQL and MongoDB
                  </span>
                  , with Docker, Jenkins, Cloudflare, DigitalOcean and Vercel for delivery.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { Icon: GradIcon, label: "Education", title: "AIUB · CSE", sub: "Final Year · CGPA 3.68" },
                  { Icon: BriefcaseIcon, label: "Current role", title: "Associate SE", sub: "Byte Innovations · Dec 2026" },
                  { Icon: DbIcon, label: "Databases", title: "5+ Systems", sub: "PostgreSQL · MySQL · MongoDB · Oracle · SQL Server" },
                  { Icon: BrainIcon, label: "Research", title: "Reinforcement Learning", sub: "Double-DQN · Requirements Engineering" },
                ].map(({ Icon, label, title, sub }) => (
                  <div key={label} className="reveal group glass rounded-2xl p-5 transition-all hover:-translate-y-1 hover:border-primary/40">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon />
                    </div>
                    <p className="mt-4 text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
                    <p className="mt-1 font-display font-semibold">{title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" aria-labelledby="skills-title" className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Skills" title="The" accent="stack I build with" id="skills-title" />
            <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div className="space-y-6">
                {skills.map((g) => (
                  <div key={g.group} className="reveal glass rounded-2xl p-5">
                    <h3 className="mb-3 flex items-center gap-2 font-mono text-xs font-normal uppercase tracking-wider text-primary">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" /> {g.group}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {g.items.map((i) => (
                        <li
                          key={i}
                          className="inline-flex cursor-default items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                        >
                          {skillLogos[i] ? (
                            <span className="skill-logo">
                              <Image src={`/skills/${skillLogos[i]}.svg`} alt="" width={24} height={24} unoptimized />
                            </span>
                          ) : null}
                          <span>{i}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="space-y-5">
                <div className="reveal glass rounded-2xl p-6">
                  <h3 className="mb-5 font-display text-lg font-semibold">Proficiency</h3>
                  <div className="space-y-5">
                    {proficiency.map(([label, val]) => (
                      <div key={label}>
                        <div className="mb-2 flex justify-between text-sm">
                          <span>{label}</span>
                          <span className="font-mono text-primary">{val}%</span>
                        </div>
                        <div
                          className="h-1.5 overflow-hidden rounded-full bg-surface-elevated"
                          role="meter"
                          aria-label={label}
                          aria-valuenow={val}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div className="prof-bar h-full w-0 bg-gradient-primary" data-val={val} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="reveal glass rounded-2xl p-6">
                  <h3 className="mb-3 font-display text-lg font-semibold">Currently working on</h3>
                  <p className="text-sm text-muted-foreground">
                    Byte Innovations products as an Associate Software Engineer, including the EV Charging Tracker Android app,
                    backend and admin panel (Flutter, FastAPI, MongoDB Atlas, Next.js).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" aria-labelledby="projects-title" className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Selected Work" title="Things I&apos;ve" accent="built" id="projects-title">
              <p className="mt-4 text-muted-foreground">Professional work, academic projects and research. Cards link to the live site or source code.</p>
            </SectionHeading>

            <section id="experience" aria-labelledby="experience-title" className="mb-14">
              <div className="reveal mb-5 glass rounded-2xl p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-primary">Professional Experience · Dhaka, Bangladesh</p>
                <h3 id="experience-title" className="mt-2 font-display text-xl font-bold">
                  Byte Innovations
                </h3>
                <ol className="mt-4 space-y-4">
                  {roles.map((r) => (
                    <li key={r.title} className="flex items-start gap-3">
                      <span
                        className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${r.current ? "bg-primary glow-blue" : "border border-muted-foreground"}`}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium">
                          {r.title}
                          {r.current ? (
                            <span className="ml-2 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 align-middle font-mono text-[11px] text-primary">
                              Current
                            </span>
                          ) : null}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <time dateTime={r.start}>{r.period}</time>
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Products I designed, built, extended or deployed at Byte Innovations:
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {workProjects.map((p) => (
                  <ProjectCard key={p.slug} p={p} />
                ))}
              </div>
            </section>

            <section aria-labelledby="academic-title">
              <h3 id="academic-title" className="mb-5 font-display text-xl font-bold">
                Academic Projects
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                {academicProjects.map((p) => (
                  <ProjectCard key={p.slug} p={p} />
                ))}
              </div>
            </section>

            <section id="research" aria-labelledby="research-title">
              <h3 id="research-title" className="mt-14 mb-5 font-display text-xl font-bold">
                Research Experience
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                {research.map((r) => (
                  <article key={r.title} className="reveal glass rounded-2xl p-6">
                    <p className="font-mono text-xs uppercase tracking-wider text-primary">{r.kind}</p>
                    <h4 className="mt-2 font-display text-xl leading-tight font-bold">{r.title}</h4>
                    <ul className="points mt-4 text-sm leading-relaxed text-muted-foreground">
                      {r.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>

        {/* Education */}
        <section id="education" aria-labelledby="education-title" className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Education" title="Academic" accent="journey" id="education-title" />
            <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div className="relative">
                <div className="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-primary via-primary/30 to-transparent" aria-hidden="true" />
                <ol className="space-y-6">
                  {education.map((e) => (
                    <li key={e.degree} className="reveal relative pl-14">
                      <div className="absolute top-1 left-0 flex h-11 w-11 items-center justify-center rounded-xl border border-primary/40 bg-surface text-primary glow-blue" aria-hidden="true">
                        <GradIcon />
                      </div>
                      <div className="glass rounded-2xl p-5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h3 className="font-display text-lg font-semibold">{e.school}</h3>
                          <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 font-mono text-xs text-primary">{e.year}</span>
                        </div>
                        <p className="mt-1 text-sm">{e.degree}</p>
                        <p className="mt-2 text-xs text-muted-foreground">{e.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-lg font-semibold">Certifications &amp; Affiliations</h3>
                {certificates.map((c) => (
                  <article key={c.name} className="reveal group glass rounded-2xl p-4 transition-all hover:border-primary/40">
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground" aria-hidden="true">
                        <AwardIcon />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-sans font-medium tracking-normal">{c.name}</h4>
                        <p className="text-xs text-muted-foreground">
                          {c.issuer} · <time dateTime={c.dateIso}>{c.date}</time>
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{c.detail}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <PreviewButton
                        fileId={c.driveId}
                        title={`${c.name} certificate`}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        <EyeIcon className="h-3.5 w-3.5" /> Preview
                      </PreviewButton>
                      <a href={c.pdf} {...ext} className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
                        <ArrowUpRightIcon className="h-3.5 w-3.5" /> Open in Drive
                      </a>
                    </div>
                  </article>
                ))}
                {[
                  { title: "IEEE Student Member", org: "IEEE · 2025" },
                  { title: "IEEE Computer Society Member", org: "IEEE Computer Society · 2025" },
                ].map((c) => (
                  <div key={c.title} className="reveal group glass flex items-center gap-4 rounded-2xl p-4 transition-all hover:border-primary/40">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground" aria-hidden="true">
                      <UsersIcon />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-sans font-medium tracking-normal">{c.title}</h4>
                      <p className="text-xs text-muted-foreground">{c.org}</p>
                    </div>
                  </div>
                ))}
                <div className="reveal glass rounded-2xl p-5">
                  <h4 className="mb-3 font-display font-semibold">Activities &amp; Interests</h4>
                  <ul className="flex flex-wrap gap-1.5">
                    {interests.map((i) => (
                      <li key={i} className="rounded-md bg-surface px-2.5 py-1 text-xs text-muted-foreground">
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ: short, self-contained answers for people and AI answer engines.
            Answers stay in the HTML (inside <details>) so search engines and AI crawlers can read them. */}
        <section id="faq" aria-labelledby="faq-title" className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <SectionHeading kicker="FAQ" title="Frequently asked" accent="questions" id="faq-title">
                  <p className="mt-4 text-muted-foreground">
                    Quick answers about my role, work, skills and how to reach me.
                  </p>
                </SectionHeading>
                <div className="reveal -mt-6 glass rounded-2xl p-5">
                  <p className="font-display font-semibold">Still have a question?</p>
                  <p className="mt-1 text-sm text-muted-foreground">Send me an email or a WhatsApp message.</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
                    >
                      <MailIcon className="h-4 w-4" /> Email me
                    </a>
                    <a
                      href={profile.whatsapp}
                      {...ext}
                      className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2.5 text-sm font-medium transition-colors hover:bg-surface-elevated"
                    >
                      <WhatsappIcon className="h-4 w-4" /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {faqs.map((f, i) => (
                  <details
                    key={f.q}
                    name="faq"
                    open={i === 0}
                    className="reveal group glass rounded-2xl transition-colors open:border-primary/40 hover:border-primary/30"
                  >
                    <summary className="flex cursor-pointer list-none items-center gap-4 p-5 [&::-webkit-details-marker]:hidden">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-mono text-xs text-primary transition-colors group-open:bg-primary group-open:text-primary-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="flex-1 font-display text-base font-semibold md:text-lg">{f.q}</h3>
                      <span
                        className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-transform duration-300 group-open:rotate-45 group-open:border-primary group-open:text-primary"
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </summary>
                    <p className="-mt-1 pr-5 pb-5 pl-[4.5rem] text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Get in touch" title="Let's" accent="build something" id="contact-title">
              <p className="mt-4 text-muted-foreground">Have a software engineering project, role, or collaboration in mind? I&apos;d love to hear from you.</p>
            </SectionHeading>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {[
                { href: `mailto:${profile.email}`, Icon: MailIcon, label: "Email", value: profile.email },
                { href: profile.phoneHref, Icon: PhoneIcon, label: "Phone", value: profile.phone },
                { href: profile.whatsapp, Icon: WhatsappIcon, label: "WhatsApp", value: profile.whatsappLabel },
                { href: undefined, Icon: MapPinIcon, label: "Location", value: profile.location },
              ].map(({ href, Icon, label, value }) => {
                const inner = (
                  <>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground" aria-hidden="true">
                      <Icon />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
                      <p className="[overflow-wrap:anywhere]">{value}</p>
                    </div>
                  </>
                );
                const cls = "reveal group glass flex min-w-0 items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40";
                return href ? (
                  <a key={label} href={href} className={cls} {...(href.startsWith("http") ? ext : {})}>
                    {inner}
                  </a>
                ) : (
                  <address key={label} className={`${cls} not-italic`}>
                    {inner}
                  </address>
                );
              })}
              <div className="reveal glass rounded-2xl p-5 sm:col-span-2">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Find me on</p>
                <Socials className="mt-3" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <p className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight">
                <Image src="/images/logo.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
                {profile.name}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {profile.role} · {profile.company}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Socials size="h-10 w-10" />
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.name}`}
                className="flex h-10 w-10 items-center justify-center rounded-xl glass text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
              >
                <MailIcon />
              </a>
            </div>
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
            <p>
              © {year} {profile.name}. All rights reserved.
            </p>
            <p>Built with Next.js and deployed on Vercel.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

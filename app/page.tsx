import Image from "next/image";
import Link from "next/link";
import Typed from "@/components/typed";
import Reveal from "@/components/reveal";
import PreviewButton from "@/components/preview-button";
import { ProjectCard, SectionHeading, Socials, ext } from "@/components/ui";
import {
  ArrowUpRightIcon,
  AwardIcon,
  BriefcaseIcon,
  CodeIcon,
  DownloadIcon,
  EyeIcon,
  GradIcon,
  MailIcon,
  MapPinIcon,
  PhoneAppIcon,
  PhoneIcon,
  SearchIcon,
  SendIcon,
  UsersIcon,
  WhatsappIcon,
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
  stats,
  typedRoles,
  workProjects,
} from "@/lib/data";
import { buildJsonLd } from "@/lib/jsonld";

const facts: [string, React.ReactNode][] = [
  ["Name", profile.name],
  ["Role", `${profile.role} (since December 2026)`],
  [
    "Company",
    <a key="c" href={profile.companyUrl} {...ext} className="text-foreground hover:text-primary">
      Byte Innovations, Dhaka
    </a>,
  ],
  ["Education", "BSc CSE (Software Engineering), AIUB, CGPA 3.68"],
  ["Focus", "Full-stack web, REST APIs, databases, deployment"],
  ["Research", "Reinforcement learning, requirements engineering"],
  ["Based in", profile.location],
];

const services = [
  {
    Icon: CodeIcon,
    title: "Full-stack web apps",
    text: "Multi-page products with sign-in, roles, dashboards and REST APIs, in Next.js with NestJS or Laravel.",
    proof: "See Expert ATS",
    href: "/projects/expert-ats",
  },
  {
    Icon: BriefcaseIcon,
    title: "HR and business systems",
    text: "Attendance with a location check, leave approvals, payroll with Bangladesh income tax, payslips and PDF certificates.",
    proof: "See SHOCHOL HRMS",
    href: "/projects/shochol-hrms",
  },
  {
    Icon: SearchIcon,
    title: "Fast, findable websites",
    text: "Company sites and landing pages built from Figma, with forms that email you, Google Analytics and SEO set up.",
    proof: "See Byte Innovations site",
    href: "/projects/byte-innovations-website",
  },
  {
    Icon: PhoneAppIcon,
    title: "Mobile apps and APIs",
    text: "Android apps in Flutter with a FastAPI backend, MongoDB and a Next.js admin panel to manage the data.",
    proof: "See EV Charging Tracker",
    href: "/projects/ev-charging-tracker",
  },
];

const process = [
  {
    title: "Understand the need",
    text: "I turn your requirements, or your designer's Figma files, into a clear list of screens and features.",
  },
  { title: "Design the system", text: "Database, API and roles are planned before code, so the product can grow without a rewrite." },
  { title: "Build and test", text: "Working versions you can click through early, in English and Bangla when your users need both." },
  { title: "Deploy and support", text: "I put it live on Vercel, DigitalOcean or Docker, with analytics and SEO in place from day one." },
];

export default function Home() {
  const jsonLd = buildJsonLd();
  const [featured, ...restWork] = workProjects;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Reveal />

      <main id="main">
        {/* Hero */}
        <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 md:pt-40">
          <div
            className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_75%)]"
            aria-hidden="true"
          />
          <div className="absolute -top-32 -left-32 h-96 w-96 animate-glow-pulse rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
          <div
            className="absolute top-40 -right-32 h-96 w-96 animate-glow-pulse rounded-full bg-primary-glow/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 md:grid-cols-[1.3fr_1fr] md:gap-16">
            <div>
              <a
                href={profile.companyUrl}
                {...ext}
                className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {profile.role} at {profile.company}
              </a>
              <h1 id="hero-title" className="mt-6 font-display text-5xl leading-[1.05] font-bold lg:text-6xl xl:text-7xl">
                MD. Nazmus
                <br />
                Sadat <span className="text-gradient">Numan</span>
              </h1>
              <p className="mt-6 flex min-h-8 items-center font-display text-xl text-muted-foreground md:text-2xl">
                <Typed words={typedRoles} />
              </p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                I take products from first design to live deployment. At{" "}
                <a href={profile.companyUrl} {...ext} className="font-medium text-foreground hover:text-primary">
                  Byte Innovations
                </a>{" "}
                I designed, built and launched the{" "}
                <Link href="/projects/expert-ats" className="font-medium text-foreground hover:text-primary">
                  Expert ATS
                </Link>{" "}
                recruitment platform, which went live on 10 November 2026, and added payroll with Bangladesh income tax to{" "}
                <Link href="/projects/shochol-hrms" className="font-medium text-foreground hover:text-primary">
                  SHOCHOL HRMS
                </Link>
                .
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground glow-blue transition-transform hover:scale-105"
                >
                  <SendIcon /> Work with me
                </a>
                <PreviewButton
                  fileId={profile.cvId}
                  title="CV Preview"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-elevated"
                >
                  <EyeIcon /> Preview CV
                </PreviewButton>
                <a
                  href={profile.cvDownload}
                  className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-elevated"
                >
                  <DownloadIcon /> Download CV
                </a>
              </div>
              <Socials className="mt-8" />
            </div>

            <div className="relative mx-auto flex w-full max-w-sm items-center justify-center">
              <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl" aria-hidden="true" />
              <div className="relative">
                <div
                  className="absolute -inset-4 animate-glow-pulse rounded-3xl bg-gradient-primary opacity-30 blur-2xl"
                  aria-hidden="true"
                />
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

          <div className="relative mx-auto mt-20 max-w-6xl px-6">
            <dl className="grid grid-cols-2 overflow-hidden rounded-2xl glass md:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`px-6 py-6 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""} border-border`}
                >
                  <dt className="text-xs text-muted-foreground">{s.label}</dt>
                  <dd className="mt-1 font-display text-3xl font-bold text-gradient md:text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* About */}
        <section id="about" aria-labelledby="about-title" className="relative border-y border-border bg-surface/20 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="About" title="Engineering" accent="scalable systems" id="about-title" />
            <div className="grid gap-10 md:grid-cols-[1.15fr_1fr]">
              <div className="reveal space-y-5 leading-relaxed text-muted-foreground">
                <p className="text-lg text-foreground/90">
                  I am an Associate Software Engineer at Byte Innovations in Dhaka, Bangladesh, and a final-year BSc Computer Science and
                  Engineering student at AIUB, majoring in Software Engineering.
                </p>
                <p>
                  During my three-month internship at Byte Innovations (1 September to 30 November 2026) I designed, built and deployed the
                  Expert ATS recruitment platform, redesigned and extended the SHOCHOL HR system, implemented the company website and the
                  Expert POS landing page, and started an EV charging app. I joined full time in December 2026.
                </p>
                <p>
                  I work across full-stack web development, REST APIs, relational and document databases, and deployment, mostly with{" "}
                  <span className="font-medium text-foreground">
                    Next.js, React, NestJS, Laravel, Vue 3, TypeScript, PostgreSQL, MySQL and MongoDB
                  </span>
                  . My academic research covers reinforcement learning and requirements engineering.
                </p>
              </div>
              <div className="reveal glass rounded-2xl p-6">
                <h3 className="font-display text-lg font-semibold">Quick facts</h3>
                <dl className="mt-4 divide-y divide-border text-sm">
                  {facts.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 py-2.5">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Services: what I can build, each backed by a shipped project */}
        <section id="services" aria-labelledby="services-title" className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="What I build" title="Software that" accent="goes live" id="services-title">
              <p className="mt-4 text-muted-foreground">
                Every service below is backed by a product I have already built. Open the case study to see the work.
              </p>
            </SectionHeading>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ Icon, title, text, proof, href }) => (
                <article
                  key={title}
                  className="reveal group relative flex flex-col rounded-2xl glass p-6 transition-all hover:-translate-y-1 hover:border-primary/40"
                >
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                    aria-hidden="true"
                  >
                    <Icon />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  <Link
                    href={href}
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-primary after:absolute after:inset-0 after:content-[''] hover:underline"
                  >
                    {proof} <ArrowUpRightIcon className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>

            <div className="reveal mt-16 rounded-2xl glass p-6 md:p-8">
              <h3 className="font-display text-xl font-bold">How I work</h3>
              <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {process.map((step, i) => (
                  <li key={step.title} className="relative">
                    <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <p className="mt-2 font-display font-semibold">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" aria-labelledby="experience-title" className="relative border-y border-border bg-surface/20 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Experience" title="Where I" accent="work" id="experience-title" />
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.6fr]">
              <div className="reveal lg:sticky lg:top-28 lg:self-start">
                <div className="glass rounded-2xl p-6">
                  <div className="flex items-center gap-4">
                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary font-display text-lg font-bold text-primary-foreground glow-blue"
                      aria-hidden="true"
                    >
                      BI
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold">Byte Innovations</h3>
                      <p className="text-sm text-muted-foreground">Software company · Dhaka, Bangladesh</p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    Makers of Expert ATS, SHOCHOL HRMS and Expert POS. I joined as an intern in September 2026 and became an Associate
                    Software Engineer in December 2026.
                  </p>
                  <a
                    href={profile.companyUrl}
                    {...ext}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    b-innovations.com <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <ol className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[21px] before:w-px before:bg-gradient-to-b before:from-primary before:via-primary/30 before:to-transparent">
                {roles.map((r) => (
                  <li key={r.title} className="reveal relative pl-16">
                    <span
                      className={`absolute top-1 left-0 flex h-11 w-11 items-center justify-center rounded-xl border bg-surface ${
                        r.current ? "border-primary/50 text-primary glow-blue" : "border-border text-muted-foreground"
                      }`}
                      aria-hidden="true"
                    >
                      <BriefcaseIcon />
                    </span>
                    <div className={`glass rounded-2xl p-6 ${r.current ? "border-primary/30" : ""}`}>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-xl font-bold">{r.title}</h3>
                          <p className="mt-0.5 text-sm text-muted-foreground">
                            {r.company} · {r.place}
                          </p>
                        </div>
                        <span
                          className={`rounded-full border px-3 py-1 font-mono text-xs ${
                            r.current
                              ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                              : "border-primary/30 bg-primary/10 text-primary"
                          }`}
                        >
                          {r.current ? "Current" : "Sep – Nov 2026"}
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">
                        <time dateTime={r.start}>{r.period}</time>
                      </p>
                      {r.current ? (
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          Full-time role building and maintaining Byte Innovations products, including continued work on the EV Charging
                          Tracker app, backend and admin panel.
                        </p>
                      ) : (
                        <ul className="points mt-3 text-sm leading-relaxed text-muted-foreground">
                          {workProjects.map((p) => (
                            <li key={p.slug}>
                              <Link href={`/projects/${p.slug}`} className="font-medium text-foreground hover:text-primary">
                                {p.title}
                              </Link>
                              : {p.points[0].replace(/\.$/, "")}.
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <h3 className="reveal mt-20 mb-6 font-display text-2xl font-bold">Work at Byte Innovations</h3>
            <div className="grid gap-6 md:grid-cols-2">
              <ProjectCard p={featured} featured headingLevel={4} />
              {restWork.map((p) => (
                <ProjectCard key={p.slug} p={p} headingLevel={4} />
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" aria-labelledby="projects-title" className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Selected Work" title="Academic" accent="projects" id="projects-title">
              <p className="mt-4 text-muted-foreground">
                Built at AIUB. Every project has a case-study page with the features, stack and links to the live demo or source code.
              </p>
            </SectionHeading>
            <div className="grid gap-6 md:grid-cols-2">
              {academicProjects.map((p) => (
                <ProjectCard key={p.slug} p={p} />
              ))}
            </div>

            <section id="research" aria-labelledby="research-title">
              <h3 id="research-title" className="reveal mt-20 mb-6 font-display text-2xl font-bold">
                Research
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

        {/* Skills */}
        <section id="skills" aria-labelledby="skills-title" className="relative border-y border-border bg-surface/20 py-24">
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
                    Byte Innovations products as an Associate Software Engineer, including the EV Charging Tracker Android app, backend and
                    admin panel (Flutter, FastAPI, MongoDB Atlas, Next.js).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" aria-labelledby="education-title" className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Education" title="Academic" accent="journey" id="education-title" />
            <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div className="relative">
                <div
                  className="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-primary via-primary/30 to-transparent"
                  aria-hidden="true"
                />
                <ol className="space-y-6">
                  {education.map((e) => (
                    <li key={e.degree} className="reveal relative pl-14">
                      <div
                        className="absolute top-1 left-0 flex h-11 w-11 items-center justify-center rounded-xl border border-primary/40 bg-surface text-primary glow-blue"
                        aria-hidden="true"
                      >
                        <GradIcon />
                      </div>
                      <div className="glass rounded-2xl p-5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h3 className="font-display text-lg font-semibold">{e.school}</h3>
                          <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 font-mono text-xs text-primary">
                            {e.year}
                          </span>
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
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                        aria-hidden="true"
                      >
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
                  <div
                    key={c.title}
                    className="reveal group glass flex items-center gap-4 rounded-2xl p-4 transition-all hover:border-primary/40"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                      aria-hidden="true"
                    >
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
        <section id="faq" aria-labelledby="faq-title" className="relative border-y border-border bg-surface/20 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <SectionHeading kicker="FAQ" title="Frequently asked" accent="questions" id="faq-title">
                  <p className="mt-4 text-muted-foreground">Quick answers about my role, work, skills and how to reach me.</p>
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
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                        >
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
        <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24">
          <div
            className="absolute top-1/2 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-6">
            <div className="reveal rounded-3xl bg-gradient-to-br from-primary/60 via-border to-primary-glow/40 p-px">
              <div className="grid gap-10 rounded-[calc(1.5rem-1px)] bg-background/95 p-8 md:p-12 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-primary">
                    <span className="h-px w-8 bg-primary" aria-hidden="true" /> Get in touch
                  </p>
                  <h2 id="contact-title" className="font-display text-4xl font-bold md:text-5xl">
                    Have a role or a product to build? <span className="text-gradient">Let&apos;s talk.</span>
                  </h2>
                  <p className="mt-4 max-w-md text-muted-foreground">
                    Tell me what you need built or the role you are hiring for. Email or WhatsApp me with a few lines and I will reply with
                    next steps. Based in Dhaka (GMT+6).
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground glow-blue transition-transform hover:scale-105"
                    >
                      <MailIcon className="h-4 w-4" /> Email me
                    </a>
                    <a
                      href={profile.whatsapp}
                      {...ext}
                      className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-elevated"
                    >
                      <WhatsappIcon className="h-4 w-4" /> WhatsApp
                    </a>
                    <a
                      href={profile.cvDownload}
                      className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-elevated"
                    >
                      <DownloadIcon /> Download CV
                    </a>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { href: `mailto:${profile.email}`, Icon: MailIcon, label: "Email", value: profile.email, external: false },
                    { href: profile.phoneHref, Icon: PhoneIcon, label: "Phone", value: profile.phone, external: false },
                    { href: profile.whatsapp, Icon: WhatsappIcon, label: "WhatsApp", value: profile.whatsappLabel, external: true },
                  ].map(({ href, Icon, label, value, external }) => (
                    <a
                      key={label}
                      href={href}
                      {...(external ? ext : {})}
                      className="group flex min-w-0 items-center gap-4 rounded-2xl glass p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40"
                    >
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                        aria-hidden="true"
                      >
                        <Icon />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
                        <span className="block [overflow-wrap:anywhere]">{value}</span>
                      </span>
                    </a>
                  ))}
                  <address className="flex min-w-0 items-center gap-4 rounded-2xl glass p-4 not-italic">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
                      aria-hidden="true"
                    >
                      <MapPinIcon />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wider text-muted-foreground">Location</span>
                      <span className="block">{profile.location}</span>
                    </span>
                  </address>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { allProjects, profile } from "@/lib/data";
import { MailIcon, MapPinIcon, PhoneIcon, WhatsappIcon } from "@/components/icons";
import { Socials, ext } from "@/components/ui";

const sections = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export default function Footer() {
  const now = new Date();
  const updated = now.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "Asia/Dhaka" });

  return (
    <footer className="relative border-t border-border bg-surface/30">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_1.35fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight">
            <Image src="/images/logo.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
            {profile.name}
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {profile.role} at {profile.company}, Dhaka. Full-stack web development, REST APIs and databases.
          </p>
          <Socials size="h-9 w-9" className="mt-5 gap-2" />
        </div>

        <nav aria-label="Footer sections">
          <p className="font-display text-sm font-semibold">Navigate</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {sections.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="hover:text-primary">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Projects">
          <p className="font-display text-sm font-semibold">Projects</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {allProjects.slice(0, 7).map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="hover:text-primary">
                  {p.title.split(":")[0]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-sm font-semibold">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <a href={`mailto:${profile.email}`} className="flex items-start gap-2 hover:text-primary [overflow-wrap:anywhere]">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0" /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.phoneHref} className="flex items-center gap-2 hover:text-primary">
                <PhoneIcon className="h-4 w-4 shrink-0" /> {profile.phone}
              </a>
            </li>
            <li>
              <a href={profile.whatsapp} {...ext} className="flex items-center gap-2 hover:text-primary">
                <WhatsappIcon className="h-4 w-4 shrink-0" /> WhatsApp
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0" /> {profile.location}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-muted-foreground md:flex-row">
          <p>
            © {now.getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>
            Last updated <time dateTime={now.toISOString().slice(0, 10)}>{updated}</time>
          </p>
        </div>
      </div>
    </footer>
  );
}

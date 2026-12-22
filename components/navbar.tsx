"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(onHome ? "home" : "projects");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (!onHome) return;
      const y = window.scrollY + 140;
      let current = "home";
      for (const { id } of links) {
        const s = document.getElementById(id);
        if (s && s.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}>
      <div className="mx-auto max-w-6xl px-6">
        <nav
          aria-label="Main"
          className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all ${scrolled || !onHome ? "glass shadow-lg shadow-black/20" : "border border-transparent"}`}
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight"
            aria-label="Sadat Numan, home"
          >
            <Image src="/images/logo.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" priority />
            <span>Sadat Numan</span>
          </Link>
          <ul className="hidden items-center gap-0.5 lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={href(l.id)}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`relative rounded-lg px-3.5 py-2 text-sm transition-colors ${
                    active === l.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l.label}
                  {active === l.id ? <span className="absolute inset-x-3 -bottom-px h-px bg-gradient-primary" /> : null}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={href("contact")}
            className="hidden rounded-lg bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-105 lg:inline-flex"
          >
            Hire Me
          </a>
          <button
            type="button"
            className="text-foreground lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>
        <div id="mobile-menu" className={`glass mt-2 rounded-2xl p-3 lg:hidden ${open ? "" : "hidden"}`}>
          {links.map((l) => (
            <a
              key={l.id}
              href={href(l.id)}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-4 py-2.5 text-sm text-muted-foreground hover:bg-surface hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a
            href={href("contact")}
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-lg bg-gradient-primary px-4 py-2.5 text-center text-sm font-medium text-primary-foreground"
          >
            Hire Me
          </a>
        </div>
      </div>
    </header>
  );
}

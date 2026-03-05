"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navItems = [
  { href: "/utgaver", label: "Utgaver" },
  { href: "/redaksjonen", label: "Redaksjonen" },
  { href: "/intern", label: "Bli intern" },
  { href: "/vedtekter", label: "Vedtekter" },
];

type SocialLinks = {
  facebookUrl?: string;
  instagramUrl?: string;
};

type NavbarProps = {
  socials?: SocialLinks;
};

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V9c0-.9.3-1.5 1.6-1.5h1.7V4.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.2v2.3H8V14h2.4v8h3.1z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 translate-y-[1px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SocialIcons({ socials }: { socials?: SocialLinks }) {
  if (!socials?.facebookUrl && !socials?.instagramUrl) return null;

  return (
    <div className="flex items-center gap-1">
      {socials.facebookUrl ? (
        <a
          href={socials.facebookUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
          className="inline-flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-70"
        >
          <FacebookIcon />
        </a>
      ) : null}
      {socials.instagramUrl ? (
        <a
          href={socials.instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="inline-flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-70"
        >
          <InstagramIcon />
        </a>
      ) : null}
    </div>
  );
}

export default function Navbar({ socials }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setIsOpen(false);
    };

    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header>
      <div className="container mx-auto flex h-14 items-center justify-between gap-6 px-4 sm:px-0">
        <Link href="/" className="font-semibold" onClick={() => setIsOpen(false)}>
          <Image src={"/output_logo.webp"} alt={"Logo"} width={40} height={20} />
        </Link>
        <div className="hidden items-center gap-4 md:flex">
          <nav className="items-center gap-4 text-sm md:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <SocialIcons socials={socials} />
        </div>

        <div className="inline-flex items-center gap-2 md:hidden">
          <SocialIcons socials={socials} />
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center justify-center rounded-md p-2"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
      </header>

      {isOpen ? (
        <div className="fixed inset-0 z-50 bg-[var(--background)] md:hidden">
          <div className="container mx-auto flex h-14 items-center justify-between px-4 sm:px-0">
            <Link href="/" className="font-semibold" onClick={() => setIsOpen(false)}>
              <Image src={"/output_logo.webp"} alt={"Logo"} width={40} height={20} />
            </Link>

            <div className="inline-flex items-center gap-2">
              <SocialIcons socials={socials} />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center rounded-md p-2"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>

          <nav className="flex h-[calc(100dvh-3.5rem)] flex-col items-center justify-center gap-8 text-3xl">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </>
  )
}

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

export default function Navbar () {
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
        <nav className="hidden items-center gap-4 text-sm md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center justify-center rounded-md p-2 md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
      </header>

      {isOpen ? (
        <div className="fixed inset-0 z-50 bg-[var(--background)] md:hidden">
          <div className="container mx-auto flex h-14 items-center justify-between px-4 sm:px-0">
            <Link href="/" className="font-semibold" onClick={() => setIsOpen(false)}>
              <Image src={"/output_logo.webp"} alt={"Logo"} width={40} height={20} />
            </Link>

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

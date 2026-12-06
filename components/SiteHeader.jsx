"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/site";

export default function SiteHeader({ cta }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-plum/20 bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" aria-label="Afro Therapy home" onClick={() => setOpen(false)}>
          <Image
            src="/brand/afro-therapy-logo.png"
            alt="Afro Therapy"
            width={1254}
            height={1254}
            priority
            className="h-16 w-auto md:h-20"
          />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="text-xs uppercase tracking-[0.2em] hover:text-plum"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {cta.external ? (
            <a
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-plum px-3 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-paper hover:bg-plum-deep sm:px-4"
            >
              <span className="sm:hidden">{cta.shortLabel}</span>
              <span className="hidden sm:inline">{cta.label}</span>
            </a>
          ) : (
            <Link
              href={cta.href}
              className="bg-plum px-3 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-paper hover:bg-plum-deep sm:px-4"
            >
              <span className="sm:hidden">{cta.shortLabel}</span>
              <span className="hidden sm:inline">{cta.label}</span>
            </Link>
          )}
          <button
            type="button"
            className="border border-charcoal px-3 py-2 text-xs uppercase tracking-[0.16em] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-plum/20 px-5 py-4 lg:hidden" aria-label="Mobile">
          <ul className="grid gap-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-display text-4xl text-plum"
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

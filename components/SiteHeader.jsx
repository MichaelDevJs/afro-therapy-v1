"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import { brand } from "@/lib/brand";
import { nav, secondaryNav } from "@/lib/site";

function isCurrent(pathname, href) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader({ cta }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-charcoal/10 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:py-5">
        <Link href="/" aria-label={`${brand.name} home`} onClick={() => setOpen(false)} className="shrink-0">
          <BrandLogo mark="wordmark" label="" className="h-6 md:h-8" />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              className="text-xs uppercase tracking-[0.2em] text-charcoal hover:text-lilac"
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
              className="bg-charcoal px-3 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white hover:bg-plum-deep sm:px-4"
            >
              <span className="sm:hidden">{cta.shortLabel}</span>
              <span className="hidden sm:inline">{cta.label}</span>
            </a>
          ) : (
            <Link
              href={cta.href}
              className="bg-charcoal px-3 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white hover:bg-plum-deep sm:px-4"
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
        <nav id="mobile-nav" className="border-t border-charcoal/10 bg-white px-5 py-4 lg:hidden" aria-label="Mobile">
          <ul className="grid gap-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-2xl font-semibold tracking-tight text-charcoal"
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid gap-2 border-t border-charcoal/10 pt-4">
            {secondaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-muted" onClick={() => setOpen(false)}>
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

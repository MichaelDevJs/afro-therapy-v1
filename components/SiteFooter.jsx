import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { footerLinks, site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-charcoal/10 bg-white text-charcoal">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-end gap-6">
            <BrandLogo mark="wordmark" className="h-8" />
            <BrandLogo mark="symbol" className="h-16" />
          </div>
          <p className="mt-6 max-w-xs font-serif text-2xl">{site.slogan}</p>
          <p className="mt-3 text-sm text-muted">{site.positioning}</p>
          <a className="mt-4 inline-block text-sm underline underline-offset-4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-2 text-sm">
            {footerLinks.map((item) => (
              <li key={`${item.href}-${item.label}`}>
                <Link href={item.href} className="hover:text-lilac">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm leading-relaxed text-muted">
          <p className="text-charcoal">{site.flagship}</p>
          <p className="mt-2">Berlin. Date and venue are not confirmed.</p>
          <p className="mt-6">
            This site does not use advertising cookies. Spotify and YouTube players load only if you ask.{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              Privacy policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

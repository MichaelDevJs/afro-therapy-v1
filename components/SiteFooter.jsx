import Image from "next/image";
import Link from "next/link";
import { footerLinks, site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="bg-charcoal text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image
            src="/brand/afro-therapy-logo.png"
            alt=""
            width={1254}
            height={1254}
            className="h-24 w-auto bg-cream"
          />
          <p className="mt-5 font-serif text-2xl">{site.slogan}</p>
          <a className="mt-4 inline-block text-sm underline underline-offset-4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-2 text-sm">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-lilac">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm leading-relaxed">
          <p>Berlin — 2027</p>
          <p className="mt-2">Different flags. Same energy.</p>
          <p className="mt-6 text-paper/80">
            This site does not use advertising cookies.{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              Privacy policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

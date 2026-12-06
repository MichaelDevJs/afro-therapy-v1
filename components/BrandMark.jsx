import Image from "next/image";
import { brandStatuses, labelFor } from "@/lib/brands";

export default function BrandMark({ brand, logoUrl }) {
  return (
    <article className="flex h-full flex-col bg-charcoal p-6 text-paper">
      <p className="text-xs uppercase tracking-[0.28em] text-cream">Black owned</p>
      <p className="mt-2 font-display text-4xl leading-none text-cream">Globally recognised</p>
      {logoUrl ? (
        <Image
          src={logoUrl}
          alt=""
          width={240}
          height={240}
          unoptimized
          className="mt-6 h-28 w-28 bg-cream object-contain"
        />
      ) : null}
      <h3 className="mt-6 font-display text-4xl leading-none">{brand.brandName}</h3>
      <p className="mt-2 text-sm">
        {brand.city}, {brand.country}
      </p>
      <p className="mt-4 text-xs uppercase tracking-[0.16em] text-lilac">{labelFor(brandStatuses, brand.status)}</p>
      {brand.status === "COMMERCIAL_PARTNER" ? (
        <p className="mt-2 text-xs">Commercial partnership. Not a paid sponsorship.</p>
      ) : null}
      <p className="mt-4 text-sm leading-relaxed text-paper/90">{brand.description}</p>
      <BrandLinks brand={brand} />
    </article>
  );
}

function BrandLinks({ brand }) {
  const links = [
    ["Website", brand.websiteUrl],
    ["Instagram", brand.instagramUrl],
    ["TikTok", brand.tiktokUrl],
  ].filter(([, href]) => typeof href === "string" && href.startsWith("http"));
  if (links.length === 0) {
    return null;
  }
  return (
    <ul className="mt-5 flex flex-wrap gap-4 text-xs uppercase tracking-[0.14em]">
      {links.map(([label, href]) => (
        <li key={label}>
          <a href={href} className="underline underline-offset-4">
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

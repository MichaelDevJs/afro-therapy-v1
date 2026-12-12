import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { getCommunity, soundLabel } from "@/lib/communities";
import { availabilityLabel, collectionLabel } from "@/lib/wristbands";

function money(cents, currency) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: currency || "EUR" }).format((cents || 0) / 100);
}

export default function WristbandCollection({ products }) {
  const published = products || [];
  const featured = published.filter((product) => product.featured);
  const shown = (featured.length ? featured : published).slice(0, 6);

  return (
    <section className="border-b border-charcoal/10 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="max-w-3xl text-4xl font-semibold leading-[0.95] tracking-tight md:text-6xl">Wear your identity.</h2>
            <p className="mt-4 max-w-xl text-lg text-muted">Different sounds. Different personalities. One community.</p>
          </div>
          <Link href="/wristbands" className="shrink-0 text-xs uppercase tracking-[0.18em] underline underline-offset-4">
            The collection
          </Link>
        </div>
        <p className="mt-4 max-w-xl text-sm text-muted">Merchandise. A wristband is not a festival ticket.</p>
        {shown.length === 0 ? (
          <p className="mt-10 text-lg">Designs will appear here when the desk publishes them.</p>
        ) : (
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {shown.map((product) => {
              const community = getCommunity(product.communityId);
              const image = product.frontImageUrl || product.photoUrl;
              return (
                <li key={product.id || product.slug} className="border-t border-charcoal/15 pt-6">
                  <Link href="/wristbands" className="block">
                    {image ? (
                      <img src={image} alt="" className="aspect-square w-full bg-cream object-contain" />
                    ) : (
                      <div className="flex aspect-square items-center justify-center bg-cream">
                        <BrandLogo mark="symbol" size={88} label="" />
                      </div>
                    )}
                    <p className="mt-4 text-xs uppercase tracking-[0.16em] text-lilac">
                      {[collectionLabel(product.collection), community ? soundLabel(community) : "", product.flag].filter(Boolean).join(" · ")}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">{product.name}</h3>
                    <p className="mt-2 text-sm text-muted">{availabilityLabel(product.availability) || "Published"}</p>
                    <p className="mt-3 font-serif text-2xl">{money(product.priceCents, product.currency)}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

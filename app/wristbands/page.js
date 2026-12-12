import PageHero from "@/components/PageHero";
import WristbandShop from "@/components/WristbandShop";
import { getWristbands } from "@/lib/road-server";

export const metadata = {
  title: "Wristbands",
  description: "XFRORAVE wristbands are merchandise. They are not tickets and do not reserve festival admission.",
  alternates: { canonical: "/wristbands" },
};

export default async function WristbandsPage() {
  const products = await getWristbands();
  return (
    <>
      <PageHero kicker="Merchandise" title="Wristbands">
        <p>Designs tied to the musical communities. Buying one does not reserve a place at the festival.</p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <WristbandShop products={products} />
      </div>
    </>
  );
}

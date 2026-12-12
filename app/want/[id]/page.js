import { notFound } from "next/navigation";
import CityAskView from "@/components/CityAskView";
import { getCityAsk } from "@/lib/road-server";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const ask = await getCityAsk(id);
  return {
    title: ask ? `${ask.location || ask.city} wants ${ask.artistName}` : "City ask",
    description: "An ask is in review. We decide whether the artist appears on the lineup.",
  };
}

export default async function WantArtistPage({ params }) {
  const { id } = await params;
  const ask = await getCityAsk(id);
  if (!ask) {
    notFound();
  }
  return <CityAskView ask={ask} />;
}

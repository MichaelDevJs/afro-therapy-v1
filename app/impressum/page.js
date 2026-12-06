import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = {
  title: "Impressum",
  description: "Legal notice for Afro Therapy. Company registration details will be added when they are verified.",
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  return (
    <>
      <PageHero kicker="Legal" title="Impressum">
        <p>The operating company details are published here only after they are verified.</p>
      </PageHero>
      <div className="legal mx-auto max-w-6xl px-5 py-14">
        <h2>Published now</h2>
        <p>Brand: Afro Therapy</p>
        <p>
          Website: <a href={site.domain}>{site.domain.replace("https://", "")}</a>
        </p>
        <p>
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <h2>Not published yet</h2>
        <p>
          The company name, legal form, postal address, register court, registration number, VAT identification number
          and the name of the responsible person are not shown on this page. They will be added before the website is
          used in production. Nothing on this page should be read as a registered address or a registration number.
        </p>
        <p>Afro Therapy is an entertainment brand. It does not provide medical or therapeutic healthcare.</p>
      </div>
    </>
  );
}

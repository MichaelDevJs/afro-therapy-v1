import PageHero from "@/components/PageHero";
import WaitlistForm from "@/components/WaitlistForm";

export const metadata = {
  title: "Waitlist",
  description: "Join the XFRORAVE waitlist for announcements and ticket news.",
  alternates: { canonical: "/waitlist" },
};

export default function WaitlistPage() {
  return (
    <>
      <PageHero kicker="Announcements" title="Waitlist">
        <p>Ticket news and festival announcements. This list is separate from artist voting and from wristband orders.</p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <WaitlistForm />
      </div>
    </>
  );
}

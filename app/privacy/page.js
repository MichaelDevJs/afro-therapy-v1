import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How XFRORAVE handles waitlist, contact, application and Black-owned brand data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero kicker="Legal" title="Privacy policy">
        <p>English for now. This notice describes the public website. It is not a healthcare privacy notice.</p>
      </PageHero>
      <div className="legal mx-auto max-w-6xl px-5 py-14">
        <h2>Who is responsible</h2>
        <p>
          The operator of {site.domain} is the controller for the personal data collected on this website. The postal
          address and company registration details will be published on the Impressum once they are verified. Until
          then, privacy requests go to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <h2>What we collect</h2>
        <ul>
          <li>Waitlist: email, optional first name, city, country, optional musical interests, consent, and the time consent was given.</li>
          <li>Contact and applications: name, email, optional organisation, city and country, category, message, an optional link, and the time the privacy acknowledgement was given.</li>
          <li>Black Business Therapy: brand name, founder name, business email, city, country, category, optional website and social links, a description, logo and product photographs, participation type, ability to attend, a Black-owned self-declaration, permission to display the materials, and the time the privacy acknowledgement was given.</li>
          <li>Artist voting: email, optional city and country, the community and artist chosen, a referral code, and whether marketing consent was given separately. The vote is counted only after the email is confirmed.</li>
          <li>Wristband orders: email, shipping name and address, the products bought, payment status, and a payment-provider reference. Card numbers are entered on the hosted payment page and are not stored by XFRORAVE.</li>
          <li>Technical data a host needs to deliver the site, such as a standard server log. We do not add advertising cookies or tracking pixels.</li>
        </ul>
        <h2>Why</h2>
        <p>
          Waitlist data is used to send announcements and ticket news, on the basis of your consent (GDPR Article
          6(1)(a)). Contact and application data is used to answer the enquiry (Article 6(1)(b) where it leads toward a
          contract, otherwise Article 6(1)(f)).
        </p>
        <h2>Double opt-in and unsubscribe</h2>
        <p>
          Waitlist mail uses double opt-in when an email provider is configured. You confirm from a link before we treat
          the subscription as active. Every message we send can include an unsubscribe link. You can also email{" "}
          {site.email} and ask to be removed.
        </p>
        <h2>Who receives it</h2>
        <p>
          Messages are routed to the relevant XFRORAVE business inbox. If email delivery is switched on, a mail
          provider such as the configured SMTP host or Brevo processes the message for us. We do not sell personal data.
          We do not send this data to an unrelated product.
        </p>
        <h2>How long</h2>
        <p>
          Waitlist records are kept until you unsubscribe or ask for deletion. Enquiry and application records are kept
          for up to 24 months after the last reply, unless a legal duty requires longer.
        </p>
        <h2>Your rights</h2>
        <p>
          You can ask for access, correction, deletion, restriction, or a copy of your data, and you can object to
          processing based on legitimate interests. You can withdraw marketing consent at any time. You can also complain
          to a data protection authority. In Germany that is the supervisory authority of the federal state where you
          live, or the authority responsible for the controller once the Impressum names the company seat.
        </p>
        <h2>Music players</h2>
        <p>
          Playlists and DJ sessions link to Spotify and YouTube. The audio is not hosted or streamed by XFRORAVE.
          An embedded player loads only after you choose Load player. YouTube uses the privacy-enhanced
          youtube-nocookie.com domain. Those services may then set their own cookies under their own policies. Opening
          Listen on Spotify or Watch on YouTube leaves this website.
        </p>
        <h2>Cookies</h2>
        <p>
          This website does not set advertising or analytics cookies. Spotify and YouTube players are optional and stay
          unloaded until you ask for them. A preference banner is not used for anything else on the site.
        </p>
      </div>
    </>
  );
}

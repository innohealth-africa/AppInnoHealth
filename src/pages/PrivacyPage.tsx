import { Link } from "react-router-dom";
import { LegalPage, type LegalSection } from "../components/ui/LegalPage";
import { SITE } from "../lib/site";

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        This website is run by {SITE.legalName} ({SITE.rcNumber}), registered at 3A Makarfi Road, Kaduna, Nigeria. In
        this policy, "we" and "InnoHealth" mean us. We decide how the information you give us is used, and we are
        responsible for keeping it safe.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>We only collect what you choose to send us through this website:</p>
        <ul>
          <li>
            <strong>Consultation requests:</strong> your name, phone number, email, age, gender, state and town, the
            kind of consultation you want, what you tell us about your health or your child's health, and your preferred
            date and time.
          </li>
          <li>
            <strong>Health professional registrations:</strong> your name, contact details, state and city, profession,
            specialty, years of experience, licence or registration number and the short bio you write.
          </li>
          <li>
            <strong>Messages:</strong> your name, email, organisation and message when you use the contact form.
          </li>
          <li>
            <strong>Newsletter:</strong> your email address if you subscribe to new stories.
          </li>
          <li>
            <strong>Website visits:</strong> we use a simple analytics tool that counts visits, such as which pages are
            opened and what type of device is used. We use these totals to improve the site, not to identify you.
          </li>
        </ul>
        <p>
          Information about your health is sensitive. We only collect it because you choose to share it to get care, and
          we treat it with extra care.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: (
      <ul>
        <li>
          To contact you and arrange the consultation you asked for, and to connect you with a suitable professional.
        </li>
        <li>To verify a health professional's licence and details, and to arrange their onboarding call.</li>
        <li>To reply to your messages.</li>
        <li>To send you new stories, if you subscribed. Every email lets you unsubscribe.</li>
        <li>To keep the website working well and secure.</li>
      </ul>
    ),
  },
  {
    id: "legal-basis",
    title: "Why we are allowed to use it",
    body: (
      <p>
        We use your information because you give us your consent when you tick the box on each form. You can withdraw
        that consent at any time by emailing us. Withdrawing it does not affect anything we did before you asked. We
        follow the Nigeria Data Protection Act 2023 and the rules of the Nigeria Data Protection Commission.
      </p>
    ),
  },
  {
    id: "who-sees-it",
    title: "Who can see it",
    body: (
      <>
        <p>We never sell your information. Only these people and services can see it:</p>
        <ul>
          <li>InnoHealth team members who need it to handle your request.</li>
          <li>The health professional who takes your consultation, and only what they need for it.</li>
          <li>
            Trusted services that help us run the website: Netlify (hosting), Formspree (delivers form submissions to
            our inbox) and Zoho (our email). They only process your information to provide these services to us.
          </li>
          <li>Authorities, but only where the law requires us to share it.</li>
        </ul>
        <p>
          Some of these services store data on servers outside Nigeria. We only use well-known providers that protect
          data properly.
        </p>
      </>
    ),
  },
  {
    id: "how-long",
    title: "How long we keep it",
    body: (
      <p>
        We keep your information only for as long as we need it for the reason you gave it, or as long as the law
        requires. When we no longer need it, we delete it. You can ask us to delete it earlier.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the Nigeria Data Protection Act 2023 you can ask us to:</p>
        <ul>
          <li>show you the information we hold about you;</li>
          <li>correct anything that is wrong or incomplete;</li>
          <li>delete your information;</li>
          <li>stop or limit how we use it;</li>
          <li>give you a copy of it in a common format.</li>
        </ul>
        <p>
          Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we will reply as soon as we can. If you are not
          happy with how we handled your information, you can complain to the{" "}
          <a href="https://ndpc.gov.ng" target="_blank" rel="noopener noreferrer">
            Nigeria Data Protection Commission
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Keeping it safe",
    body: (
      <p>
        The website uses a secure (HTTPS) connection, and only team members who need your information can access it. No
        system is perfectly secure, but we work hard to protect your information and will tell you and the authorities
        if a serious breach ever affects you.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Our services include care for children, but the forms should be filled by a parent or guardian. If you are under
        18, please ask a parent or guardian to contact us for you.
      </p>
    ),
  },
  {
    id: "other-sites",
    title: "Links to other websites",
    body: (
      <p>
        Our blog shows headlines from trusted health sources such as WHO and Nigeria Health Watch, and some pages link
        to WhatsApp, Instagram and LinkedIn. When you open those links you leave our website, and their own privacy
        policies apply.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy when our services change. The date at the top shows the latest version. You can also
        read our <Link to="/terms">terms of use</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      crumb="Privacy policy"
      title="Privacy policy"
      intro="How we collect, use and protect the information you share with us, in plain language."
      updated="2 December 2026"
      sections={sections}
    />
  );
}

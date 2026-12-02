import { Link } from "react-router-dom";
import { LegalPage, type LegalSection } from "../components/ui/LegalPage";
import { SITE } from "../lib/site";

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <p>
        These terms apply when you use innohealthafrica.org, run by {SITE.legalName} ({SITE.rcNumber}). By using the
        website you agree to them. If you don't agree, please don't use the site.
      </p>
    ),
  },
  {
    id: "not-emergency",
    title: "Not for emergencies",
    body: (
      <p>
        <strong>This website is not an emergency service.</strong> If you or your child need urgent care, go to the
        nearest hospital or call 112. Do not wait for a reply from us.
      </p>
    ),
  },
  {
    id: "health-information",
    title: "Health information on this site",
    body: (
      <p>
        Our articles and the health news we link to are for general information. They are not a diagnosis and do not
        replace advice from a qualified health professional who knows your situation.
      </p>
    ),
  },
  {
    id: "consultations",
    title: "Requesting a consultation",
    body: (
      <ul>
        <li>Sending the form is a request, not a confirmed appointment. Our team will contact you to confirm.</li>
        <li>
          Consultations are given by qualified, licensed health professionals. Their advice is their own clinical
          judgement.
        </li>
        <li>Please give accurate information. It helps the professional give you the right care.</li>
        <li>If you can no longer make a confirmed consultation, please let us know.</li>
      </ul>
    ),
  },
  {
    id: "using-the-site",
    title: "Using the website",
    body: (
      <ul>
        <li>Use the website lawfully and only for its intended purpose.</li>
        <li>Don't send false information, spam or anything harmful through our forms.</li>
        <li>Don't try to break, overload or get unauthorised access to the website or its services.</li>
      </ul>
    ),
  },
  {
    id: "content",
    title: "Our content",
    body: (
      <p>
        The text, design, logos and articles on this website belong to InnoHealth Africa Technology Ltd unless stated
        otherwise. You are welcome to share links to our pages. Please ask us before copying or republishing our
        content. Headlines in the "From trusted health sources" section belong to their publishers, and each one links
        to the publisher's own page.
      </p>
    ),
  },
  {
    id: "other-sites",
    title: "Links to other websites",
    body: (
      <p>
        We link to other websites such as WHO, Nigeria Health Watch, WhatsApp, Instagram and LinkedIn. We don't control
        those sites and are not responsible for their content.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Our responsibility",
    body: (
      <p>
        We work hard to keep the website accurate and available, but we can't promise it will always be error-free or
        online. As far as Nigerian law allows, we are not responsible for losses that come from using the website
        itself. Nothing in these terms limits responsibility that cannot be limited by law.
      </p>
    ),
  },
  {
    id: "code-of-conduct",
    title: "Code of conduct for health professionals",
    body: (
      <>
        <p>Every doctor, nurse, midwife and health professional in the InnoHealth network agrees to:</p>
        <ul>
          <li>
            <strong>Stay licensed.</strong> Hold a valid licence from the MDCN, NMCN or your professional council, and
            tell us straight away if it is suspended, restricted or not renewed.
          </li>
          <li>
            <strong>Practise within your training.</strong> Only give care within your qualifications and scope, and
            refer patients when they need someone else.
          </li>
          <li>
            <strong>Keep patients' information confidential.</strong> Follow the Nigeria Data Protection Act 2023 and
            your professional code. Never share patient details outside the care you are giving.
          </li>
          <li>
            <strong>Get consent.</strong> Explain clearly what you advise and why, in a language the patient
            understands, and respect their choices.
          </li>
          <li>
            <strong>Treat everyone with respect.</strong> No discrimination because of ethnicity, religion, gender,
            disability, age or ability to pay.
          </li>
          <li>
            <strong>Put safety first.</strong> If a patient shows signs of an emergency, direct them to the nearest
            hospital or 112 immediately.
          </li>
          <li>
            <strong>Be honest.</strong> Don't make misleading claims, and don't ask patients for payment outside the
            arrangements agreed with InnoHealth.
          </li>
          <li>
            <strong>Keep good records.</strong> Document consultations properly and keep those records secure.
          </li>
          <li>
            <strong>Speak up.</strong> Report any safety or conduct concern to us at{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </li>
        </ul>
        <p>
          If a professional breaks this code, we may pause or end their place in the network and, where needed, report
          it to the relevant council.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Law that applies",
    body: <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>,
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The date at the top shows the latest version. See also our{" "}
        <Link to="/privacy">privacy policy</Link>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      crumb="Terms"
      title="Terms of use"
      intro="The rules for using our website and services, including the code of conduct for health professionals in our network."
      updated="2 December 2026"
      sections={sections}
    />
  );
}

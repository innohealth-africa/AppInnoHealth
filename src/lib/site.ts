// One place for contact details and navigation, so every page stays in sync.

export const SITE = {
  name: "InnoHealth Africa",
  legalName: "InnoHealth Africa Technology Ltd",
  rcNumber: "RC 8321942",
  url: "https://innohealthafrica.org",
  email: "admin@innohealthafrica.org",
  phoneDisplay: "+234 814 559 8212",
  phoneHref: "tel:+2348145598212",
  whatsappHref: "https://wa.me/2348145598212",
  instagram: "https://instagram.com/innohealth_tech",
  linkedin: "https://www.linkedin.com/company/94865102",
  offices: [
    { tag: "Registered office", city: "Kaduna", address: "3A Makarfi Road, Kaduna, Nigeria" },
    { tag: "Expansion hub", city: "Katsina", address: "Katsina State, Nigeria" },
  ],
} as const;

export const DEFAULT_TITLE = "InnoHealth Africa | Healthcare. Simplified.";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/patients", label: "For patients" },
  { to: "/doctors", label: "For doctors" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

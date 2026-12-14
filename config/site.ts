/**
 * Single source of truth for brand, contact details and navigation.
 * Update values here — every component reads from this file.
 */
export const siteConfig = {
  name: "Bluepine Loans",
  shortName: "Bluepine",
  tagline:
    "Transparent personal loans with clear terms and a simple 3-step application.",
  description:
    "Personal loans from $2,000 to $35,000 for auto repairs, emergencies, major purchases and rent. Check your rate in minutes with no hidden fees.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bluepineloans.com",
  loan: {
    minAmount: 2000,
    maxAmount: 35000,
    defaultAmount: 5000,
    step: 500,
    terms: [12, 24, 36, 48, 60] as const,
    defaultTerm: 24,
    /** Fixed APR applied to every loan */
    apr: 10,
  },
  contact: {
    email: "support@bluepineloans.com",
    phone: "(800) 555-0199",
    phoneHref: "tel:+18005550199",
    hours: "Monday – Friday, 8 AM – 8 PM EST",
    address: {
      street: "1200 Market Street, Suite 400",
      city: "Denver",
      state: "CO",
      zip: "80202",
    },
  },
} as const;

export type NavItem = { label: string; href: string };

export const routes = {
  home: "/",
  howItWorks: "/how-it-works",
  rates: "/rates-and-fees",
  about: "/about-us",
  faq: "/faq",
  contact: "/contact",
  apply: "/apply",
  track: "/track-loan",
} as const;

export const mainNav: NavItem[] = [
  { label: "How it works", href: routes.howItWorks },
  { label: "Rates & fees", href: routes.rates },
  { label: "About Us", href: routes.about },
  { label: "FAQ", href: routes.faq },
  { label: "Contact", href: routes.contact },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Application",
    items: [
      { label: "Step 1: Loan & personal", href: `${routes.howItWorks}#step-1` },
      { label: "Step 2: Banking", href: `${routes.howItWorks}#step-2` },
      { label: "Step 3: Receive funds", href: `${routes.howItWorks}#step-3` },
      { label: "Payment calculator", href: `${routes.rates}#calculator` },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About Us", href: routes.about },
      { label: "Rates & fees", href: routes.rates },
      { label: "FAQ", href: routes.faq },
      { label: "Contact", href: routes.contact },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", href: "/legal/privacy-policy" },
      { label: "Terms of Service", href: "/legal/terms-of-service" },
      {
        label: "Fair Lending Statement",
        href: "/legal/fair-lending-statement",
      },
      { label: "State Licenses & Disclosures", href: "/legal/state-licenses" },
      { label: "E-Sign Consent", href: "/legal/e-sign-consent" },
    ],
  },
];

export const fullAddress = (() => {
  const a = siteConfig.contact.address;
  return `${a.street}, ${a.city}, ${a.state} ${a.zip}`;
})();

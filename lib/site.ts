// Presentation-friendly brand and contact details for the public site.
// Derived from the single source of truth in config/site.ts.

import { siteConfig, fullAddress } from "@/config/site";

export const BRAND = {
  name: siteConfig.name,
  shortName: siteConfig.shortName,
  tagline: siteConfig.tagline,
} as const;

export const COMPANY_CONTACT = {
  email: {
    href: `mailto:${siteConfig.contact.email}`,
    display: siteConfig.contact.email,
  },
  phone: {
    href: siteConfig.contact.phoneHref,
    display: siteConfig.contact.phone,
  },
  address: fullAddress,
} as const;

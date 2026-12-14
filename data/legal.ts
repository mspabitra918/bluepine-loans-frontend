export const legalPages = {
  "privacy-policy": "Privacy Policy",
  "terms-of-service": "Terms of Service",
  "fair-lending-statement": "Fair Lending Statement",
  "state-licenses": "State Licenses & Disclosures",
  "e-sign-consent": "E-Sign Consent",
} as const;

export type LegalSlug = keyof typeof legalPages;

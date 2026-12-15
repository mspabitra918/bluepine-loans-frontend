// Legal page content. This is a solid starting draft, NOT legal advice:
// have counsel review every page before launch, and replace each
// [BRACKETED] placeholder with your company's real details.

import { fullAddress, siteConfig } from "@/config/site";

/** A paragraph, or a bulleted list. */
export type LegalBlock = string | { list: string[] };

export type LegalSection = { id: string; heading: string; blocks: LegalBlock[] };

export type LegalDoc = {
  title: string;
  description: string;
  /** YYYY-MM-DD */
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const name = siteConfig.name;
const { email, phone } = siteConfig.contact;
const LEGAL_ENTITY = `${name}, LLC`; // [Replace with the exact registered legal entity name]

const contactBlock = [
  `${LEGAL_ENTITY}`,
  fullAddress,
  `Email: ${email}`,
  `Phone: ${phone} (${siteConfig.contact.hours})`,
];

export const legalPages = {
  "privacy-policy": {
    title: "Privacy Policy",
    description: `How ${name} collects, uses, shares and protects your personal information.`,
    updated: "2026-12-15",
    intro: `This Privacy Policy explains how ${LEGAL_ENTITY} (“${name},” “we,” “us”) collects, uses, shares and protects information about you when you visit our website, apply for a loan, or otherwise interact with us. By using our services you agree to the practices described here.`,
    sections: [
      {
        id: "information-we-collect",
        heading: "Information we collect",
        blocks: [
          "We collect information you give us, information from your use of our website, and information from third parties.",
          {
            list: [
              "Identity and contact details: name, email address, phone number, home address, date of birth, Social Security number, and driver’s license or state ID number.",
              "Financial information: income, employment details, pay schedule, housing costs, and bank account and routing numbers.",
              "Credit information: consumer reports and scores obtained from credit bureaus and specialty consumer reporting agencies, with your authorization.",
              "Device and usage data: IP address, browser type, device identifiers, pages viewed, and similar technical information collected through cookies and comparable technologies.",
              "Communications: records of your calls, emails, chats and messages with us.",
            ],
          },
        ],
      },
      {
        id: "how-we-use-information",
        heading: "How we use your information",
        blocks: [
          {
            list: [
              "To process, evaluate and service your loan application and account.",
              "To verify your identity and prevent fraud, money laundering and other illegal activity.",
              "To communicate with you about your application, loan, payments and our services.",
              "To comply with legal and regulatory obligations, including record-keeping and reporting.",
              "To improve our website, products and customer experience.",
              "To send marketing communications where permitted by law. You can opt out at any time.",
            ],
          },
        ],
      },
      {
        id: "how-we-share-information",
        heading: "How we share your information",
        blocks: [
          "We do not sell your personal information. We share it only as described below:",
          {
            list: [
              "Service providers that help us operate our business, such as identity verification, payment processing, cloud hosting and customer support vendors, under contracts that limit their use of your data.",
              "Credit bureaus, to obtain consumer reports and to report account performance as permitted by law.",
              "Lending and servicing partners involved in making, funding or servicing your loan.",
              "Government agencies, regulators and law enforcement when required by law, subpoena or court order.",
              "A successor entity in connection with a merger, acquisition or sale of assets, subject to this Policy.",
            ],
          },
          "Federal law gives you the right to limit some, but not all, sharing of your information. Our Privacy Notice under the Gramm-Leach-Bliley Act, provided with your loan documents, describes your choices in detail.",
        ],
      },
      {
        id: "cookies",
        heading: "Cookies and tracking",
        blocks: [
          "We use cookies and similar technologies to keep our site secure, remember your preferences, and understand how visitors use our website. You can control cookies through your browser settings; disabling some cookies may affect how the site works.",
        ],
      },
      {
        id: "security",
        heading: "How we protect your information",
        blocks: [
          "We maintain administrative, technical and physical safeguards designed to protect your information, including encryption in transit, access controls and employee training. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
        ],
      },
      {
        id: "retention",
        heading: "How long we keep information",
        blocks: [
          "We keep personal information for as long as needed to provide our services and to meet legal, regulatory, tax and accounting requirements, which for lending records is often several years after an account closes.",
        ],
      },
      {
        id: "your-rights",
        heading: "Your choices and rights",
        blocks: [
          "Depending on where you live, you may have the right to access, correct or delete certain personal information, or to opt out of certain uses. California residents may have additional rights under the California Consumer Privacy Act, although information covered by federal financial privacy laws may be exempt.",
          `To make a request, email ${email} or call ${phone}. We will verify your identity before responding and will not discriminate against you for exercising your rights.`,
        ],
      },
      {
        id: "children",
        heading: "Children’s privacy",
        blocks: [
          "Our services are intended for adults 18 and older. We do not knowingly collect information from children under 13.",
        ],
      },
      {
        id: "changes",
        heading: "Changes to this policy",
        blocks: [
          "We may update this Privacy Policy from time to time. The “Last updated” date above shows when it last changed. Material changes will be posted on this page and, where required, communicated to you directly.",
        ],
      },
      {
        id: "contact",
        heading: "Contact us",
        blocks: ["If you have questions about this Privacy Policy, contact us:", { list: contactBlock }],
      },
    ],
  },

  "terms-of-service": {
    title: "Terms of Service",
    description: `The terms that govern your use of the ${name} website and services.`,
    updated: "2026-12-15",
    intro: `These Terms of Service (“Terms”) govern your access to and use of the ${name} website and online services. Please read them carefully. By using our website or submitting an application, you agree to these Terms. Any loan you receive is governed by your separate loan agreement, which controls if it conflicts with these Terms.`,
    sections: [
      {
        id: "eligibility",
        heading: "Eligibility",
        blocks: [
          "To use our services and apply for a loan you must:",
          {
            list: [
              "Be at least 18 years old (or the age of majority in your state).",
              "Be a U.S. citizen or permanent resident living in a state where we offer loans.",
              "Have a valid email address, phone number and bank account in your own name.",
              "Provide information that is true, accurate, current and complete.",
            ],
          },
        ],
      },
      {
        id: "applications",
        heading: "Applications and credit decisions",
        blocks: [
          "Submitting an application does not guarantee approval. All loans are subject to identity verification, credit review, underwriting criteria and applicable law. Rates, amounts and terms shown on our website are examples; your actual offer depends on your application and may differ.",
          "By applying, you authorize us to verify the information you provide and to obtain consumer reports about you. If we decline your application, we will send you a notice explaining the reasons, as required by law.",
        ],
      },
      {
        id: "electronic-communications",
        heading: "Electronic communications",
        blocks: [
          "You agree to receive disclosures, agreements and notices electronically as described in our E-Sign Consent. Electronic records have the same legal effect as paper documents.",
        ],
      },
      {
        id: "acceptable-use",
        heading: "Acceptable use",
        blocks: [
          "You agree not to:",
          {
            list: [
              "Submit false information or apply on behalf of another person without legal authority.",
              "Use the website for any unlawful or fraudulent purpose.",
              "Attempt to gain unauthorized access to our systems or interfere with their operation.",
              "Scrape, copy or reproduce our content except as permitted by law.",
            ],
          },
        ],
      },
      {
        id: "intellectual-property",
        heading: "Intellectual property",
        blocks: [
          `The website and its content, including text, graphics, logos and software, are owned by ${name} or its licensors and protected by intellectual property laws. You may use the site only for its intended personal, non-commercial purpose.`,
        ],
      },
      {
        id: "disclaimers",
        heading: "Disclaimers",
        blocks: [
          "The website is provided “as is” and “as available.” To the fullest extent permitted by law, we disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement. Calculators and estimates are for illustration only.",
        ],
      },
      {
        id: "limitation-of-liability",
        heading: "Limitation of liability",
        blocks: [
          `To the fullest extent permitted by law, ${name} will not be liable for indirect, incidental, special, consequential or punitive damages arising from your use of the website. Nothing in these Terms limits any rights you have under applicable consumer protection law.`,
        ],
      },
      {
        id: "disputes",
        heading: "Governing law and disputes",
        blocks: [
          "These Terms are governed by federal law and the laws of [STATE], without regard to conflict-of-law rules. Disputes relating to a loan are governed by the dispute resolution provisions in your loan agreement.",
        ],
      },
      {
        id: "changes",
        heading: "Changes to these Terms",
        blocks: [
          "We may update these Terms from time to time. Continued use of the website after changes are posted means you accept the updated Terms.",
        ],
      },
      {
        id: "contact",
        heading: "Contact us",
        blocks: [{ list: contactBlock }],
      },
    ],
  },

  "fair-lending-statement": {
    title: "Fair Lending Statement",
    description: `${name}’s commitment to fair and responsible lending.`,
    updated: "2026-12-15",
    intro: `${name} is committed to treating every applicant fairly. We make credit decisions based on objective, consistently applied criteria related to creditworthiness and ability to repay, never on characteristics protected by law.`,
    sections: [
      {
        id: "our-commitment",
        heading: "Our commitment",
        blocks: [
          "We comply with the Equal Credit Opportunity Act (ECOA), the Fair Credit Reporting Act (FCRA), the Fair Housing Act where applicable, and state fair lending laws. We do not discriminate against any applicant on a prohibited basis in any aspect of a credit transaction, including marketing, underwriting, pricing and servicing.",
        ],
      },
      {
        id: "ecoa-notice",
        heading: "Equal Credit Opportunity Act notice",
        blocks: [
          "The federal Equal Credit Opportunity Act prohibits creditors from discriminating against credit applicants on the basis of race, color, religion, national origin, sex, marital status, or age (provided the applicant has the capacity to enter into a binding contract); because all or part of the applicant’s income derives from any public assistance program; or because the applicant has in good faith exercised any right under the Consumer Credit Protection Act.",
          "The federal agency that administers compliance with this law concerning this creditor is: [Federal Trade Commission, Equal Credit Opportunity, Washington, DC 20580. Confirm the correct agency with counsel].",
        ],
      },
      {
        id: "how-we-decide",
        heading: "How we make decisions",
        blocks: [
          {
            list: [
              "Credit decisions use consistent underwriting criteria such as income, existing obligations, credit history and verified identity.",
              "Our models and policies are reviewed regularly to identify and address potential disparate impact.",
              "Employees involved in lending receive fair lending training.",
            ],
          },
        ],
      },
      {
        id: "adverse-action",
        heading: "If your application is declined",
        blocks: [
          "If we take adverse action on your application, we will send you a written notice that states the principal reasons or explains how to request them, and identifies any consumer reporting agency whose report we used. You have the right to a free copy of that report within 60 days and to dispute inaccurate information with the agency.",
        ],
      },
      {
        id: "concerns",
        heading: "Questions or concerns",
        blocks: [
          `If you believe you have been treated unfairly, please contact us at ${email} or ${phone}. You may also contact the Consumer Financial Protection Bureau at consumerfinance.gov/complaint or (855) 411-2372.`,
        ],
      },
    ],
  },

  "state-licenses": {
    title: "State Licenses & Disclosures",
    description: `Licensing information and state-specific disclosures for ${name}.`,
    updated: "2026-12-15",
    intro: `${name} offers loans only in states where we are licensed or otherwise authorized to lend. Loan availability, amounts, rates and terms vary by state. This page lists our licensing information and disclosures required by state law.`,
    sections: [
      {
        id: "company-information",
        heading: "Company information",
        blocks: [
          {
            list: [
              `Legal name: ${LEGAL_ENTITY}`,
              "NMLS ID: [NMLS ID]. Verify our licenses at nmlsconsumeraccess.org.",
              `Headquarters: ${fullAddress}`,
            ],
          },
        ],
      },
      {
        id: "licenses",
        heading: "State licenses",
        blocks: [
          "[List each state where you lend, with the license type and number. For example: “California: Loans made or arranged pursuant to a California Financing Law license, No. [NUMBER].”]",
          "If your state isn’t listed, we are not currently able to offer loans to residents of that state.",
        ],
      },
      {
        id: "state-disclosures",
        heading: "State-specific disclosures",
        blocks: [
          "[Add disclosures required by each state where you lend, such as regulator contact information and complaint procedures. Your compliance counsel can confirm the exact wording.]",
        ],
      },
      {
        id: "complaints",
        heading: "Complaints",
        blocks: [
          `We want to resolve any concern quickly. Contact our support team at ${email} or ${phone}. You may also file a complaint with your state’s financial regulator or with the Consumer Financial Protection Bureau at consumerfinance.gov/complaint or (855) 411-2372.`,
        ],
      },
    ],
  },

  "e-sign-consent": {
    title: "E-Sign Consent",
    description: "Your consent to receive disclosures and sign documents electronically.",
    updated: "2026-12-15",
    intro: `This E-Sign Consent explains how ${name} will provide records to you electronically, in accordance with the federal Electronic Signatures in Global and National Commerce Act (E-SIGN Act). Please read it carefully and keep a copy for your records.`,
    sections: [
      {
        id: "scope",
        heading: "Scope of your consent",
        blocks: [
          "By giving your consent, you agree that we may provide the following electronically, and that you may sign them electronically:",
          {
            list: [
              "Your application, loan agreement, promissory note and related disclosures.",
              "Truth in Lending disclosures, privacy notices and adverse action notices.",
              "Account statements, payment confirmations, notices of changes and other communications about your loan.",
            ],
          },
          "Your electronic signature has the same legal effect as a handwritten signature.",
        ],
      },
      {
        id: "requirements",
        heading: "Hardware and software requirements",
        blocks: [
          "To access and keep electronic records you need:",
          {
            list: [
              "A device with internet access and a current version of Chrome, Safari, Firefox or Edge.",
              "Software that can open PDF files.",
              "A valid email address you can access.",
              "Enough storage space to save records, or a printer to print them.",
            ],
          },
          "We will tell you if these requirements change in a way that could affect your ability to access your records.",
        ],
      },
      {
        id: "paper-copies",
        heading: "Requesting paper copies",
        blocks: [
          `You may request a paper copy of any electronic record at no charge by emailing ${email} or calling ${phone}. Requesting a paper copy does not withdraw your consent.`,
        ],
      },
      {
        id: "withdrawing-consent",
        heading: "Withdrawing your consent",
        blocks: [
          `You may withdraw your consent at any time by contacting us at ${email} or ${phone}. Withdrawal is free, but if you withdraw before your loan is funded we may be unable to complete your application. Withdrawal does not affect the validity of records provided before it takes effect.`,
        ],
      },
      {
        id: "updating-contact",
        heading: "Keeping your contact information current",
        blocks: [
          "You must keep us informed of any change to your email address or other contact details so we can continue to deliver records to you. You can update them by contacting customer support.",
        ],
      },
    ],
  },
} satisfies Record<string, LegalDoc>;

export type LegalSlug = keyof typeof legalPages;

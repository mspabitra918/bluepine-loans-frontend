import { siteConfig } from "@/config/site";
import type { LucideIcon } from "lucide-react";
import {
  Car,
  HeartPulse,
  ShoppingBag,
  Home,
  MapPin,
  BadgeDollarSign,
  Timer,
  ShieldCheck,
} from "lucide-react";

export type IconItem = { icon: LucideIcon; title: string; description: string };

export const stats = [
  { value: "$45M+", label: "Loans funded" },
  { value: "5 min", label: "Average application" },
  { value: "$0", label: "Origination fees" },
  { value: "24–48 hrs", label: "Typical funding time" },
];

export const solutions: IconItem[] = [
  {
    icon: Car,
    title: "Auto Repair & Car Expenses",
    description:
      "Get back on the road quickly with fast financing for unexpected mechanic bills, transmission replacements, or collision repairs.",
  },
  {
    icon: HeartPulse,
    title: "Emergency Expenses",
    description:
      "Cover surprise medical bills, sudden travel needs, or urgent family matters without relying on high-interest credit cards.",
  },
  {
    icon: ShoppingBag,
    title: "Major Purchases",
    description:
      "Secure fixed-rate funding for essential appliances, home repairs, or significant life events without depleting your savings.",
  },
  {
    icon: Home,
    title: "Rent or Mortgage Payments",
    description:
      "Bridge temporary income gaps with a fast cash infusion to cover monthly housing costs, utilities, or relocation expenses on time.",
  },
];

export type ProcessStep = {
  id: string;
  number: string;
  title: string;
  description: string;
  substeps: string[];
};

export const processSteps: ProcessStep[] = [
  {
    id: "step-1",
    number: "01",
    title: "Loan & Personal Details",
    description:
      "Select your requested amount and provide basic information. Checking your options uses a soft inquiry with no impact to your credit score.",
    substeps: ["Personal information", "Employment status", "Income details"],
  },
  {
    id: "step-2",
    number: "02",
    title: "Secure Banking Verification",
    description:
      "Connect your bank account securely to verify income instantly, without the hassle of uploading traditional paperwork.",
    substeps: ["Instant encrypted link"],
  },
  {
    id: "step-3",
    number: "03",
    title: "Receive Funds",
    description:
      "Review your terms, sign digitally, and receive funds directly to your checking account. Funding is typically completed within 24 to 48 hours, though some cases may require additional processing time.",
    substeps: ["Direct deposit disbursement"],
  },
];

export const benefits: IconItem[] = [
  {
    icon: MapPin,
    title: "Nationwide Reach",
    description: `Serving responsible borrowers across the US from our ${siteConfig.contact.address.city}, ${siteConfig.contact.address.state} headquarters.`,
  },
  {
    icon: BadgeDollarSign,
    title: "Zero Hidden Fees",
    description:
      "We never charge unexpected origination fees or prepayment penalties.",
  },
  {
    icon: Timer,
    title: "5-Minute Application",
    description:
      "Complete your secure online application quickly from any mobile device or desktop computer.",
  },
  {
    icon: ShieldCheck,
    title: "Bank-Grade Security",
    description:
      "Protected with 256-bit encryption to keep your data safe throughout the entire process.",
  },
];

export type Faq = { question: string; answer: string; category: string };

export const faqs: Faq[] = [
  {
    category: "Applying",
    question: "What information do I need to apply?",
    answer:
      "Your legal name, contact info, current address, employment status, employer name, and monthly income details.",
  },
  {
    category: "Applying",
    question: "Will checking my rate affect my credit score?",
    answer:
      "No. Checking your rate uses a soft credit inquiry, which does not affect your credit score. A hard inquiry only occurs if you accept an offer and proceed with your loan.",
  },
  {
    category: "Applying",
    question: "Who is eligible for a loan?",
    answer:
      "Applicants must be at least 18 years old, a US citizen or permanent resident, have a valid checking account, and show a verifiable source of income. Availability varies by state.",
  },
  {
    category: "Verification",
    question: "How does banking verification work?",
    answer:
      "You securely link your checking account through an encrypted connection. This lets us verify income and account ownership instantly — no paperwork uploads required. We never store your banking login credentials.",
  },
  {
    category: "Verification",
    question: "Is my information secure?",
    answer:
      "Yes. All data is transmitted with 256-bit encryption and stored using industry-standard security controls. We never sell your personal information.",
  },
  {
    category: "Funding",
    question: "How fast will I receive my funds?",
    answer:
      "Once you sign your loan agreement, funds are typically deposited within 24 to 48 hours. Some applications may require additional verification, and bank processing times can vary.",
  },
  {
    category: "Funding",
    question: "How much can I borrow?",
    answer: `Loan amounts range from $${siteConfig.loan.minAmount.toLocaleString()} to $${siteConfig.loan.maxAmount.toLocaleString()}, depending on your eligibility, income, and state of residence.`,
  },
  {
    category: "Repayment",
    question: "Are there prepayment penalties?",
    answer:
      "No. You can pay off your loan early at any time without penalty, which may reduce the total interest you pay.",
  },
  {
    category: "Repayment",
    question: "How do I make payments?",
    answer:
      "Payments are automatically debited from your linked checking account on your scheduled due date. You can also contact support to arrange a one-time payment.",
  },
  {
    category: "Repayment",
    question: "What happens if I miss a payment?",
    answer:
      "Contact us as soon as possible. A late fee may apply as described in your loan agreement, and missed payments may be reported to credit bureaus. We'll work with you on available options.",
  },
];

export const companyValues: IconItem[] = [
  {
    icon: ShieldCheck,
    title: "Security first",
    description:
      "Encryption and strict access controls protect every application from start to finish.",
  },
  {
    icon: BadgeDollarSign,
    title: "Fair, clear terms",
    description:
      "Your APR, payment, and total cost are disclosed upfront before you sign anything.",
  },
  {
    icon: Timer,
    title: "Speed that matters",
    description:
      "A streamlined digital process means decisions in minutes and funding in as little as a day.",
  },
];

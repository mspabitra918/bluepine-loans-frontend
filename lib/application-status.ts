// Application status model shared by the track-loan page and the API routes.

export type ApplicationStatus =
  | "submitted"
  | "under_review"
  | "verification"
  | "approved"
  | "funded"
  | "declined"
  | "withdrawn";

/** What the status lookup returns: no SSN, bank or contact details. */
export type ApplicationSummary = {
  applicationId: string;
  firstName: string;
  amount: number;
  loanTerm: number;
  purpose: string;
  status: ApplicationStatus;
  /** ISO timestamps */
  submittedAt: string;
  updatedAt: string;
};

export const STATUS_INFO: Record<
  ApplicationStatus,
  { label: string; tone: "info" | "warn" | "success" | "neutral" | "danger"; message: string }
> = {
  submitted: {
    label: "Submitted",
    tone: "info",
    message:
      "We’ve received your application. A specialist will begin reviewing it shortly.",
  },
  under_review: {
    label: "Under review",
    tone: "info",
    message:
      "Our underwriting team is reviewing your application. Most reviews finish within one business day.",
  },
  verification: {
    label: "Verification needed",
    tone: "warn",
    message:
      "We need to confirm a few details. Check your email for a request from our team, or call us to finish verification.",
  },
  approved: {
    label: "Approved",
    tone: "success",
    message:
      "Good news: you’re approved. Review and sign your loan agreement from the link in your email to release funds.",
  },
  funded: {
    label: "Funded",
    tone: "success",
    message:
      "Your funds have been sent. Deposits usually arrive within 1–2 business days, depending on your bank.",
  },
  declined: {
    label: "Not approved",
    tone: "danger",
    message:
      "We weren’t able to approve this application. An adverse action notice explaining why has been sent to your email.",
  },
  withdrawn: {
    label: "Withdrawn",
    tone: "neutral",
    message: "This application was withdrawn and is no longer being processed.",
  },
};

/** The happy-path progression shown as a timeline. */
export const STATUS_TIMELINE: { status: ApplicationStatus; label: string }[] = [
  { status: "submitted", label: "Submitted" },
  { status: "under_review", label: "Under review" },
  { status: "verification", label: "Verification" },
  { status: "approved", label: "Approved" },
  { status: "funded", label: "Funded" },
];

/** Application IDs are numeric, e.g. 34343. */
export function normalizeApplicationId(raw: string) {
  return raw.trim().replace(/^#/, "");
}

export const APPLICATION_ID_PATTERN = /^\d{5,10}$/;

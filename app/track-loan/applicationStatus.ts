import {
  ApiError,
  getApplicationStatus,
  type ApplicationSummary,
} from "@/lib/api";

export type ApplicationStatusResult = ApplicationSummary;

export type StatusTone = "action" | "progress" | "success" | "declined";

export type StatusContent = {
  title: string;
  description: string;
  tone: StatusTone;
  /** Call-to-action shown with the status; href receives the application ID. */
  action?: { label: string; href: (applicationId: string) => string };
};

// Customer-facing copy for each backend status (APPLICATION_STATUSES in the
// backend's services/applicationService.ts).
export const statusContent: Record<string, StatusContent> = {
  bank_verification_pending: {
    title: "Pending Identity Verification",
    description:
      "We're waiting for you to verify your identity with your PAN so we can finish reviewing your application.",
    tone: "action",
    action: {
      label: "Verify your identity",
      href: (id) => `/verify-bank?applicationId=${encodeURIComponent(id)}`,
    },
  },
  bank_reverification: {
    title: "Identity Re-verification Required",
    description:
      "We weren't able to complete your identity verification. Please re-enter your PAN so we can finish reviewing your application.",
    tone: "action",
    action: {
      label: "Re-verify your identity",
      href: (id) =>
        `/reconnect-bank-verification?applicationId=${encodeURIComponent(id)}`,
    },
  },
  bank_verification_completed: {
    title: "Awaiting Live Underwriter Call",
    description:
      "Your identity is verified, and you need to schedule or complete your brief call with one of our live underwriter specialists.",
    tone: "progress",
  },
  request_a_call: {
    title: "Awaiting Live Underwriter Call",
    description:
      "Your identity is verified, and you need to schedule or complete your brief call with one of our live underwriter specialists.",
    tone: "progress",
  },
  funded: {
    title: "Loan Funded",
    description:
      "Congratulations — your loan has been funded and your transfer is on its way. Funds typically arrive within 24 to 48 hours, though some cases may require additional processing time.",
    tone: "success",
  },
  declined_pb: {
    title: "Application Declined",
    description:
      "After reviewing your application, we're unable to approve your loan request at this time. If you have questions about this decision, please contact our customer success team.",
    tone: "declined",
  },
  declined_hd: {
    title: "Application Declined",
    description:
      "After reviewing your application, we're unable to approve your loan request at this time. If you have questions about this decision, please contact our customer success team.",
    tone: "declined",
  },
};

const fallbackContent: StatusContent = {
  title: "Application Under Review",
  description:
    "Your application is being reviewed by our team. Check back soon or contact our customer success team for an update.",
  tone: "progress",
};

export function getStatusContent(status: string): StatusContent {
  return statusContent[status] ?? fallbackContent;
}

/** Stages listed on the Track Loan page, in the order borrowers move through them. */
export const trackingStages = [
  statusContent.bank_verification_pending,
  statusContent.bank_reverification,
  statusContent.bank_verification_completed,
  statusContent.funded,
];

/** Looks the application up through the shared API client in lib/api.ts. */
export async function lookupApplicationStatus(
  id: string,
  email: string,
): Promise<ApplicationStatusResult> {
  try {
    const { application } = await getApplicationStatus({ id, email });
    if (!application) throw new Error();
    return application;
  } catch (error) {
    throw new Error(
      error instanceof ApiError
        ? error.message
        : "We couldn't retrieve your application. Please try again.",
    );
  }
}

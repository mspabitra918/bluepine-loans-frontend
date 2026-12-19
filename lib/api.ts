// Browser-side API client for the public site. Calls same-origin Next route
// handlers, which proxy to the backend (or a demo store) server-side.

export type ApplicationSummary = {
  id: string;
  first_name: string;
  last_name?: string;
  email?: string;
  loan_amount: number;
  loan_purpose?: string;
  loan_term?: number;
  status: string;
  created_at: string;
  updated_at: string;
};

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** Looks up an application by its 5-digit ID and the email it was filed with. */
export async function getApplicationStatus({
  id,
  email,
}: {
  id: string;
  email: string;
}): Promise<{ application: ApplicationSummary | null }> {
  const qs = new URLSearchParams({ id, email });

  let res: Response;
  try {
    res = await fetch(`/api/application-status?${qs.toString()}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      0,
      "We couldn't reach our servers. Check your connection and try again.",
    );
  }

  const body = (await res.json().catch(() => null)) as {
    application?: ApplicationSummary;
    error?: string;
  } | null;

  if (!res.ok) {
    throw new ApiError(
      res.status,
      body?.error ??
        "We couldn't retrieve your application. Please try again.",
    );
  }

  return { application: body?.application ?? null };
}

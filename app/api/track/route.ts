import { APPLICATION_ID_PATTERN, normalizeApplicationId } from "@/lib/application-status";
import { findApplication } from "@/lib/server/applications";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// POST rather than GET so the email never ends up in URLs or access logs.
export async function POST(request: Request) {
  let body: { applicationId?: unknown; email?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const applicationId = normalizeApplicationId(String(body.applicationId ?? ""));
  const email = String(body.email ?? "").trim();

  if (!APPLICATION_ID_PATTERN.test(applicationId) || !EMAIL.test(email)) {
    return Response.json({ error: "Enter a valid application ID and email address." }, { status: 400 });
  }

  try {
    const application = await findApplication(applicationId, email);
    // Same message whether the ID is unknown or the email doesn't match,
    // so the endpoint can't be used to discover valid IDs.
    if (!application) {
      return Response.json(
        { error: "We couldn’t find an application with that ID and email. Check both and try again." },
        { status: 404 },
      );
    }
    return Response.json({ application });
  } catch (err) {
    console.error("[track]", err);
    return Response.json(
      { error: "We couldn’t check your status right now. Please try again shortly." },
      { status: 502 },
    );
  }
}

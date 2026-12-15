import { validateApplication, localToday } from "@/components/apply/validation";
import { createApplication, sanitizeApplication } from "@/lib/server/applications";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const data = sanitizeApplication(body);
  if (!data) return Response.json({ error: "Invalid application payload." }, { status: 400 });

  // The server clock is UTC; allow "yesterday" so US applicants aren't
  // rejected in the evening when UTC has already rolled over.
  const today = localToday(new Date(Date.now() - 86_400_000));
  const errors = validateApplication(data, { today });
  if (Object.keys(errors).length) {
    return Response.json({ error: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  try {
    const { applicationId } = await createApplication(data);
    return Response.json({ applicationId }, { status: 201 });
  } catch (err) {
    console.error("[apply/submit]", err);
    return Response.json(
      { error: "We couldn’t submit your application right now. Please try again in a few minutes." },
      { status: 502 },
    );
  }
}

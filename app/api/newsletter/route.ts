import { NextResponse } from "next/server";

/**
 * Newsletter signup for "Letters from Sonu".
 *
 * Brevo integration (placeholder until keys are added). Set these in
 * .env.local for development and in Vercel → Project → Settings →
 * Environment Variables for production:
 *
 *   BREVO_API_KEY             required: Brevo → SMTP & API → API keys
 *   BREVO_LIST_ID             required: numeric ID of your contact list
 *   BREVO_DOI_TEMPLATE_ID     optional: double opt-in template ID
 *   BREVO_DOI_REDIRECT_URL    optional: where people land after confirming
 *
 * Without BREVO_API_KEY and BREVO_LIST_ID the route runs in placeholder mode:
 * it validates the email and returns success without storing anything.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const BREVO_API = "https://api.brevo.com/v3";

type Body = { email?: unknown; company?: unknown; source?: unknown };

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: pretend it worked so bots learn nothing.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ message: "Thank you, you're on the list." });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);

  if (!apiKey || !Number.isInteger(listId) || listId <= 0) {
    console.info("[newsletter] Placeholder mode: Brevo keys not set. Signup not stored.");
    return NextResponse.json({
      message: "Thank you! (Newsletter is in preview mode: your email was not stored yet.)",
      placeholder: true,
    });
  }

  const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID);
  const useDoubleOptIn = Number.isInteger(templateId) && templateId > 0;
  const source = typeof body.source === "string" ? body.source.slice(0, 50) : "website";

  const endpoint = useDoubleOptIn
    ? `${BREVO_API}/contacts/doubleOptinConfirmation`
    : `${BREVO_API}/contacts`;

  const payload = useDoubleOptIn
    ? {
        email,
        includeListIds: [listId],
        templateId,
        redirectionUrl:
          process.env.BREVO_DOI_REDIRECT_URL ?? "https://sonudiaries.com/newsletter?confirmed=1",
        attributes: { SOURCE: source },
      }
    : { email, listIds: [listId], updateEnabled: true, attributes: { SOURCE: source } };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("[newsletter] Brevo error", res.status, detail);
      return NextResponse.json(
        { message: "Sorry, we couldn't subscribe you right now. Please try again later." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      message: useDoubleOptIn
        ? "Almost there! Check your inbox to confirm your subscription."
        : "Thank you, you're on the list.",
    });
  } catch (error) {
    console.error("[newsletter] Network error", error);
    return NextResponse.json(
      { message: "Sorry, we couldn't subscribe you right now. Please try again later." },
      { status: 502 },
    );
  }
}

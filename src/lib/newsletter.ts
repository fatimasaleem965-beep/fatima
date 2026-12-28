import "server-only";

type Outcome = "subscribed" | "not-configured";

async function post(url: string, headers: Record<string, string>, body: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`${new URL(url).host} replied ${res.status}: ${await res.text()}`);
}

/** Adds an address to whichever provider NEWSLETTER_PROVIDER names. */
export async function subscribe(email: string): Promise<Outcome> {
  const env = process.env;
  switch (env.NEWSLETTER_PROVIDER?.toLowerCase()) {
    case "resend": {
      if (!env.RESEND_API_KEY) return "not-configured";
      await post(
        "https://api.resend.com/contacts",
        { Authorization: `Bearer ${env.RESEND_API_KEY}` },
        { email, ...(env.RESEND_SEGMENT_ID && { segments: [{ id: env.RESEND_SEGMENT_ID }] }) },
      );
      return "subscribed";
    }
    case "kit":
    case "convertkit": {
      if (!env.KIT_API_KEY) return "not-configured";
      const auth = { "X-Kit-Api-Key": env.KIT_API_KEY };
      // Kit wants the subscriber to exist before they are added to a form.
      await post("https://api.kit.com/v4/subscribers", auth, { email_address: email });
      if (env.KIT_FORM_ID)
        await post(`https://api.kit.com/v4/forms/${env.KIT_FORM_ID}/subscribers`, auth, {
          email_address: email,
        });
      return "subscribed";
    }
    case "beehiiv": {
      if (!env.BEEHIIV_API_KEY || !env.BEEHIIV_PUBLICATION_ID) return "not-configured";
      await post(
        `https://api.beehiiv.com/v2/publications/${env.BEEHIIV_PUBLICATION_ID}/subscriptions`,
        { Authorization: `Bearer ${env.BEEHIIV_API_KEY}` },
        { email, reactivate_existing: false, send_welcome_email: true, utm_source: "website" },
      );
      return "subscribed";
    }
    default:
      return "not-configured";
  }
}

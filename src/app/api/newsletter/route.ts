import { type NextRequest, NextResponse } from "next/server";
import { isEmail } from "@/lib/email";
import { subscribe } from "@/lib/newsletter";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as {
    email?: unknown;
    website?: unknown;
  } | null;

  // "website" is hidden from people. Anything that fills it in is a bot, and is told it worked.
  if (typeof body?.website === "string" && body.website)
    return NextResponse.json({ status: "subscribed" });

  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!isEmail(email))
    return NextResponse.json(
      { error: "Enter an email address, like reader@example.com." },
      { status: 400 },
    );

  try {
    const outcome = await subscribe(email);
    if (outcome === "subscribed") return NextResponse.json({ status: "subscribed" });
    if (process.env.NODE_ENV === "development")
      return NextResponse.json({ status: "preview" });
    return NextResponse.json(
      { error: "The newsletter is not open for sign-ups yet. Your address was not saved." },
      { status: 503 },
    );
  } catch (error) {
    console.error("Newsletter sign-up failed:", error);
    return NextResponse.json(
      { error: "Your address could not be saved. Wait a minute and try again." },
      { status: 502 },
    );
  }
}

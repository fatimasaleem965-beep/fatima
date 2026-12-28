import { adClient } from "@/lib/ads";

export const dynamic = "force-static";

/** Tells ad buyers that AdSense may sell space here. Google asks every publisher to have this file. */
export function GET() {
  const publisher = adClient.replace(/^ca-/, "");
  return new Response(
    publisher ? `google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n` : "# No advertising partners yet.\n",
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}

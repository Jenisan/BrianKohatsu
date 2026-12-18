import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { GIGTOOLS_TAG } from "@/lib/gigtools";

/**
 * GigTools calls this (POST, with ?key=…) whenever Brian's shows change.
 * It clears the cached GigTools data so the next visit to any page renders the latest. The key must match
 * the GIGTOOLS_REFRESH_KEY environment variable; the full link is saved in GigTools under
 * Brian Kohatsu → Website widgets → Website refresh link.
 */
function authorized(req: Request) {
  const expected = process.env.GIGTOOLS_REFRESH_KEY;
  const given = new URL(req.url).searchParams.get("key") ?? "";
  if (!expected || given.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(given), Buffer.from(expected));
}

async function refresh(req: Request) {
  if (!authorized(req)) return Response.json({ ok: false }, { status: 401 });
  // expire: 0 means the next visitor gets fresh data, not the old copy
  revalidateTag(GIGTOOLS_TAG, { expire: 0 });
  return Response.json({ ok: true, refreshed: GIGTOOLS_TAG, at: new Date().toISOString() });
}

export const POST = refresh;
export const GET = refresh;

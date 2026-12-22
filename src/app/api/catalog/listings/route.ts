import { connection } from "next/server";
import { getNextPage, catalogResponse } from "@/lib/catalog";
import { parseHandlerParams } from "@/lib/catalog-query";

// Continuation pages for the properties list. Read-only; page one comes from
// the /properties render. Request-time only.
export async function GET(request: Request) {
  await connection();
  const parsed = parseHandlerParams(new URL(request.url).searchParams, "listings");
  if (!parsed.ok) return catalogResponse({ ok: false, error: "invalid", issues: parsed.issues });
  return catalogResponse(await getNextPage(parsed.filters, parsed.cursor!, request.signal));
}

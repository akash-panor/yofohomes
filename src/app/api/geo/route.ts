export function GET(request: Request) {
  const raw = request.headers.get("x-vercel-ip-city");
  let city: string | undefined;
  if (raw) {
    try {
      city = decodeURIComponent(raw);
    } catch {
      city = raw;
    }
  }
  return Response.json(city ? { city } : {}, {
    headers: { "Cache-Control": "private, no-store" },
  });
}

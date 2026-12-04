import type { NextRequest } from "next/server";

// Public train search proxy — forwards from/to/date to the backend.
const BACKEND_URL = process.env.API_BASE_URL ?? "http://localhost:5000";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.toString();
  const response = await fetch(`${BACKEND_URL}/api/trains/public${query ? `?${query}` : ""}`);
  return new Response(await response.text(), {
    status: response.status,
    headers: { "Content-Type": "application/json" },
  });
}

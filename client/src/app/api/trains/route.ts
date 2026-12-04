import type { NextRequest } from "next/server";

// Server-side proxy: the browser only calls the relative /api/trains URL.
const BACKEND_URL = process.env.API_BASE_URL ?? "http://localhost:5000";

async function forward(request: NextRequest, method: "GET" | "POST") {
  const headers: Record<string, string> = { "Content-Type": "application/json" };

  // Pass the signed-in session (or a Bearer token) to the backend.
  const cookie = request.headers.get("cookie");
  const authorization = request.headers.get("authorization");
  if (cookie) headers.cookie = cookie;
  if (authorization) headers.authorization = authorization;

  const response = await fetch(`${BACKEND_URL}/api/trains`, {
    method,
    headers,
    body: method === "POST" ? await request.text() : undefined,
  });

  return new Response(await response.text(), {
    status: response.status,
    headers: { "Content-Type": "application/json" },
  });
}

export const GET = (request: NextRequest) => forward(request, "GET");
export const POST = (request: NextRequest) => forward(request, "POST");

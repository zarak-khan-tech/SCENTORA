import { NextResponse } from "next/server";

// Phase 1 placeholder for the Next.js 16 proxy convention (renamed from
// middleware.ts; Node.js runtime by default). The full session-refresh
// implementation specified in ARCHITECTURE.md §3 (v2.6) — @supabase/ssr
// updateSession(), /admin UX guard, redirect preserving refreshed cookies
// and cache headers — is wired in Phase 2, once the Supabase project and
// env vars exist. Phase 1 runs on mock data with no Supabase calls, so the
// proxy passes every request through unchanged.
export function proxy() {
  return NextResponse.next();
}

// Excludes only static assets — deliberately NOT /api/* and NOT Server
// Action routes, so the Phase 2 session refresh and /admin UX guard cover
// every dynamic route (Next.js skips Server Functions on matcher-excluded
// paths). A proxy is never an authorization boundary: every Server Action
// authorizes the current user independently (PRD §22).
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map)$).*)",
  ],
};

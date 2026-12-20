import { NextResponse, type NextRequest } from "next/server";

// NextAuth v4 uses different cookie names over HTTP vs HTTPS.
const SESSION_COOKIES = [
  "__Secure-next-auth.session-token",
  "next-auth.session-token",
];

// Optimistic UX gate only: redirects when no session cookie is present.
// Real authorization is enforced in app/(admin)/layout.tsx and every server action.
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === "/admin/login" || pathname.startsWith("/admin/login/")) {
    return NextResponse.next();
  }

  const hasSessionCookie = SESSION_COOKIES.some((name) =>
    Boolean(req.cookies.get(name)?.value)
  );

  if (!hasSessionCookie) {
    const loginUrl = new URL("/admin/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};

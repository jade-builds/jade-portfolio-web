import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);
  const callbackUrl = `${request.nextUrl.pathname}${request.nextUrl.search}`;
  const isSafeCallback =
    callbackUrl.startsWith("/") &&
    !callbackUrl.startsWith("//") &&
    !callbackUrl.startsWith("/\\") &&
    !callbackUrl.startsWith("/sign-in");

  if (!sessionCookie) {
    const signInUrl = new URL("/sign-in", request.url);
    if (isSafeCallback) {
      signInUrl.searchParams.set("callbackUrl", callbackUrl);
    }
    return NextResponse.redirect(signInUrl);
  }

  const requestHeaders = new Headers(request.headers);
  if (isSafeCallback) {
    requestHeaders.set("x-workspace-callback-url", callbackUrl);
  } else {
    requestHeaders.delete("x-workspace-callback-url");
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/workspace/:path*"],
};

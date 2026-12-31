import { NextResponse, type NextRequest } from "next/server";

const blockedPrefixes = [
  "/login",
  "/dashboard",
  "/candidate-dashboard",
  "/team-lead-dashboard",
  "/interview-dashboard",
  "/trainer-dashboard",
];

function isBlockedPath(pathname: string) {
  return blockedPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function middleware(request: NextRequest) {
  if (isBlockedPath(request.nextUrl.pathname)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};

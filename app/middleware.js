import { NextResponse } from "next/server";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  const isDashboard = pathname.startsWith("/dashboard");
  if (!isDashboard) return NextResponse.next();

  const authed = request.cookies.get("lexledger_authed")?.value;
  const role = request.cookies.get("lexledger_role")?.value;

  if (authed !== "1") {
    const url = new URL("/login", request.url);
    return NextResponse.redirect(url);
  }

  if (pathname.startsWith("/dashboard/client") && role !== "client") {
    const url = new URL("/dashboard/portal", request.url);
    return NextResponse.redirect(url);
  }

  if (pathname.startsWith("/dashboard/portal") && role === "client") {
    const url = new URL("/dashboard/client", request.url);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
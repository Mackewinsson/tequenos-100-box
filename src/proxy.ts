import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { isBasicAuthAuthorized, unauthorizedResponse } from "@/lib/admin-auth";

export function proxy(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (!isBasicAuthAuthorized(authHeader)) {
    return unauthorizedResponse();
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};

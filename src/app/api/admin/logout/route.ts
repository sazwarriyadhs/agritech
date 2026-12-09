import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/partnership-admin";

export async function POST(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/admin/login", request.url), 303);
  response.cookies.set(ADMIN_COOKIE, "", {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "strict", path: "/admin", maxAge: 0,
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}

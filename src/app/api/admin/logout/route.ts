import { NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/partnership-admin";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, "", {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "strict", path: "/admin", maxAge: 0,
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}

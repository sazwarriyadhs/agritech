import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { ADMIN_COOKIE, createAdminSession } from "@/lib/partnership-admin";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const expectedOrigin = process.env.SITE_URL || "https://agritech.nusadhipa.shop";
  try {
    if (!origin || new URL(origin).origin !== new URL(expectedOrigin).origin) {
      return NextResponse.json({ error: "Origin not allowed." }, { status: 403 });
    }
  } catch { return NextResponse.json({ error: "Invalid origin." }, { status: 403 }); }

  let body: { password?: unknown };
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  const expected = process.env.PARTNERSHIP_ADMIN_PASSWORD;
  if (!expected || typeof body.password !== "string" || body.password.length > 512) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }
  const supplied = Buffer.from(body.password);
  const target = Buffer.from(expected);
  const valid = supplied.length === target.length && timingSafeEqual(supplied, target);
  if (!valid) return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });

  try {
    const session = createAdminSession();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_COOKIE, session.value, {
      httpOnly: true, secure: process.env.NODE_ENV === "production",
      sameSite: "strict", path: "/admin", maxAge: session.maxAge,
    });
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch {
    return NextResponse.json({ error: "Admin authentication is not configured." }, { status: 503 });
  }
}

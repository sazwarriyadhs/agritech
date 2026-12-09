import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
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

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const rateSecret = process.env.PARTNERSHIP_RATE_LIMIT_SECRET;
  if (!supabaseUrl || !serviceKey || !rateSecret) {
    return NextResponse.json({ error: "Admin security is not configured." }, { status: 503 });
  }
  const forwarded = request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-forwarded-for") || "";
  const ip = forwarded.split(",")[0]?.trim() || "unknown";
  const ipHash = createHmac("sha256", rateSecret).update("admin:" + ip).digest("hex");
  const rateResponse = await fetch(`${supabaseUrl}/rest/v1/rpc/check_partnership_rate_limit`, {
    method: "POST",
    headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ p_ip_hash: ipHash }),
    cache: "no-store",
  });
  if (!rateResponse.ok) return NextResponse.json({ error: "Authentication temporarily unavailable." }, { status: 503 });
  if (await rateResponse.json() !== true) return NextResponse.json({ error: "Too many login attempts. Try again later." }, { status: 429 });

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

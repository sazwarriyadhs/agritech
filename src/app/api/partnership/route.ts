import { createHmac } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowedTypes = new Set([
  "strategic_partnership", "government_institutional", "agri_livestock_technology",
  "ai_iot_digital", "research_development", "investment_business",
  "technology_procurement", "other",
]);
const allowedSectors = new Set([
  "agriculture", "livestock_poultry", "fisheries_aquaculture",
  "supply_chain_agribusiness", "ai_data_analytics", "iot_smart_farming",
  "research_education", "cross_sector",
]);
const allowedBudgets = new Set([
  "", "not_determined", "under_50m_idr", "50_100m_idr", "100_500m_idr",
  "500m_1b_idr", "over_1b_idr", "scope_dependent",
]);
const allowedTimelines = new Set([
  "immediately", "1_3_months", "3_6_months", "6_12_months", "over_12_months", "exploratory",
]);
const allowedPreferences = new Set(["Email", "WhatsApp", "Phone", "Online meeting"]);

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max);
}
function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char] ?? char);
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const allowedOrigins = [
    process.env.SITE_URL || "https://agritech.nusadhipa.shop",
    "https://agritech.nusadhipa.shop",
  ].map((value) => {
    try { return new URL(value).origin; } catch { return ""; }
  });
  if (!origin || !allowedOrigins.includes(origin)) return jsonError("Origin not allowed.", 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return jsonError("JSON required.", 415);

  const raw = await request.text();
  if (raw.length > 12000) return jsonError("Request too large.", 413);
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return jsonError("Invalid request body.", 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonError("Invalid request body.", 400);
  }

  // Honeypot: respond successfully without storing bot submissions.
  if (clean(body.website, 120)) {
    return NextResponse.json({ ok: true, emailSent: true }, { status: 200 });
  }

  const inquiry = {
    full_name: clean(body.fullName, 120),
    job_title: clean(body.role, 100),
    organization: clean(body.organization, 160),
    email: clean(body.email, 254).toLowerCase(),
    phone: clean(body.phone, 32),
    country: clean(body.country, 80),
    city: clean(body.city, 80),
    collaboration_type: clean(body.collaborationType, 48),
    sector: clean(body.sector, 48),
    project_name: clean(body.projectName, 160),
    message: clean(body.message, 3000),
    budget_range: clean(body.budget, 32),
    timeline: clean(body.timeline, 32),
    contact_preference: clean(body.contactPreference, 32),
    consent: body.consent === true,
    source: "website_contact_form",
  };

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inquiry.email);
  const phoneValid = /^[+()\d.\-\s]{7,32}$/.test(inquiry.phone);
  if (
    inquiry.full_name.length < 2 || inquiry.organization.length < 2 ||
    !emailValid || !phoneValid || inquiry.country.length < 2 ||
    !allowedTypes.has(inquiry.collaboration_type) ||
    !allowedSectors.has(inquiry.sector) ||
    !allowedBudgets.has(inquiry.budget_range) ||
    !allowedTimelines.has(inquiry.timeline) ||
    !allowedPreferences.has(inquiry.contact_preference) ||
    inquiry.message.length < 20 || !inquiry.consent
  ) return jsonError("Please check the required fields.", 422);

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const rateSecret = process.env.PARTNERSHIP_RATE_LIMIT_SECRET;
  if (!supabaseUrl || !serviceKey || !rateSecret) {
    console.error("Partnership endpoint is missing Supabase or rate-limit environment variables.");
    return jsonError("The inquiry service is temporarily unavailable.", 503);
  }

  const forwarded = request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-forwarded-for") || "";
  const ip = forwarded.split(",")[0]?.trim() || "unknown";
  const ipHash = createHmac("sha256", rateSecret).update(ip).digest("hex");

  try {
    const rateResponse = await fetch(\`\${supabaseUrl}/rest/v1/rpc/check_partnership_rate_limit\`, {
      method: "POST",
      headers: { apikey: serviceKey, Authorization: \`Bearer \${serviceKey}\`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_ip_hash: ipHash }),
      cache: "no-store",
    });
    if (!rateResponse.ok) throw new Error("Rate limit check failed");
    const rate = await rateResponse.json();
    if (rate !== true) return jsonError("Too many submissions. Please try again later.", 429);

    const insertResponse = await fetch(\`\${supabaseUrl}/rest/v1/partnership_inquiries\`, {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: \`Bearer \${serviceKey}\`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(inquiry),
      cache: "no-store",
    });
    if (!insertResponse.ok) {
      const details = await insertResponse.text();
      console.error("Partnership database insert failed:", details.slice(0, 500));
      throw new Error("Database insert failed");
    }
    const inserted = await insertResponse.json();
    const recordId = Array.isArray(inserted) ? inserted[0]?.id : undefined;

    let emailSent = false;
    const resendKey = process.env.RESEND_API_KEY;
    const notifyTo = process.env.PARTNERSHIP_NOTIFY_EMAIL || "info@nusadhipa.shop";
    const from = process.env.RESEND_FROM_EMAIL;
    if (resendKey && from) {
      const rows = Object.entries(inquiry)
        .filter(([key]) => key !== "consent" && key !== "source")
        .map(([key, value]) => \`<tr><th align="left" style="padding:8px;border-bottom:1px solid #e5e7eb">\${escapeHtml(key.replaceAll("_", " "))}</th><td style="padding:8px;border-bottom:1px solid #e5e7eb">\${escapeHtml(String(value || "—"))}</td></tr>\`)
        .join("");
      try {
        const mailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: \`Bearer \${resendKey}\`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from,
            to: [notifyTo],
            reply_to: inquiry.email,
            subject: \`New NUSA DHIPA partnership inquiry — \${inquiry.organization}\`,
            html: \`<div style="font-family:Arial,sans-serif;color:#17351f"><h2>New Partnership Inquiry</h2><p>Received from agritech.nusadhipa.shop. Record: \${escapeHtml(String(recordId || "saved"))}</p><table style="border-collapse:collapse;width:100%">\${rows}</table><p>Review and follow up with the contact directly.</p></div>\`,
          }),
          cache: "no-store",
        });
        emailSent = mailResponse.ok;
        if (!mailResponse.ok) console.error("Partnership email notification failed:", (await mailResponse.text()).slice(0, 500));
      } catch (mailError) {
        console.error("Partnership email notification request failed:", mailError);
      }
    } else {
      console.warn("Partnership email notification is not configured; inquiry was stored.");
    }

    return NextResponse.json({ ok: true, emailSent }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Partnership submission failed:", error);
    return jsonError("The inquiry could not be processed. Please try again later.", 503);
  }
}

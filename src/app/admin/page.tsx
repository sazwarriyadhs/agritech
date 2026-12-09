import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/partnership-admin";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Partnership Leads | NUSA DHIPA",
  robots: { index: false, follow: false },
};

type Inquiry = {
  id: string; created_at: string; full_name: string; job_title: string;
  organization: string; email: string; phone: string; country: string; city: string;
  collaboration_type: string; sector: string; project_name: string; message: string;
  budget_range: string; timeline: string; contact_preference: string;
  status: string; internal_notes: string;
};

async function getInquiries(): Promise<Inquiry[]> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase server configuration is missing.");
  const response = await fetch(
    \`\${url}/rest/v1/partnership_inquiries?select=*&order=created_at.desc&limit=100\`,
    { headers: { apikey: key, Authorization: \`Bearer \${key}\` }, cache: "no-store" },
  );
  if (!response.ok) throw new Error("Could not load partnership inquiries.");
  return response.json() as Promise<Inquiry[]>;
}

export default async function PartnershipAdminPage() {
  const cookieStore = await cookies();
  if (!verifyAdminSession(cookieStore.get(ADMIN_COOKIE)?.value)) redirect("/admin/login");
  let inquiries: Inquiry[] = [];
  let loadError = "";
  try { inquiries = await getInquiries(); }
  catch { loadError = "Data belum dapat dimuat. Periksa konfigurasi Supabase dan migrasi database."; }

  return (
    <main className="admin-dashboard">
      <header className="admin-dashboard-header">
        <div><span className="admin-eyebrow">NUSA DHIPA · INTERNAL CRM</span><h1>Partnership Leads</h1><p>Website inquiries · Latest 100 submissions</p></div>
        <form action="/api/admin/logout" method="post"><button type="submit">Sign out</button></form>
      </header>
      <section className="admin-summary">
        <div><span>Total visible leads</span><strong>{inquiries.length}</strong></div>
        <div><span>New inquiries</span><strong>{inquiries.filter((item) => item.status === "new").length}</strong></div>
      </section>
      {loadError ? <p className="admin-error">{loadError}</p> : inquiries.length === 0 ? (
        <div className="admin-empty">No partnership inquiries have been received yet.</div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Received</th><th>Contact</th><th>Organization</th><th>Opportunity</th><th>Details</th><th>Status</th></tr></thead>
            <tbody>{inquiries.map((item) => (
              <tr key={item.id}>
                <td>{new Date(item.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" })}</td>
                <td><strong>{item.full_name}</strong><br />{item.job_title}<br /><a href={\`mailto:\${item.email}\`}>{item.email}</a><br /><a href={\`tel:\${item.phone}\`}>{item.phone}</a><br />{item.city}, {item.country}</td>
                <td>{item.organization}</td>
                <td><strong>{item.collaboration_type.replaceAll("_", " ")}</strong><br />{item.sector.replaceAll("_", " ")}<br />{item.project_name}</td>
                <td className="admin-message">{item.message}<br /><small>Budget: {item.budget_range || "—"} · Timeline: {item.timeline} · Contact: {item.contact_preference}</small></td>
                <td><span className={\`admin-status status-\${item.status}\`}>{item.status}</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      <footer className="admin-footer"><a href="/">← NUSA DHIPA website</a><span>Private business inquiry records · Handle responsibly</span></footer>
    </main>
  );
}

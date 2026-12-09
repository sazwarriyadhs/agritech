import type { Metadata } from "next";
import { AdminLoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Partnership Leads Login | NUSA DHIPA",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="admin-shell">
      <section className="admin-login-card">
        <span className="admin-eyebrow">NUSA DHIPA · INTERNAL</span>
        <h1>Partnership Leads</h1>
        <p>Sign in to review partnership inquiries submitted through the website.</p>
        <AdminLoginForm />
        <a href="/">← Back to website</a>
      </section>
    </main>
  );
}

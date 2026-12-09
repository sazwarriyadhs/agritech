import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "nd_partnership_admin";
const SESSION_SECONDS = 8 * 60 * 60;

function signature(expires: string) {
  const secret = process.env.PARTNERSHIP_ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("Admin session secret is not configured.");
  return createHmac("sha256", secret).update(expires).digest("hex");
}
export function createAdminSession() {
  const expires = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  return { value: \`\${expires}.\${signature(expires)}\`, maxAge: SESSION_SECONDS };
}
export function verifyAdminSession(value?: string) {
  if (!value) return false;
  const [expires, supplied] = value.split(".");
  if (!expires || !supplied || !/^\\d+$/.test(expires)) return false;
  if (Number(expires) < Math.floor(Date.now() / 1000)) return false;
  try {
    const expected = signature(expires);
    const a = Buffer.from(supplied, "hex");
    const b = Buffer.from(expected, "hex");
    return a.length === b.length && timingSafeEqual(a, b);
  } catch { return false; }
}

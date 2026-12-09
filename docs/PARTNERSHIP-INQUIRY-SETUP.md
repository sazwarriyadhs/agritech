# NUSA DHIPA Partnership Inquiry

## Included
- Multilingual partnership form (id, en, zh, fr, ar) embedded in the homepage contact section.
- Server-side validation, origin check, payload size limit, honeypot, and database-backed limit of 5 submissions per IP hash per hour.
- Supabase storage with RLS enabled and no public/anonymous policies.
- Resend email notification to info@nusadhipa.shop.
- Private password-protected leads dashboard at /admin.

## 1. Supabase
1. Create or select a Supabase project dedicated to NUSA DHIPA.
2. Open SQL Editor and run `supabase/migrations/202612090001_partnership_inquiries.sql`.
3. Copy the Project URL and service_role secret key from Project Settings → API.
4. Never use the service role key in a NEXT_PUBLIC_ variable or browser code.

## 2. Resend
1. Create a Resend account and verify the sending domain nusadhipa.shop.
2. Create an API key.
3. Use a sender address on the verified domain, e.g. `NUSA DHIPA <partnership@nusadhipa.shop>`.

## 3. Vercel environment variables
Set these for Production (and Preview only if you want to test there):
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `PARTNERSHIP_RATE_LIMIT_SECRET` — long random secret, at least 32 random bytes.
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `PARTNERSHIP_NOTIFY_EMAIL=info@nusadhipa.shop`
- `SITE_URL=https://agritech.nusadhipa.shop`
- `PARTNERSHIP_ADMIN_PASSWORD` — unique strong password.
- `PARTNERSHIP_ADMIN_SESSION_SECRET` — separate long random secret.

Generate secrets locally with PowerShell:
`[Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(48))`

Do not commit real secrets. `.env.example` contains placeholders only.

## 4. Deploy
After the SQL migration is applied and Vercel environment variables are saved, merge the feature branch to main or deploy the branch preview. Redeploy after changing Vercel environment variables.

## 5. Verify
- Submit a test inquiry and confirm the success state.
- Confirm a row appears in Supabase table `partnership_inquiries`.
- Confirm notification arrives at info@nusadhipa.shop.
- Visit `/admin`, sign in, and confirm the inquiry is visible.
- Confirm `/admin` redirects to `/admin/login` when signed out.

## Data handling
The form collects professional contact and project information for responding to collaboration inquiries. Restrict dashboard access, use strong secrets, and retain/delete records according to the company's privacy and retention practices.

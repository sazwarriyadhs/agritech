# NUSA DHIPA YouTube Media Center

## Scope

The first integration phase displays the latest public uploads from the NUSA DHIPA YouTube channel at:

- Website page: `/media`
- JSON endpoint: `/api/youtube/videos`
- Channel ID: `UCGLM6kqcrZ-qqS0iHFLC2IA`

The server retrieves the channel's uploads playlist with YouTube Data API v3, then loads public video metadata and statistics. Results are cached for one hour.

## Google Cloud setup

1. Open https://console.cloud.google.com/ and select or create a project for NUSA DHIPA.
2. Enable **YouTube Data API v3** in APIs & Services → Library.
3. Create an API key in APIs & Services → Credentials.
4. Restrict the API key to YouTube Data API v3. Apply server-side IP restrictions only if the production egress IP is stable; otherwise use API restrictions and keep the key server-only.
5. Add the key to Vercel as `YOUTUBE_API_KEY` for Production and Preview as needed.
6. Set `YOUTUBE_CHANNEL_ID=UCGLM6kqcrZ-qqS0iHFLC2IA`.

Never use a `NEXT_PUBLIC_` prefix for the API key. Never commit the key to Git.

## Environment variables

```env
YOUTUBE_API_KEY=your_google_cloud_api_key
YOUTUBE_CHANNEL_ID=UCGLM6kqcrZ-qqS0iHFLC2IA
```

## Verify after deployment

- Open `https://agritech.nusadhipa.shop/media`.
- Open `https://agritech.nusadhipa.shop/api/youtube/videos`.
- Confirm the response contains `configured: true` and a `videos` array.
- Confirm thumbnails and YouTube watch links work.

A missing API key produces an explicit setup state on the Media Center page. API errors are logged server-side and returned without exposing credentials.

## Analytics phase (separate authorization)

Channel analytics are not available through an API key. To display private channel analytics, create a Google OAuth 2.0 Web application client and obtain owner consent with the least-privilege scopes. The YouTube Analytics API requires OAuth 2.0; do not use a service account for a normal channel-owner account. Keep client secret and refresh token server-side. This phase is intentionally separate from public video listing.

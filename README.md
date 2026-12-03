
# ONE POST

### One Upload. Multiple Platforms.

ONE POST is a full-stack social media management platform designed to help users manage and publish content across supported social media platforms from one dashboard.

## Planned Features

- Image Upload
- Video Upload
- Image and Video Gallery
- Multi-Platform Selection
- TikTok Integration
- Instagram Integration
- YouTube Integration
- Facebook Integration
- LinkedIn Integration
- Caption and Hashtag Editor
- Publish Now
- Schedule Posts
- Posting History
- Login and Signup
- User Dashboard
- Admin Dashboard
- Free, Pro and Business Plans
- Mobile Responsive Design
- Google SEO and Search Console Setup

## Planned Technology Stack

- Frontend: Next.js
- Backend: Next.js API Routes
- Database: Supabase
- Authentication: Supabase Auth
- File Storage: Supabase Storage
- Hosting: Free-tier hosting services where available

## Platform Integrations

ONE POST will use official social media APIs and OAuth authentication.

Publishing will be enabled only for platforms where the required API access, permissions and account authorization are available.

## Security

- Secure user authentication
- Protected API credentials
- Server-side authorization
- User data protection
- Secure file handling

## Project Goals

Build a real, reliable and mobile-friendly social media publishing platform.

No fake publishing features or non-functional buttons.

## Project Status

- [x] GitHub Repository Created
- [ ] Project Setup
- [ ] Frontend Development
- [ ] Backend Development
- [ ] Database Integration
- [ ] Image and Video Upload
- [ ] Social Media API Integration
- [ ] Scheduling System
- [ ] Payment and Subscription System
- [ ] Testing
- [ ] Deployment
- [ ] SEO Setup

## Important Note

Free-tier services may have usage limits. Actual publishing availability depends on each social media platform's API policies and permissions.

---

**ONE POST — One Upload. Multiple Platforms.**

## Supabase setup (required for real accounts and cloud gallery)

The application code supports Supabase email/password authentication, Google OAuth, and a private cloud media bucket. These features stay disabled until you configure your own Supabase project.

1. Create a Supabase project and copy its Project URL and publishable/anon key.
2. In Vercel → Project → Settings → Environment Variables, add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY. Add them to Preview and Production, then redeploy. Never put a service-role key in a NEXT_PUBLIC variable or in browser code.
3. In Supabase → SQL Editor, run the SQL in supabase/storage-setup.sql.
4. In Supabase → Authentication → URL Configuration, add the deployed site URL and redirect URL https://one-post-zeta.vercel.app/** to the allowed redirect URLs.
5. In Supabase → Authentication → Providers → Google, enable Google and enter the OAuth Client ID and Client Secret from a Google Cloud OAuth web application. Add the callback URL shown by Supabase to the Google Cloud OAuth client's authorized redirect URIs. Keep the Google client secret private.
6. After Vercel redeploys, test email signup, email confirmation, login, Google login, and a media upload using a test account.

Cloud gallery files are stored in a private bucket under each authenticated user's ID. Storage policies restrict users to their own folder. The gallery uses local browser storage only when Supabase environment variables are absent; that fallback is not cloud storage.

Important: this configures authentication and private media storage only. It does not yet connect official social platform publishing APIs, subscription payments, or a protected server-side dashboard. Do not describe those features as live until separately implemented and tested.

## Meta account connection (Facebook, Instagram and Threads)

The Meta OAuth foundation is now included on `main`. It adds a signed, short-lived OAuth state, server-side code exchange, encrypted token storage, and a connection settings page at `/connections`. It still requires the server environment variables and the SQL setup below, plus Meta app configuration and review.

### Server environment variables

Add these to the hosting provider's server environment (Production, Preview, and Development as appropriate). Never add secrets with a `NEXT_PUBLIC_` prefix and never commit real values:

- `META_APP_ID` — Facebook Login / Instagram app ID
- `META_APP_SECRET` — Facebook Login / Instagram app secret
- `THREADS_APP_ID` — Threads App ID from the Threads app settings
- `THREADS_APP_SECRET` — Threads App Secret
- `META_REDIRECT_URI` — exactly `https://YOUR_DOMAIN/api/meta/callback`
- `META_GRAPH_VERSION` — currently defaults to `v27.0`
- `META_TOKEN_ENCRYPTION_KEY` — 32 random bytes encoded as 64 hexadecimal characters
- `SUPABASE_SERVICE_ROLE_KEY` — server-only; never expose it to browser code
- `NEXT_PUBLIC_APP_URL` — canonical deployed site origin

Use the dedicated Threads App ID and Threads App Secret for Threads OAuth. Do not substitute the Facebook Login credentials for the Threads-specific credentials.

The existing public Supabase variables are also required:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Database setup

Run `supabase/meta-connections.sql` in the Supabase SQL Editor. The table has Row Level Security enabled and intentionally has no browser policies. Server routes validate the user's Supabase access token before using the server-only service-role key. Meta access tokens are encrypted before they are stored.

### Meta app setup

Create/configure a Meta app with the required Facebook Login, Instagram and Threads products. Register the exact callback URL above in each applicable OAuth product's valid redirect URI settings. Add only the permissions needed for the supported features and follow Meta's testing, review and account eligibility requirements. Facebook/Instagram and Threads use separate authorization flows even though they can be configured under one Meta app.

### Current scope and limitations

This stage connects and securely stores account authorization only. It does not yet publish posts, discover Facebook Pages or Instagram accounts, or implement Threads publishing. Those features need separate platform-specific API work and approved permissions. Do not mark a platform as publishing-ready until a real end-to-end test succeeds. A developer app and its permissions must be created and approved by an eligible account owner; do not bypass platform age or eligibility requirements.


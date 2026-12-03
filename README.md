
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

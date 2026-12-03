import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createTikTokOAuthState, TIKTOK_STATE_COOKIE } from "../../../../lib/meta/security";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const clientKey = process.env.TIKTOK_CLIENT_KEY;
    const redirectUri = process.env.TIKTOK_REDIRECT_URI;
    if (!url || !anonKey || !clientKey || !redirectUri || !process.env.TIKTOK_CLIENT_SECRET) {
      return NextResponse.json({ error: "TikTok connection is not configured on the server yet." }, { status: 503 });
    }

    const authorization = request.headers.get("authorization") || "";
    const accessToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
    if (!accessToken) return NextResponse.json({ error: "Please sign in first." }, { status: 401 });

    const supabase = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (error || !user) return NextResponse.json({ error: "Your session has expired. Please sign in again." }, { status: 401 });

    const state = createTikTokOAuthState({ userId: user.id, provider: "tiktok", exp: Date.now() + 10 * 60 * 1000 });
    const authorizeUrl = new URL("https://www.tiktok.com/v2/auth/authorize/");
    authorizeUrl.searchParams.set("client_key", clientKey);
    authorizeUrl.searchParams.set("response_type", "code");
    authorizeUrl.searchParams.set("scope", "user.info.basic,video.publish,video.upload");
    authorizeUrl.searchParams.set("redirect_uri", redirectUri);
    authorizeUrl.searchParams.set("state", state);

    const response = NextResponse.json({ url: authorizeUrl.toString() });
    response.cookies.set(TIKTOK_STATE_COOKIE, state, {
      httpOnly: true, secure: process.env.NODE_ENV === "production",
      sameSite: "lax", path: "/api/tiktok/callback", maxAge: 600,
    });
    return response;
  } catch (error) {
    return NextResponse.json({ error: error.message || "Could not start TikTok authorization." }, { status: 500 });
  }
}

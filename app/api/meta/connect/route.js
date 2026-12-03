import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createOAuthState, META_STATE_COOKIE } from "../../../../lib/meta/security";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const { provider } = await request.json();
    if (!["facebook", "threads"].includes(provider)) {
      return NextResponse.json({ error: "Unsupported Meta connection." }, { status: 400 });
    }
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const appId = provider === "threads" ? process.env.THREADS_APP_ID : process.env.META_APP_ID;
    const appSecret = provider === "threads" ? process.env.THREADS_APP_SECRET : process.env.META_APP_SECRET;
    const redirectUri = process.env.META_REDIRECT_URI;
    if (!url || !anonKey || !appId || !redirectUri || !appSecret) {
      return NextResponse.json({ error: "Meta connection is not configured on the server yet." }, { status: 503 });
    }
    const authorization = request.headers.get("authorization") || "";
    const accessToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
    if (!accessToken) return NextResponse.json({ error: "Please sign in first." }, { status: 401 });

    const supabase = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (error || !user) return NextResponse.json({ error: "Your session has expired. Please sign in again." }, { status: 401 });

    const state = createOAuthState({ userId: user.id, provider, exp: Date.now() + 10 * 60 * 1000 });
    const version = process.env.META_GRAPH_VERSION || "v27.0";
    const authorizationUrl = provider === "facebook"
      ? new URL("https://www.facebook.com/" + version + "/dialog/oauth")
      : new URL("https://threads.net/oauth/authorize");

    authorizationUrl.searchParams.set("client_id", appId);
    authorizationUrl.searchParams.set("redirect_uri", redirectUri);
    authorizationUrl.searchParams.set("state", state);
    authorizationUrl.searchParams.set("response_type", "code");
    authorizationUrl.searchParams.set("scope", provider === "facebook"
      ? "pages_show_list,pages_read_engagement,pages_manage_posts,instagram_basic,instagram_content_publish"
      : "threads_basic,threads_content_publish");

    const response = NextResponse.json({ url: authorizationUrl.toString() });
    response.cookies.set(META_STATE_COOKIE, state, {
      httpOnly: true, secure: process.env.NODE_ENV === "production",
      sameSite: "lax", path: "/api/meta/callback", maxAge: 600,
    });
    return response;
  } catch (error) {
    return NextResponse.json({ error: error.message || "Could not start Meta authorization." }, { status: 500 });
  }
}

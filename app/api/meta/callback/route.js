import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { encryptMetaToken, META_STATE_COOKIE, verifyOAuthState } from "../../../../lib/meta/security";

export const runtime = "nodejs";

function finish(request, status) {
  const base = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
  const response = NextResponse.redirect(new URL("/connections?meta=" + encodeURIComponent(status), base));
  response.cookies.set(META_STATE_COOKIE, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/api/meta/callback", maxAge: 0 });
  return response;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get("error")) return finish(request, "cancelled");
  const code = searchParams.get("code");
  const cookieState = request.cookies.get(META_STATE_COOKIE)?.value;
  const state = verifyOAuthState(cookieState);
  if (!code || !state || searchParams.get("state") !== cookieState) return finish(request, "invalid_state");

  const appId = state.provider === "threads" ? process.env.THREADS_APP_ID : process.env.META_APP_ID;
  const appSecret = state.provider === "threads" ? process.env.THREADS_APP_SECRET : process.env.META_APP_SECRET;
  const redirectUri = process.env.META_REDIRECT_URI;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const encryptionKey = process.env.META_TOKEN_ENCRYPTION_KEY;
  if (!appId || !appSecret || !redirectUri || !serviceKey || !supabaseUrl || !encryptionKey) return finish(request, "not_configured");

  try {
    const version = process.env.META_GRAPH_VERSION || "v27.0";
    let tokenData;
    if (state.provider === "facebook") {
      const tokenUrl = new URL("https://graph.facebook.com/" + version + "/oauth/access_token");
      tokenUrl.searchParams.set("client_id", appId);
      tokenUrl.searchParams.set("client_secret", appSecret);
      tokenUrl.searchParams.set("redirect_uri", redirectUri);
      tokenUrl.searchParams.set("code", code);
      const shortResponse = await fetch(tokenUrl, { cache: "no-store" });
      const shortToken = await shortResponse.json();
      if (!shortResponse.ok || !shortToken.access_token) throw new Error("Facebook token exchange failed.");
      const longUrl = new URL("https://graph.facebook.com/" + version + "/oauth/access_token");
      longUrl.searchParams.set("grant_type", "fb_exchange_token");
      longUrl.searchParams.set("client_id", appId);
      longUrl.searchParams.set("client_secret", appSecret);
      longUrl.searchParams.set("fb_exchange_token", shortToken.access_token);
      const longResponse = await fetch(longUrl, { cache: "no-store" });
      const longToken = await longResponse.json();
      if (!longResponse.ok || !longToken.access_token) throw new Error("Facebook long-lived token exchange failed.");
      tokenData = longToken;
    } else if (state.provider === "threads") {
      const form = new URLSearchParams({ client_id: appId, client_secret: appSecret, grant_type: "authorization_code", redirect_uri: redirectUri, code });
      const tokenResponse = await fetch("https://graph.threads.net/oauth/access_token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: form, cache: "no-store" });
      const shortToken = await tokenResponse.json();
      if (!tokenResponse.ok || !shortToken.access_token) throw new Error("Threads token exchange failed.");
      const longUrl = new URL("https://graph.threads.net/access_token");
      longUrl.searchParams.set("grant_type", "th_exchange_token");
      longUrl.searchParams.set("client_secret", appSecret);
      const longResponse = await fetch(longUrl, {
        method: "GET",
        headers: { Authorization: "Bearer " + shortToken.access_token },
        cache: "no-store",
      });
      const longToken = await longResponse.json();
      if (!longResponse.ok || !longToken.access_token) throw new Error("Threads long-lived token exchange failed.");
      tokenData = longToken;
    } else {
      throw new Error("Unknown Meta provider.");
    }

    const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await admin.from("social_connections").upsert({
      user_id: state.userId,
      provider: state.provider,
      encrypted_access_token: encryptMetaToken(tokenData.access_token),
      expires_at: tokenData.expires_in ? new Date(Date.now() + Number(tokenData.expires_in) * 1000).toISOString() : null,
      scopes: state.provider === "facebook"
        ? ["pages_show_list", "pages_read_engagement", "pages_manage_posts", "instagram_basic", "instagram_content_publish"]
        : ["threads_basic", "threads_content_publish"],
      updated_at: new Date().toISOString(),
    }, { onConflict: "user_id,provider" });
    if (error) throw new Error("Could not securely save the connection.");
    return finish(request, "connected");
  } catch {
    return finish(request, "connection_failed");
  }
}

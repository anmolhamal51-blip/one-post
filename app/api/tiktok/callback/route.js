import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { encryptTikTokToken, TIKTOK_STATE_COOKIE, verifyTikTokOAuthState } from "../../../../lib/meta/security";

export const runtime = "nodejs";

function finish(request, status) {
  const base = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
  const response = NextResponse.redirect(new URL("/connections?tiktok=" + encodeURIComponent("tiktok_" + status), base));
  response.cookies.set(TIKTOK_STATE_COOKIE, "", {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "lax", path: "/api/tiktok/callback", maxAge: 0,
  });
  return response;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get("error")) return finish(request, "cancelled");
  const code = searchParams.get("code");
  const cookieState = request.cookies.get(TIKTOK_STATE_COOKIE)?.value;
  const state = verifyTikTokOAuthState(cookieState);
  if (!code || !state || searchParams.get("state") !== cookieState) return finish(request, "invalid_state");

  const clientKey = process.env.TIKTOK_CLIENT_KEY;
  const clientSecret = process.env.TIKTOK_CLIENT_SECRET;
  const redirectUri = process.env.TIKTOK_REDIRECT_URI;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!clientKey || !clientSecret || !redirectUri || !serviceKey || !supabaseUrl) return finish(request, "not_configured");

  try {
    const form = new URLSearchParams({
      client_key: clientKey,
      client_secret: clientSecret,
      code,
      grant_type: "authorization_code",
      redirect_uri: redirectUri,
    });
    const tokenResponse = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: form,
      cache: "no-store",
    });
    const tokenResult = await tokenResponse.json();
    const tokenData = tokenResult.data || tokenResult;
    if (!tokenResponse.ok || tokenResult.error?.code && tokenResult.error.code !== "ok" || !tokenData.access_token || !tokenData.refresh_token) {
      return finish(request, "connection_failed");
    }

    const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await admin.from("social_connections").upsert({
      user_id: state.userId,
      provider: "tiktok",
      encrypted_access_token: encryptTikTokToken(tokenData.access_token),
      encrypted_refresh_token: encryptTikTokToken(tokenData.refresh_token),
      external_user_id: tokenData.open_id || null,
      expires_at: tokenData.expires_in ? new Date(Date.now() + Number(tokenData.expires_in) * 1000).toISOString() : null,
      refresh_expires_at: tokenData.refresh_expires_in ? new Date(Date.now() + Number(tokenData.refresh_expires_in) * 1000).toISOString() : null,
      scopes: (tokenData.scope || "").split(",").filter(Boolean),
      updated_at: new Date().toISOString(),
    }, { onConflict: "user_id,provider" });
    if (error) return finish(request, "connection_failed");
    return finish(request, "connected");
  } catch {
    return finish(request, "connection_failed");
  }
}

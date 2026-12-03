import crypto from "node:crypto";

const STATE_COOKIE = "one_post_meta_oauth_state";

function secret() {
  const value = process.env.META_APP_SECRET;
  if (!value || value.length < 16) throw new Error("META_APP_SECRET is not configured.");
  return value;
}

export function createOAuthState(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto.createHmac("sha256", secret()).update(body).digest("base64url");
  return body + "." + signature;
}

export function verifyOAuthState(value) {
  if (!value || typeof value !== "string") return null;
  const [body, signature] = value.split(".");
  if (!body || !signature) return null;
  const expected = crypto.createHmac("sha256", secret()).update(body).digest();
  let actual;
  try { actual = Buffer.from(signature, "base64url"); } catch { return null; }
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (!payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch { return null; }
}

export function encryptMetaToken(token) {
  const keyHex = process.env.META_TOKEN_ENCRYPTION_KEY || "";
  if (!/^[a-f0-9]{64}$/i.test(keyHex)) throw new Error("META_TOKEN_ENCRYPTION_KEY must be a 32-byte hex key.");
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", Buffer.from(keyHex, "hex"), iv);
  const encrypted = Buffer.concat([cipher.update(token, "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), encrypted].map((part) => part.toString("base64url")).join(".");
}

export const META_STATE_COOKIE = STATE_COOKIE;


// TikTok uses its own client secret to sign and verify its OAuth state.
const TIKTOK_STATE_COOKIE_NAME = "one_post_tiktok_oauth_state";

function tiktokStateSecret() {
  const value = process.env.TIKTOK_CLIENT_SECRET;
  if (!value || value.length < 16) throw new Error("TIKTOK_CLIENT_SECRET is not configured.");
  return value;
}

export function createTikTokOAuthState(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto.createHmac("sha256", tiktokStateSecret()).update(body).digest("base64url");
  return body + "." + signature;
}

export function verifyTikTokOAuthState(value) {
  if (!value || typeof value !== "string") return null;
  const [body, signature] = value.split(".");
  if (!body || !signature) return null;
  const expected = crypto.createHmac("sha256", tiktokStateSecret()).update(body).digest();
  let actual;
  try { actual = Buffer.from(signature, "base64url"); } catch { return null; }
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (!payload.exp || payload.exp < Date.now() || payload.provider !== "tiktok") return null;
    return payload;
  } catch { return null; }
}

export function encryptTikTokToken(token) {
  return encryptWithKey(token, process.env.TIKTOK_TOKEN_ENCRYPTION_KEY || process.env.META_TOKEN_ENCRYPTION_KEY);
}

function encryptWithKey(token, keyHex) {
  if (!/^[a-f0-9]{64}$/i.test(keyHex || "")) throw new Error("A 32-byte token encryption key is required.");
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", Buffer.from(keyHex, "hex"), iv);
  const encrypted = Buffer.concat([cipher.update(token, "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), encrypted].map((part) => part.toString("base64url")).join(".");
}

export const TIKTOK_STATE_COOKIE = TIKTOK_STATE_COOKIE_NAME;

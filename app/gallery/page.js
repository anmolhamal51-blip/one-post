"use client";

import { useEffect, useRef, useState } from "react";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "../../lib/supabase/client";

const DB_NAME = "one-post-media-library";
const STORE_NAME = "assets";
const BUCKET = "one-post-media";
const MAX_FILE_BYTES = 50 * 1024 * 1024;

function openLibrary() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("This browser does not support local media storage."));
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt");
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open your local media library."));
  });
}

async function runStore(mode, action) {
  const db = await openLibrary();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, mode);
    let request;
    try { request = action(tx.objectStore(STORE_NAME)); }
    catch (error) { db.close(); reject(error); return; }
    tx.oncomplete = () => { db.close(); resolve(request?.result); };
    tx.onerror = () => { db.close(); reject(tx.error || new Error("Media library operation failed.")); };
    tx.onabort = () => { db.close(); reject(tx.error || new Error("Media library operation was cancelled.")); };
  });
}

export default function GalleryPage() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("all");
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const inputRef = useRef(null);
  const cloudMode = isSupabaseConfigured();

  useEffect(() => {
    if (!cloudMode) { setAuthReady(true); return; }
    const supabase = getSupabaseBrowserClient();
    let alive = true;
    supabase.auth.getUser().then(({ data, error }) => {
      if (!alive) return;
      if (error) setMessage(error.message);
      setUser(data?.user || null);
      setAuthReady(true);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (alive) setUser(session?.user || null);
    });
    return () => { alive = false; listener.subscription.unsubscribe(); };
  }, [cloudMode]);

  async function loadAssets() {
    setLoading(true);
    try {
      if (cloudMode) {
        if (!user) { setAssets([]); return; }
        const supabase = getSupabaseBrowserClient();
        const { data, error } = await supabase.storage.from(BUCKET).list(user.id, {
          limit: 100, sortBy: { column: "created_at", order: "desc" },
        });
        if (error) throw error;
        const rows = await Promise.all((data || []).filter((item) => item.name && !item.name.endsWith("/")).map(async (item) => {
          const path = user.id + "/" + item.name;
          const { data: signed, error: signedError } = await supabase.storage.from(BUCKET).createSignedUrl(path, 60 * 30);
          if (signedError) throw signedError;
          return {
            id: path, path, name: item.name.replace(/^\d+-[a-f0-9-]+-/, ""),
            type: item.metadata?.mimetype || "application/octet-stream",
            size: item.metadata?.size || 0, url: signed.signedUrl,
          };
        }));
        setAssets(rows);
      } else {
        const rows = await runStore("readonly", (store) => store.getAll());
        setAssets((rows || []).sort((a, b) => b.createdAt - a.createdAt).map((asset) => ({
          ...asset, url: URL.createObjectURL(asset.blob),
        })));
      }
      setMessage("");
    } catch (error) {
      setMessage(error.message || "Could not load your media library.");
    } finally { setLoading(false); }
  }

  useEffect(() => {
    if (!authReady) return;
    loadAssets();
  }, [authReady, user]);

  useEffect(() => () => {
    if (!cloudMode) assets.forEach((asset) => { if (asset.url?.startsWith("blob:")) URL.revokeObjectURL(asset.url); });
  }, [assets, cloudMode]);

  async function addFiles(event) {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (!files.length) return;
    const valid = files.filter((file) => file.type.startsWith("image/") || file.type.startsWith("video/"));
    const accepted = valid.filter((file) => file.size <= MAX_FILE_BYTES);
    if (valid.length !== files.length) setMessage("Only image and video files are accepted.");
    else if (accepted.length !== valid.length) setMessage("Files over 50 MB were skipped.");
    else setMessage("");
    if (!accepted.length) return;
    if (cloudMode && !user) return setMessage("Please log in before uploading to your private cloud gallery.");

    setBusy(true);
    try {
      if (cloudMode) {
        const supabase = getSupabaseBrowserClient();
        for (const file of accepted) {
          const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100);
          const path = user.id + "/" + Date.now() + "-" + crypto.randomUUID() + "-" + safeName;
          const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
            cacheControl: "3600", upsert: false, contentType: file.type,
          });
          if (error) throw error;
        }
      } else {
        for (const file of accepted) {
          await runStore("readwrite", (store) => store.add({
            id: crypto.randomUUID(), name: file.name, type: file.type,
            size: file.size, createdAt: Date.now(), blob: file,
          }));
        }
      }
      await loadAssets();
      setMessage(cloudMode ? "Uploaded to your private cloud gallery." : "Saved in this browser's local gallery.");
    } catch (error) {
      setMessage(error.message || "Could not upload these files. Check your storage setup and available space.");
    } finally { setBusy(false); }
  }

  async function deleteAsset(asset) {
    if (!window.confirm("Delete this file from your media gallery?")) return;
    try {
      if (cloudMode) {
        const { error } = await getSupabaseBrowserClient().storage.from(BUCKET).remove([asset.path]);
        if (error) throw error;
      } else {
        await runStore("readwrite", (store) => store.delete(asset.id));
      }
      setAssets((current) => current.filter((item) => item.id !== asset.id));
      setMessage("File deleted.");
    } catch (error) { setMessage(error.message || "Could not delete this file."); }
  }

  async function logout() {
    const { error } = await getSupabaseBrowserClient().auth.signOut();
    if (error) setMessage(error.message);
    else window.location.assign("/login");
  }

  const visible = assets.filter((asset) => filter === "all" || (filter === "images" ? asset.type.startsWith("image/") : asset.type.startsWith("video/")));
  const formatSize = (bytes) => bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

  return (
    <main style={{ minHeight: "100vh", padding: "30px 16px 80px", background: "radial-gradient(ellipse at 10% 0%,rgba(59,106,221,.17),transparent 32%),#070a16", color: "#f5f7ff" }}>
      <div style={{ maxWidth: 1120, margin: "auto" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
          <a className="brand" href="/"><span>ONE</span> POST</a>
          <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
            {cloudMode && user && <button type="button" onClick={logout} style={{ background: "transparent", border: 0, color: "#a8c9ff", fontSize: 11 }}>Sign out</button>}
            <a href="/dashboard" style={{ color: "#a8c9ff", fontSize: 12 }}>← Dashboard</a>
          </div>
        </header>
        <section style={{ margin: "42px 0 25px", display: "flex", alignItems: "end", justifyContent: "space-between", gap: 18, flexWrap: "wrap" }}>
          <div><div className="eyebrow">YOUR CREATOR WORKSPACE</div><h1 style={{ font: "700 clamp(34px,5vw,48px) 'Space Grotesk'", marginTop: 10 }}>Media gallery</h1><p style={{ color: "#9caac4", fontSize: 12, marginTop: 8, lineHeight: 1.7 }}>Keep your creative files together and preview them before using them in a post.</p></div>
          <button className="btn btn-primary" type="button" onClick={() => inputRef.current?.click()} disabled={busy || !authReady || (cloudMode && !user)}>{busy ? "Uploading…" : "＋ Add media"}</button>
          <input ref={inputRef} type="file" accept="image/*,video/*" multiple hidden onChange={addFiles} />
        </section>

        {cloudMode && !authReady && <p style={{color:"#9caac4",fontSize:12}}>Checking your account…</p>}
        {cloudMode && authReady && !user && <section style={{padding:22,border:"1px solid rgba(151,171,226,.2)",borderRadius:15,background:"rgba(13,20,40,.8)",marginBottom:18}}>
          <h2 style={{fontSize:17}}>Sign in to use Cloud Gallery</h2><p style={{color:"#9caac4",fontSize:11,margin:"8px 0 14px"}}>Your uploaded files are private and only visible to your account.</p><a className="btn btn-primary" href="/login">Log in / Create account</a>
        </section>}

        <section style={{ padding: 16, border: "1px solid rgba(151,171,226,.17)", borderRadius: 15, background: "rgba(13,20,40,.8)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
          <div><b style={{ fontSize: 13 }}>{assets.length} saved file{assets.length === 1 ? "" : "s"}</b><p style={{ color: "#8796b5", fontSize: 10, marginTop: 3 }}>{cloudMode ? "Private cloud storage · Up to 50 MB per file" : "This browser only · Up to 50 MB per file"}</p></div>
          <div style={{ display: "flex", gap: 7 }}>
            {["all", "images", "videos"].map((item) => <button key={item} type="button" onClick={() => setFilter(item)} style={{ border: "1px solid " + (filter === item ? "rgba(132,168,255,.6)" : "rgba(151,171,226,.18)"), borderRadius: 20, padding: "7px 11px", color: filter === item ? "#fff" : "#9caac4", background: filter === item ? "rgba(86,119,221,.2)" : "transparent", fontSize: 10, textTransform: "capitalize" }}>{item}</button>)}
          </div>
        </section>

        {message && <p role="status" style={{ color: "#b8d1ff", fontSize: 11, margin: "0 0 15px", overflowWrap:"anywhere" }}>{message}</p>}
        {loading ? <div style={{ padding: 35, color: "#9caac4" }}>Loading your gallery…</div> : visible.length === 0 ? (
          <section style={{ padding: "55px 20px", textAlign: "center", border: "1px dashed rgba(151,171,226,.25)", borderRadius: 17, background: "rgba(13,20,40,.45)" }}>
            <div style={{ fontSize: 35 }}>▧</div><h2 style={{ fontSize: 18, marginTop: 12 }}>{assets.length ? "No files in this filter" : "Your gallery is ready"}</h2><p style={{ color: "#9caac4", fontSize: 11, margin: "7px auto 18px", maxWidth: 420, lineHeight: 1.7 }}>{assets.length ? "Try another filter to see your saved files." : "Add photos or videos to start building your personal media library."}</p>
            {!assets.length && (!cloudMode || user) && <button className="btn btn-primary" type="button" onClick={() => inputRef.current?.click()}>＋ Add your first file</button>}
          </section>
        ) : (
          <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 13 }}>
            {visible.map((asset) => (
              <article key={asset.id} style={{ overflow: "hidden", border: "1px solid rgba(151,171,226,.17)", borderRadius: 14, background: "rgba(13,20,40,.85)" }}>
                <div style={{ aspectRatio: "4 / 3", background: "#080d1d", display: "grid", placeItems: "center", overflow: "hidden" }}>
                  {asset.url && (asset.type.startsWith("video/") ? <video src={asset.url} controls preload="metadata" style={{ width: "100%", height: "100%", objectFit: "contain" }} /> : <img src={asset.url} alt={asset.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />)}
                </div>
                <div style={{ padding: 11 }}>
                  <b title={asset.name} style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 11 }}>{asset.name}</b>
                  <p style={{ color: "#8796b5", fontSize: 9, marginTop: 4 }}>{asset.type.startsWith("video/") ? "Video" : "Image"} · {formatSize(asset.size)}</p>
                  <button type="button" onClick={() => deleteAsset(asset)} style={{ marginTop: 10, border: "1px solid rgba(235,116,139,.28)", background: "rgba(235,116,139,.07)", color: "#f2a6b8", borderRadius: 8, padding: "6px 9px", fontSize: 9 }}>Delete</button>
                </div>
              </article>
            ))}
          </section>
        )}
        <aside style={{ marginTop: 24, padding: 14, borderRadius: 12, border: "1px solid rgba(151,171,226,.2)", background: "rgba(94,126,205,.05)", color: "#a9c6ff", fontSize: 10, lineHeight: 1.7 }}>
          <b>{cloudMode ? "Private cloud storage:" : "Local storage:"}</b> {cloudMode ? "Files are stored in the private Supabase bucket under your account ID. Signed preview links expire after 30 minutes. Cloud upload works after the setup steps in the repository README and SQL policy file are completed." : "Files stay on this device in this browser only. Add Supabase environment variables and apply supabase/storage-setup.sql to enable private cloud storage across your devices."}
        </aside>
      </div>
    </main>
  );
}

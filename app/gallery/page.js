"use client";

import { useEffect, useRef, useState } from "react";

const DB_NAME = "one-post-media-library";
const STORE_NAME = "assets";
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
    request.onerror = () => reject(request.error || new Error("Could not open your media library."));
  });
}

async function runStore(mode, action) {
  const db = await openLibrary();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, mode);
    const store = tx.objectStore(STORE_NAME);
    let request;
    try { request = action(store); } catch (error) { db.close(); reject(error); return; }
    tx.oncomplete = () => { db.close(); resolve(request?.result); };
    tx.onerror = () => { db.close(); reject(tx.error || new Error("Media library operation failed.")); };
    tx.onabort = () => { db.close(); reject(tx.error || new Error("Media library operation was cancelled.")); };
  });
}

export default function GalleryPage() {
  const [assets, setAssets] = useState([]);
  const [urls, setUrls] = useState({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("all");
  const inputRef = useRef(null);

  async function loadAssets() {
    setLoading(true);
    try {
      const rows = await runStore("readonly", (store) => store.getAll());
      const sorted = (rows || []).sort((a, b) => b.createdAt - a.createdAt);
      setAssets(sorted);
      setMessage("");
    } catch (error) {
      setMessage(error.message || "Could not load the local media library.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadAssets(); }, []);

  useEffect(() => {
    const next = {};
    assets.forEach((asset) => { next[asset.id] = URL.createObjectURL(asset.blob); });
    setUrls(next);
    return () => Object.values(next).forEach((url) => URL.revokeObjectURL(url));
  }, [assets]);

  async function addFiles(event) {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (!files.length) return;
    const valid = files.filter((file) => file.type.startsWith("image/") || file.type.startsWith("video/"));
    const tooLarge = valid.filter((file) => file.size > MAX_FILE_BYTES);
    if (valid.length !== files.length) setMessage("Some files were skipped. Choose image or video files only.");
    else setMessage("");
    if (tooLarge.length) setMessage("Files over 50 MB were skipped. Choose smaller files.");
    const accepted = valid.filter((file) => file.size <= MAX_FILE_BYTES);
    if (!accepted.length) return;

    setBusy(true);
    try {
      for (const file of accepted) {
        await runStore("readwrite", (store) => store.add({
          id: crypto.randomUUID(),
          name: file.name,
          type: file.type,
          size: file.size,
          createdAt: Date.now(),
          blob: file,
        }));
      }
      await loadAssets();
      setMessage(`${accepted.length} file(s) added to this browser's media library.`);
    } catch (error) {
      setMessage(error.message || "Could not save these files. Your browser storage may be full.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteAsset(id) {
    if (!window.confirm("Delete this file from this browser's media library?")) return;
    try {
      await runStore("readwrite", (store) => store.delete(id));
      setAssets((current) => current.filter((asset) => asset.id !== id));
      setMessage("File deleted from this browser.");
    } catch (error) {
      setMessage(error.message || "Could not delete this file.");
    }
  }

  const visible = assets.filter((asset) => filter === "all" || (filter === "images" ? asset.type.startsWith("image/") : asset.type.startsWith("video/")));
  const formatSize = (bytes) => bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

  return (
    <main style={{ minHeight: "100vh", padding: "30px 16px 80px", background: "radial-gradient(ellipse at 10% 0%,rgba(59,106,221,.17),transparent 32%),#070a16", color: "#f5f7ff" }}>
      <div style={{ maxWidth: 1120, margin: "auto" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
          <a className="brand" href="/"><span>ONE</span> POST</a>
          <a href="/dashboard" style={{ color: "#a8c9ff", fontSize: 12 }}>← Dashboard</a>
        </header>
        <section style={{ margin: "42px 0 25px", display: "flex", alignItems: "end", justifyContent: "space-between", gap: 18, flexWrap: "wrap" }}>
          <div><div className="eyebrow">YOUR CREATOR WORKSPACE</div><h1 style={{ font: "700 clamp(34px,5vw,48px) 'Space Grotesk'", marginTop: 10 }}>Media gallery</h1><p style={{ color: "#9caac4", fontSize: 12, marginTop: 8, lineHeight: 1.7 }}>Keep your creative files together and preview them before using them in a post.</p></div>
          <button className="btn btn-primary" type="button" onClick={() => inputRef.current?.click()} disabled={busy}>{busy ? "Adding files…" : "＋ Add media"}</button>
          <input ref={inputRef} type="file" accept="image/*,video/*" multiple hidden onChange={addFiles} />
        </section>

        <section style={{ padding: 16, border: "1px solid rgba(151,171,226,.17)", borderRadius: 15, background: "rgba(13,20,40,.8)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 18 }}>
          <div><b style={{ fontSize: 13 }}>{assets.length} saved file{assets.length === 1 ? "" : "s"}</b><p style={{ color: "#8796b5", fontSize: 10, marginTop: 3 }}>Images and videos · Up to 50 MB per file</p></div>
          <div style={{ display: "flex", gap: 7 }}>
            {["all", "images", "videos"].map((item) => <button key={item} type="button" onClick={() => setFilter(item)} style={{ border: "1px solid " + (filter === item ? "rgba(132,168,255,.6)" : "rgba(151,171,226,.18)"), borderRadius: 20, padding: "7px 11px", color: filter === item ? "#fff" : "#9caac4", background: filter === item ? "rgba(86,119,221,.2)" : "transparent", fontSize: 10, textTransform: "capitalize" }}>{item}</button>)}
          </div>
        </section>

        {message && <p role="status" style={{ color: "#b8d1ff", fontSize: 11, margin: "0 0 15px" }}>{message}</p>}
        {loading ? <div style={{ padding: 35, color: "#9caac4" }}>Loading your gallery…</div> : visible.length === 0 ? (
          <section style={{ padding: "55px 20px", textAlign: "center", border: "1px dashed rgba(151,171,226,.25)", borderRadius: 17, background: "rgba(13,20,40,.45)" }}>
            <div style={{ fontSize: 35 }}>▧</div><h2 style={{ fontSize: 18, marginTop: 12 }}>{assets.length ? "No files in this filter" : "Your gallery is ready"}</h2><p style={{ color: "#9caac4", fontSize: 11, margin: "7px auto 18px", maxWidth: 420, lineHeight: 1.7 }}>{assets.length ? "Try another filter to see your saved files." : "Add photos or videos to start building your personal media library."}</p>
            {!assets.length && <button className="btn btn-primary" type="button" onClick={() => inputRef.current?.click()}>＋ Add your first file</button>}
          </section>
        ) : (
          <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 13 }}>
            {visible.map((asset) => (
              <article key={asset.id} style={{ overflow: "hidden", border: "1px solid rgba(151,171,226,.17)", borderRadius: 14, background: "rgba(13,20,40,.85)" }}>
                <div style={{ aspectRatio: "4 / 3", background: "#080d1d", display: "grid", placeItems: "center", overflow: "hidden" }}>
                  {urls[asset.id] && (asset.type.startsWith("video/") ? <video src={urls[asset.id]} controls preload="metadata" style={{ width: "100%", height: "100%", objectFit: "contain" }} /> : <img src={urls[asset.id]} alt={asset.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />)}
                </div>
                <div style={{ padding: 11 }}>
                  <b title={asset.name} style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 11 }}>{asset.name}</b>
                  <p style={{ color: "#8796b5", fontSize: 9, marginTop: 4 }}>{asset.type.startsWith("video/") ? "Video" : "Image"} · {formatSize(asset.size)}</p>
                  <button type="button" onClick={() => deleteAsset(asset.id)} style={{ marginTop: 10, border: "1px solid rgba(235,116,139,.28)", background: "rgba(235,116,139,.07)", color: "#f2a6b8", borderRadius: 8, padding: "6px 9px", fontSize: 9 }}>Delete</button>
                </div>
              </article>
            ))}
          </section>
        )}
        <aside style={{ marginTop: 24, padding: 14, borderRadius: 12, border: "1px solid rgba(232,193,127,.2)", background: "rgba(232,193,127,.05)", color: "#d9c394", fontSize: 10, lineHeight: 1.7 }}>
          <b>Storage note:</b> Files are saved on this device in this browser only, not uploaded to a cloud server. They will not automatically appear on another phone or computer. Browser storage can be cleared by device settings, so keep a separate copy of important files.
        </aside>
      </div>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";

const panel = { border: "1px solid rgba(151,171,226,.18)", borderRadius: 18, background: "linear-gradient(145deg,rgba(18,27,53,.94),rgba(10,15,31,.94))", padding: 22 };
const muted = { color: "#9caac4", fontSize: 12, lineHeight: 1.7 };

export default function PostHistoryPage() {
  const [draft, setDraft] = useState(null);
  const [loaded, setLoaded] = useState(false);

  function readDraft() {
    try {
      const raw = localStorage.getItem("one-post-composer-draft");
      setDraft(raw ? JSON.parse(raw) : null);
    } catch {
      setDraft(null);
    }
    setLoaded(true);
  }

  useEffect(() => { readDraft(); }, []);

  function removeDraft() {
    localStorage.removeItem("one-post-composer-draft");
    setDraft(null);
  }

  const platforms = Object.entries(draft?.drafts || {}).filter(([name]) => (draft?.selected || []).includes(name));
  const completed = platforms.filter(([, item]) => item?.caption?.trim()).length;

  return (
    <main style={{ minHeight: "100vh", padding: "34px 18px 80px", background: "radial-gradient(ellipse at 10% 0%,rgba(59,106,221,.17),transparent 32%),#070a16", color: "#f5f7ff" }}>
      <div style={{ maxWidth: 900, margin: "auto" }}>
        <a className="brand" href="/"><span>ONE</span> POST</a>
        <header style={{ margin: "38px 0 24px" }}>
          <div className="eyebrow">YOUR CREATOR WORKSPACE</div>
          <h1 style={{ font: "700 clamp(32px,5vw,46px) 'Space Grotesk'", marginTop: 10 }}>Post history</h1>
          <p style={{ ...muted, maxWidth: 650, marginTop: 8 }}>Review the draft saved in this browser. This is draft history only, not a record of posts published to social platforms.</p>
        </header>

        {!loaded ? <section style={panel}>Loading your saved draft…</section> : !draft ? (
          <section style={panel}>
            <div style={{ fontSize: 32 }}>▤</div>
            <h2 style={{ fontSize: 19, margin: "12px 0 5px" }}>No saved drafts yet</h2>
            <p style={muted}>Create a post and tap “Save draft” to see its platform captions here.</p>
            <a className="btn btn-primary" href="/upload" style={{ marginTop: 18 }}>＋ Create a post</a>
          </section>
        ) : (
          <section style={panel}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <div><span style={{ color: "#6ee2b5", fontSize: 9, letterSpacing: 1.4, fontWeight: 800 }}>SAVED IN THIS BROWSER</span><h2 style={{ fontSize: 20, marginTop: 5 }}>Your latest composer draft</h2></div>
              <span style={{ padding: "6px 10px", borderRadius: 20, background: "rgba(99,159,255,.13)", color: "#a8c9ff", fontSize: 10 }}>Not published</span>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "20px 0" }}>
              <div style={{ padding: "12px 15px", borderRadius: 11, background: "rgba(255,255,255,.035)" }}><b style={{ fontSize: 20 }}>{platforms.length}</b><div style={{ ...muted, fontSize: 10 }}>Selected platforms</div></div>
              <div style={{ padding: "12px 15px", borderRadius: 11, background: "rgba(255,255,255,.035)" }}><b style={{ fontSize: 20 }}>{completed}/{platforms.length}</b><div style={{ ...muted, fontSize: 10 }}>Captions added</div></div>
              <div style={{ padding: "12px 15px", borderRadius: 11, background: "rgba(255,255,255,.035)" }}><b style={{ fontSize: 20 }}>{draft.intelligence ? "On" : "Off"}</b><div style={{ ...muted, fontSize: 10 }}>Intelligence Mode</div></div>
            </div>
            <div style={{ display: "grid", gap: 9 }}>
              {platforms.map(([name, item]) => (
                <article key={name} style={{ padding: 13, border: "1px solid rgba(151,171,226,.13)", borderRadius: 11, background: "rgba(255,255,255,.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}><b style={{ fontSize: 12 }}>{name}</b><span style={{ fontSize: 9, color: item.caption?.trim() ? "#6ee2b5" : "#e9c17c" }}>{item.caption?.trim() ? "Caption added" : "Needs caption"}</span></div>
                  <p style={{ ...muted, marginTop: 6, whiteSpace: "pre-wrap" }}>{item.caption?.trim() || "No caption saved yet."}</p>
                  <small style={{ display: "block", marginTop: 7, color: "#8292b2", fontSize: 9 }}>{item.destination || "No destination"} · {item.ratio || "No ratio"}{item.hashtags ? " · " + item.hashtags : ""}</small>
                </article>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20 }}>
              <a className="btn btn-primary" href="/upload">Continue editing →</a>
              <button type="button" className="btn btn-quiet" onClick={readDraft}>Refresh</button>
              <button type="button" className="btn btn-quiet" onClick={removeDraft}>Delete saved draft</button>
            </div>
          </section>
        )}
        <p style={{ ...muted, fontSize: 10, marginTop: 18 }}>Privacy note: this draft is stored in your browser’s local storage. It is not synced to an account or cloud and may not appear on another device or browser.</p>
        <a href="/dashboard" style={{ display: "inline-block", marginTop: 20, color: "#a8c9ff", fontSize: 12 }}>← Back to dashboard</a>
      </div>
    </main>
  );
}

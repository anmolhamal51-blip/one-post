"use client";

import { useEffect, useMemo, useState } from "react";

const platforms = [
  { name: "Instagram", slug: "instagram", color: "#E4405F", hint: "Reels / posts" },
  { name: "TikTok", slug: "tiktok", color: "#25F4EE", hint: "Short videos" },
  { name: "YouTube", slug: "youtube", color: "#FF0033", hint: "Shorts / videos" },
  { name: "Facebook", slug: "facebook", color: "#1877F2", hint: "Reels / posts" },
  { name: "LinkedIn", slug: "linkedin", color: "#0A66C2", hint: "Professional posts" },
  { name: "Pinterest", slug: "pinterest", color: "#BD081C", hint: "Video pins" },
  { name: "X", slug: "x", color: "#FFFFFF", hint: "Posts / video" },
  { name: "Threads", slug: "threads", color: "#FFFFFF", hint: "Threads posts" },
  { name: "Snapchat", slug: "snapchat", color: "#F5C518", hint: "Spotlight" },
];

const defaultRatio = {
  Instagram: "9:16",
  TikTok: "9:16",
  YouTube: "9:16",
  Facebook: "9:16",
  LinkedIn: "16:9",
  Pinterest: "2:3",
  X: "16:9",
  Threads: "9:16",
  Snapchat: "9:16",
};

const ratioOptions = {
  Instagram: ["9:16", "4:5", "1:1", "16:9"],
  TikTok: ["9:16", "1:1", "16:9"],
  YouTube: ["9:16", "16:9", "1:1"],
  Facebook: ["9:16", "4:5", "1:1", "16:9"],
  LinkedIn: ["16:9", "1:1", "4:5", "9:16"],
  Pinterest: ["2:3", "9:16", "1:1"],
  X: ["16:9", "1:1", "9:16"],
  Threads: ["9:16", "4:5", "1:1"],
  Snapchat: ["9:16"],
};

const destinationOptions = {
  Instagram: ["Feed Post", "Reel", "Story"],
  TikTok: ["Video Post"],
  YouTube: ["Shorts", "Long Video"],
  Facebook: ["Feed Post", "Reel", "Story"],
  LinkedIn: ["Feed Post"],
  Pinterest: ["Video Pin"],
  X: ["Post"],
  Threads: ["Post"],
  Snapchat: ["Spotlight"],
};

const destinationLabel = (platform) => platform === "Instagram" || platform === "Facebook"
  ? "Choose Feed Post, Reel or Story. Story publishing requires an eligible connected account and official API permissions."
  : platform === "TikTok"
    ? "TikTok video publishing is supported through its approved Content Posting API. Story publishing is not offered by this public integration."
    : "Available publishing destination depends on this platform’s official API and account permissions.";

const ratioLabel = (platform, ratio) => {
  if (platform === "YouTube" && ratio === "9:16") return "YouTube Shorts · 9:16 Vertical";
  if (platform === "YouTube" && ratio === "16:9") return "YouTube Long Video · 16:9 Landscape";
  if (ratio === "9:16") return "9:16 · Vertical";
  if (ratio === "16:9") return "16:9 · Landscape";
  if (ratio === "1:1") return "1:1 · Square";
  if (ratio === "4:5") return "4:5 · Portrait";
  return "2:3 · Pinterest Pin";
};

const blankDrafts = Object.fromEntries(platforms.map((p) => [p.name, { title: "", caption: "", hashtags: "", ratio: defaultRatio[p.name], destination: destinationOptions[p.name][0] }]));


function buildQualityChecks({ media, selected, drafts }) {
  const checks = [
    { label: "Media file selected", ok: Boolean(media), detail: media ? `${media.type.startsWith("video/") ? "Video" : "Image"} · ${(media.size / (1024 * 1024)).toFixed(1)} MB` : "Upload an image or video first" },
    { label: "At least one platform selected", ok: selected.length > 0, detail: selected.length ? `${selected.length} platform(s) selected` : "Choose a destination platform" },
  ];
  selected.forEach((name) => {
    const draft = drafts[name] || {};
    checks.push({ label: `${name}: caption added`, ok: Boolean(draft.caption?.trim()), detail: draft.caption?.trim() ? "Caption is ready" : "Add a caption before publishing" });
    checks.push({ label: `${name}: hashtags formatted`, ok: !draft.hashtags?.trim() || draft.hashtags.trim().split(/\s+/).every((tag) => tag.startsWith("#") && tag.length > 1), detail: !draft.hashtags?.trim() ? "Optional · no hashtags added" : draft.hashtags.trim().split(/\s+/).every((tag) => tag.startsWith("#") && tag.length > 1) ? "Hashtags look correctly formatted" : "Each hashtag should start with # and be separated by spaces" });
    checks.push({ label: `${name}: destination and ratio selected`, ok: Boolean(draft.destination && draft.ratio), detail: `${draft.destination || "No destination"} · ${draft.ratio || "No ratio"}` });
  });
  return checks;
}

export default function CreatePostPage() {
  const [selected, setSelected] = useState(["Instagram", "TikTok", "YouTube", "Facebook"]);
  const [drafts, setDrafts] = useState(blankDrafts);
  const [media, setMedia] = useState(null);
  const [mediaUrl, setMediaUrl] = useState("");
  const [intelligence, setIntelligence] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!media) { setMediaUrl(""); return; }
    const url = URL.createObjectURL(media);
    setMediaUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [media]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("one-post-composer-draft");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.drafts) setDrafts(Object.fromEntries(platforms.map((p) => [p.name, { ...blankDrafts[p.name], ...(parsed.drafts[p.name] || {}) }])));
        if (Array.isArray(parsed.selected)) setSelected(parsed.selected);
        if (typeof parsed.intelligence === "boolean") setIntelligence(parsed.intelligence);
      }
    } catch {}
  }, []);

  const selectedPlatforms = useMemo(() => platforms.filter((p) => selected.includes(p.name)), [selected]);
  const qualityChecks = useMemo(() => buildQualityChecks({ media, selected, drafts }), [media, selected, drafts]);
  const qualityPassed = qualityChecks.filter((item) => item.ok).length;
  const qualityScore = qualityChecks.length ? Math.round((qualityPassed / qualityChecks.length) * 100) : 0;

  function togglePlatform(name) {
    setSelected((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name]);
    setSaved(false);
  }

  function updateDraft(name, field, value) {
    setDrafts((current) => ({ ...current, [name]: { ...current[name], [field]: value } }));
    setSaved(false);
  }

  function saveDraft() {
    try {
      localStorage.setItem("one-post-composer-draft", JSON.stringify({ drafts, selected, intelligence }));
      setSaved(true);
    } catch {
      setSaved(false);
      alert("Could not save this draft in your browser.");
    }
  }

  function clearDraft() {
    setDrafts(blankDrafts);
    setSelected(["Instagram", "TikTok", "YouTube", "Facebook"]);
    setMedia(null);
    localStorage.removeItem("one-post-composer-draft");
    setSaved(false);
  }

  return (
    <main className="composer-shell">
      <header className="composer-header">
        <a className="brand" href="/"><span>ONE</span> POST</a>
        <div className="composer-header-right"><span className="online-dot" /> Creator workspace <a href="/dashboard">Dashboard ↗</a></div>
      </header>

      <div className="composer-wrap">
        <div className="composer-intro">
          <div><div className="eyebrow">MULTI-PLATFORM PUBLISHING WORKSPACE</div><h1>Create <span className="gradient-text">one post.</span></h1><p>Upload your media once, then customize a different title, caption and hashtags for every platform.</p></div>
          <div className="composer-step"><span>01</span> CREATE POST <i /> <span>02</span> CUSTOMIZE <i /> <span>03</span> REVIEW</div>
        </div>

        <div className="composer-layout">
          <section className="composer-main">
            <div className="composer-card">
              <div className="composer-card-heading"><div><span className="section-kicker">01 / MEDIA</span><h2>Upload photo or video</h2><p>Choose one file to use across your selected platforms.</p></div><span className="required-tag">MEDIA</span></div>
              <label className="upload-dropzone" htmlFor="media-upload">
                {mediaUrl ? (
                  <div className="media-preview">
                    {media?.type.startsWith("video/") ? <video src={mediaUrl} controls playsInline /> : <img src={mediaUrl} alt="Selected upload preview" />}
                    <span className="replace-file">Change file</span>
                  </div>
                ) : (
                  <><span className="upload-cloud">↑</span><strong>Click to upload or choose a file</strong><span>MP4, MOV, WEBM, JPG, PNG, WEBP</span><small>Your file will preview here before you continue.</small></>
                )}
                <input id="media-upload" type="file" accept="video/*,image/*" onChange={(e) => setMedia(e.target.files?.[0] || null)} />
              </label>
              {media && <div className="file-selected"><span>✓</span><div><b>{media.name}</b><small>{(media.size / (1024 * 1024)).toFixed(1)} MB · {media.type.startsWith("video/") ? "Video" : "Image"}</small></div><button type="button" onClick={() => setMedia(null)}>Remove</button></div>}
              <p className="helper-note">Preview only: the selected file stays in this browser tab. Secure cloud upload and permanent media storage still need backend setup.</p>
            </div>

            <div className="composer-card">
              <div className="composer-card-heading"><div><span className="section-kicker">02 / CHANNELS</span><h2>Choose your platforms</h2><p>Select every platform where you want to prepare this post.</p></div><button className="text-action" type="button" onClick={() => setSelected(selected.length === platforms.length ? [] : platforms.map((p) => p.name))}>{selected.length === platforms.length ? "Clear all" : "Select all 9"}</button></div>
              <div className="platform-picker">
                {platforms.map((p) => (
                  <button type="button" key={p.name} className={selected.includes(p.name) ? "platform-choice active" : "platform-choice"} onClick={() => togglePlatform(p.name)} aria-pressed={selected.includes(p.name)}>
                    <img src={`https://cdn.simpleicons.org/${p.slug}/${p.color.replace("#", "")}`} alt="" />
                    <span><b>{p.name}</b><small>{p.hint}</small></span><i>{selected.includes(p.name) ? "✓" : "+"}</i>
                  </button>
                ))}
              </div>
              <div className="selection-count">{selected.length} of 9 platforms selected</div>
            </div>

            <div className="composer-card">
              <div className="composer-card-heading"><div><span className="section-kicker">03 / PLATFORM CONTENT</span><h2>Customize each platform</h2><p>Every platform gets its own destination, title, caption and hashtags.</p></div><span className="required-tag">{selected.length} DRAFTS</span></div>
              {selectedPlatforms.length === 0 ? <div className="empty-platforms">Choose at least one platform above to see its content fields.</div> : (
                <div className="platform-drafts">
                  {selectedPlatforms.map((p, index) => (
                    <details className="platform-draft" key={p.name} open={index === 0}>
                      <summary><span className="draft-platform-icon"><img src={`https://cdn.simpleicons.org/${p.slug}/${p.color.replace("#", "")}`} alt="" /></span><span><b>{p.name}</b><small>Destination · title · caption · hashtags</small></span><em>EDIT CONTENT</em></summary>
                      <div className="draft-fields">
                        <label>Publish destination
                          <select value={drafts[p.name].destination || destinationOptions[p.name][0]} onChange={(e) => updateDraft(p.name, "destination", e.target.value)}>
                            {destinationOptions[p.name].map((destination) => <option key={destination} value={destination}>{destination}</option>)}
                          </select>
                        </label>
                        <div className="field-foot">{destinationLabel(p.name)}</div>
                        <label>Video aspect ratio
                          <select value={drafts[p.name].ratio || defaultRatio[p.name]} onChange={(e) => updateDraft(p.name, "ratio", e.target.value)}>
                            {(ratioOptions[p.name] || ratioOptions.Instagram).map((ratio) => <option key={ratio} value={ratio}>{ratioLabel(p.name, ratio)}</option>)}
                          </select>
                        </label>
                        <div className="field-foot">{p.name === "YouTube" ? "Choose Shorts for vertical 9:16 or Long Video for landscape 16:9." : `Suggested for ${p.name}: ${defaultRatio[p.name]}. Choose a different supported format if needed.`} Ratio selection is a preparation setting only; automatic cropping or video conversion is not connected yet.</div>
                        <label>Post title<input value={drafts[p.name].title} onChange={(e) => updateDraft(p.name, "title", e.target.value)} placeholder={`Write a title for ${p.name}...`} /></label>
                        <label>Caption / description<textarea rows="4" value={drafts[p.name].caption} onChange={(e) => updateDraft(p.name, "caption", e.target.value)} placeholder={`Write a caption specially for ${p.name}...`} /></label>
                        <label>Hashtags<input value={drafts[p.name].hashtags} onChange={(e) => updateDraft(p.name, "hashtags", e.target.value)} placeholder="#creator #content #yourtopic" /></label>
                        <div className="field-foot">Keep hashtags separated with spaces. Check each platform's own limits before publishing.</div>
                      </div>
                    </details>
                  ))}
                </div>
              )}
            </div>

            <div className="composer-card" id="quality-checker">
              <div className="composer-card-heading">
                <div><span className="section-kicker">04 / PRE-PUBLISH REVIEW</span><h2>Post Quality Checker</h2><p>Check your draft before publishing. This is a content-readiness checklist, not a guarantee of reach or engagement.</p></div>
                <span className="required-tag">{qualityScore}% READY</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                <div style={{ fontSize: 32, fontWeight: 800, color: qualityScore === 100 ? "#4ade80" : "#a78bfa" }}>{qualityPassed}/{qualityChecks.length}</div>
                <div style={{ flex: 1, height: 8, borderRadius: 99, background: "rgba(255,255,255,.09)", overflow: "hidden" }}>
                  <div style={{ width: `${qualityScore}%`, height: "100%", borderRadius: 99, background: "linear-gradient(90deg,#22d3ee,#8b5cf6)" }} />
                </div>
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {qualityChecks.map((item) => (
                  <div key={item.label} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "11px 12px", borderRadius: 12, background: "rgba(255,255,255,.035)", border: "1px solid rgba(255,255,255,.07)" }}>
                    <span style={{ color: item.ok ? "#4ade80" : "#fbbf24", fontWeight: 800 }}>{item.ok ? "✓" : "!"}</span>
                    <div><b style={{ display: "block", fontSize: 13 }}>{item.label}</b><small style={{ opacity: .7 }}>{item.detail}</small></div>
                  </div>
                ))}
              </div>
              <p className="helper-note">The checker reviews file selection, captions, hashtag formatting, and selected formats. It does not inspect visual sharpness, audio quality, platform policy compliance, or predict views.</p>
            </div>

            <div className="composer-card">
              <div className="composer-card-heading">
                <div><span className="section-kicker">QUALITY MEMBERSHIP</span><h2>Upgrade your quality tools</h2><p>Keep essential checks free and reserve advanced enhancement tools for a future Pro plan.</p></div>
                <span className="required-tag">PLANS</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
                <div style={{ border: "1px solid rgba(255,255,255,.12)", borderRadius: 14, padding: 16, background: "rgba(255,255,255,.025)" }}>
                  <span className="section-kicker">FREE</span><h3 style={{ margin: "8px 0 4px" }}>Basic Quality</h3><div style={{ fontSize: 25, fontWeight: 800 }}>Free</div>
                  <p style={{ opacity: .75, fontSize: 13 }}>Basic readiness checklist, caption check, hashtag format check and platform settings review.</p>
                  <span className="planned-label">AVAILABLE</span>
                </div>
                <div style={{ border: "1px solid rgba(139,92,246,.55)", borderRadius: 14, padding: 16, background: "linear-gradient(145deg, rgba(99,102,241,.12), rgba(34,211,238,.05))" }}>
                  <span className="section-kicker">ONE POST PRO</span><h3 style={{ margin: "8px 0 4px" }}>Advanced Quality</h3><div style={{ fontSize: 25, fontWeight: 800 }}>Coming soon</div>
                  <p style={{ opacity: .75, fontSize: 13 }}>Planned: deeper media diagnostics, AI improvement suggestions and advanced export preparation.</p>
                  <span className="planned-label">SUBSCRIPTION NOT ACTIVE</span>
                  <button type="button" className="btn btn-primary" disabled style={{ width: "100%", marginTop: 14, opacity: .65, cursor: "not-allowed" }}>Pro subscription coming soon</button>
                </div>
              </div>
              <p className="helper-note">No payment is collected and no paid plan is activated yet. A secure payment provider, server-side subscription verification, clear pricing and billing/cancellation flow must be configured before subscriptions can be sold.</p>
            </div>

            <div className="composer-card intelligence-card">
              <div className="intelligence-symbol">✦</div><div className="intelligence-copy"><span className="section-kicker">AI ASSISTANT</span><h2>Intelligence Mode</h2><p>Prepare platform-specific ideas and content drafts with AI when the AI service is connected.</p><span className="planned-label">AI CONNECTION NOT SET UP YET</span></div>
              <button type="button" className={intelligence ? "toggle-switch on" : "toggle-switch"} onClick={() => setIntelligence(!intelligence)} aria-label="Toggle Intelligence Mode"><span /></button>
            </div>

            <div className="composer-actions"><button className="btn btn-quiet" type="button" onClick={clearDraft}>Clear draft</button><button className="btn btn-primary btn-large" type="button" onClick={saveDraft}>Save draft on this device ↗</button></div>
            {saved && <div className="save-confirmation" role="status">✓ Draft saved in this browser. It has not been published.</div>}
          </section>

          <aside className="composer-aside">
            <div className="aside-card sticky-card"><span className="section-kicker">POST SUMMARY</span><h3>Your content checklist</h3>
              <div className="check-row"><span className={media ? "check-icon done" : "check-icon"}>{media ? "✓" : "1"}</span><div><b>Media added</b><small>{media ? media.name : "Upload a photo or video"}</small></div></div>
              <div className="check-row"><span className={selected.length ? "check-icon done" : "check-icon"}>{selected.length ? "✓" : "2"}</span><div><b>Platforms selected</b><small>{selected.length} channel{selected.length === 1 ? "" : "s"}</small></div></div>
              <div className="check-row"><span className="check-icon">3</span><div><b>Platform content</b><small>Separate title and hashtags per channel</small></div></div>
              <div className="aside-divider" />
              <div className="selected-mini-list">{selectedPlatforms.map((p) => <span key={p.name}><img src={`https://cdn.simpleicons.org/${p.slug}/${p.color.replace("#", "")}`} alt="" />{p.name}</span>)}</div>
              <div className="aside-warning">Publishing is not active yet. Official account connections and platform API approvals are required before posts can be sent.</div>
              <button className="btn btn-primary aside-save" type="button" onClick={saveDraft}>Save draft</button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

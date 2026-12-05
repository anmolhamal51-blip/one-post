"use client";

import { useMemo, useState } from "react";
import styles from "./studio.module.css";

const stylesList = [
  { id: "hybrid", name: "2D + 3D + Callout", detail: "Cinematic mixed animation", mark: "✦" },
  { id: "2d", name: "2D Story", detail: "Characters and illustrated scenes", mark: "▧" },
  { id: "3d", name: "3D Cinematic", detail: "Depth, lighting and camera motion", mark: "◉" },
  { id: "callout", name: "Motion Callouts", detail: "Labels, arrows and kinetic text", mark: "↗" },
];

const sceneTemplates = [
  { time: "00–05s", role: "HOOK", visual: "A bold cinematic opening with a fast visual reveal", motion: "Quick camera push-in, animated headline and sound accent" },
  { time: "05–15s", role: "SETUP", visual: "Introduce the main character and the problem", motion: "2D character entrance with a subtle parallax background" },
  { time: "15–27s", role: "DISCOVERY", visual: "Show the key idea through a 3D visual metaphor", motion: "3D orbit camera and a clean transition" },
  { time: "27–40s", role: "EXPLAIN", visual: "Demonstrate the idea with a product or screen visual", motion: "Animated callouts, pointer lines and highlighted details" },
  { time: "40–53s", role: "PAYOFF", visual: "Reveal the result and the strongest benefit", motion: "Confident camera move, layered graphics and captions" },
  { time: "53–60s", role: "BRAND", visual: "Close with AH Web Developer branding and a follow prompt", motion: "Logo reveal, clean end card and music resolve" },
];

export default function AIStudioPage() {
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState("60");
  const [style, setStyle] = useState("hybrid");
  const [format, setFormat] = useState("9:16");
  const [scenes, setScenes] = useState([]);
  const [videoName, setVideoName] = useState("");
  const [activeTab, setActiveTab] = useState("create");
  const selectedStyle = useMemo(() => stylesList.find((item) => item.id === style), [style]);

  function createStoryboard() {
    if (!topic.trim()) return;
    setScenes(sceneTemplates.map((scene, index) => ({
      ...scene,
      id: index + 1,
      visual: index === 0 ? `A strong opening about “${topic.trim()}”` : scene.visual,
    })));
    setActiveTab("storyboard");
  }

  return (
    <main className={styles.shell}>
      <header className={styles.header}>
        <a href="/dashboard" className={styles.back}>← <span>ONE POST</span></a>
        <div className={styles.brand}><span className={styles.brandIcon}>✦</span><div><b>AH WEB DEVELOPER</b><small>AI VIDEO STUDIO</small></div></div>
        <span className={styles.preview}>STUDIO PREVIEW</span>
      </header>

      <section className={styles.hero}>
        <div className={styles.eyebrow}>ONE POST · CREATIVE LAB</div>
        <h1>Stories that <span>stop the scroll.</span></h1>
        <p>Plan cinematic 2D + 3D stories, motion callouts and polished social videos from one workspace.</p>
        <div className={styles.heroMeta}><span>◉ Vertical-first</span><span>✦ Story-led</span><span>▣ Multi-platform ready</span></div>
      </section>

      <nav className={styles.tabs} aria-label="Studio sections">
        <button className={activeTab === "create" ? styles.activeTab : ""} onClick={() => setActiveTab("create")}>＋ Create</button>
        <button className={activeTab === "storyboard" ? styles.activeTab : ""} onClick={() => setActiveTab("storyboard")}>▤ Storyboard {scenes.length > 0 && <i>{scenes.length}</i>}</button>
        <button className={activeTab === "upload" ? styles.activeTab : ""} onClick={() => setActiveTab("upload")}>↑ Upload video</button>
      </nav>

      {activeTab === "create" && <section className={styles.workspace}>
        <div className={styles.formPanel}>
          <div className={styles.sectionLabel}>01 · VIDEO BRIEF</div>
          <h2>What story are we creating?</h2>
          <label className={styles.fieldLabel} htmlFor="topic">Video topic or idea</label>
          <textarea id="topic" value={topic} onChange={(event) => setTopic(event.target.value)} placeholder="Example: How AI helps build a professional website..." rows={4} />
          <div className={styles.twoFields}>
            <div><label className={styles.fieldLabel} htmlFor="duration">Duration</label><select id="duration" value={duration} onChange={(event) => setDuration(event.target.value)}><option value="30">30 seconds</option><option value="60">60 seconds</option><option value="90">90 seconds</option></select></div>
            <div><label className={styles.fieldLabel} htmlFor="format">Video format</label><select id="format" value={format} onChange={(event) => setFormat(event.target.value)}><option>9:16</option><option>16:9</option><option>1:1</option></select></div>
          </div>
          <div className={styles.sectionLabel}>02 · VISUAL DIRECTION</div>
          <div className={styles.styleGrid}>
            {stylesList.map((item) => <button type="button" key={item.id} onClick={() => setStyle(item.id)} className={style === item.id ? styles.styleSelected : styles.styleCard}><span>{item.mark}</span><b>{item.name}</b><small>{item.detail}</small></button>)}
          </div>
          <button className={styles.primary} onClick={createStoryboard} disabled={!topic.trim()}>Create storyboard <span>→</span></button>
          <p className={styles.hint}>This first workspace creates an editable scene plan. Actual AI video generation will activate after a video provider and secure server-side API connection are configured.</p>
        </div>
        <aside className={styles.sidePanel}>
          <div className={styles.previewCanvas}><div className={styles.canvasGlow}></div><div className={styles.canvasOrb}>✦</div><div className={styles.canvasTitle}>YOUR STORY<br/><b>STARTS HERE</b></div><span className={styles.canvasTag}>AH WEB DEVELOPER</span></div>
          <div className={styles.summary}>
            <div className={styles.sectionLabel}>YOUR VIDEO SETTINGS</div>
            <div><span>Visual style</span><b>{selectedStyle?.name}</b></div>
            <div><span>Duration</span><b>{duration} seconds</b></div>
            <div><span>Aspect ratio</span><b>{format}</b></div>
            <div><span>Export target</span><b>1080p · planned</b></div>
          </div>
          <div className={styles.note}><b>Professional workflow</b><p>Build short scenes, keep character design consistent, then assemble voice, music, captions and transitions into one final video.</p></div>
        </aside>
      </section>}

      {activeTab === "storyboard" && <section className={styles.storyPanel}>
        <div className={styles.storyHead}><div><div className={styles.sectionLabel}>03 · SCENE PLAN</div><h2>Your storyboard</h2><p>{topic || "Add a topic in Create to begin."} · {duration}s · {selectedStyle?.name}</p></div><button onClick={() => setActiveTab("create")}>Edit brief</button></div>
        {scenes.length === 0 ? <div className={styles.empty}>No storyboard yet. Add a topic and create your first scene plan.</div> : <div className={styles.sceneList}>{scenes.map((scene) => <article className={styles.scene} key={scene.id}><div className={styles.sceneNumber}>{String(scene.id).padStart(2,"0")}</div><div className={styles.sceneBody}><div className={styles.sceneMeta}><b>{scene.role}</b><span>{scene.time}</span></div><h3>{scene.visual}</h3><p>{scene.motion}</p></div><span className={styles.sceneType}>{scene.id % 3 === 0 ? "CALLOUT" : scene.id % 2 === 0 ? "2D STORY" : "3D / HYBRID"}</span></article>)}</div>}
        <div className={styles.notice}>Storyboard planning is available in this preview. Scene rendering, voice generation and final MP4 export need connected generation services and processing.</div>
      </section>}

      {activeTab === "upload" && <section className={styles.uploadPanel}>
        <div className={styles.sectionLabel}>04 · YOUR OWN VIDEO</div><h2>Bring a video into ONE POST</h2><p>Choose a video from your Android phone to prepare it for the existing publishing workflow.</p>
        <label className={styles.dropzone}><input type="file" accept="video/*" onChange={(event) => setVideoName(event.target.files?.[0]?.name || "")}/><span className={styles.uploadIcon}>↑</span><b>{videoName || "Tap to choose a video"}</b><small>MP4, MOV or another supported phone video format</small></label>
        {videoName && <div className={styles.uploadSuccess}>Selected: {videoName}. This preview has selected the file locally; cloud upload and publishing are not connected yet.</div>}
        <a href="/upload" className={styles.secondary}>Continue to ONE POST composer →</a>
      </section>}

      <footer className={styles.footer}>AH WEB DEVELOPER · AI VIDEO STUDIO · PART OF ONE POST</footer>
    </main>
  );
}

"use client";

import styles from "./dashboard.module.css";

const tools = [
  { icon: "✦", title: "Create Post", text: "Upload once and prepare platform-specific captions.", href: "/upload", tone: "violet", action: "Start creating" },
  { icon: "🎬", title: "AH AI Video Studio", text: "Plan 2D + 3D stories, animated callouts and professional video scenes.", href: "/ai-studio", tone: "cyan", action: "Open Video Studio", tag: "NEW" },
  { icon: "◈", title: "Post Quality Checker", text: "Review media selection, captions, hashtags and format choices.", href: "/upload#quality-checker", tone: "cyan", action: "Check a draft", tag: "READY" },
  { icon: "▧", title: "Gallery", text: "Browse your saved creative assets and previews.", href: "/gallery", tone: "blue", action: "Open gallery" },
  { icon: "▥", title: "Analytics", text: "A home for performance insights when platform data is connected.", href: "/history", tone: "green", action: "View activity", tag: "PLANNED" },
  { icon: "◷", title: "Schedule", text: "Organize ideas and upcoming publishing dates.", href: "/schedule", tone: "orange", action: "Plan content" },
  { icon: "⚙", title: "Settings", text: "Manage your workspace preferences.", href: "/login", tone: "pink", action: "Open settings", tag: "BASIC" },
];

const platforms = [
  ["Instagram", "IG"], ["TikTok", "♪"], ["YouTube", "▶"], ["Facebook", "f"],
  ["LinkedIn", "in"], ["Pinterest", "P"], ["X", "𝕏"], ["Threads", "@"], ["Snapchat", "S"],
];

export default function DashboardPage() {
  return (
    <main className={styles.shell}>
      <aside className={styles.sidebar}>
        <a className={styles.logo} href="/"><span className={styles.logoMark}>↗</span><span>ONE <b>POST</b><small>Post smarter. Grow faster.</small></span></a>
        <div className={styles.navLabel}>WORKSPACE</div>
        <nav className={styles.nav}>
          <a className={styles.active} href="/dashboard"><span>▦</span> Dashboard</a>
          <a href="/upload"><span>＋</span> Create Post</a>
          <a href="/ai-studio"><span>🎬</span> AI Video Studio <i>NEW</i></a>
          <a href="/upload#quality-checker"><span>✓</span> Quality Checker <i>NEW</i></a>
          <a href="/gallery"><span>▧</span> Gallery</a>
          <a href="/schedule"><span>◷</span> Content Calendar</a>
          <a href="/history"><span>▤</span> Post History</a>
        </nav>
        <div className={styles.sidePromo}>
          <div className={styles.crown}>♛</div><b>Premium is coming</b>
          <p>Higher-resolution export and advanced tools will be introduced after secure payment setup.</p>
          <span>PREMIUM · PLANNED</span>
        </div>
        <div className={styles.sideFoot}><span className={styles.logoMark}>↗</span><span>ONE POST<small>Creator workspace</small></span></div>
      </aside>

      <section className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.search}><span>⌕</span><input aria-label="Search workspace" placeholder="Search tools and features..." /></div>
          <div className={styles.topActions}><span className={styles.status}><i /> Workspace preview</span><a className={styles.profile} href="/login"><span className={styles.avatar}>OP</span><span>Creator account<small>Sign in / Sign up</small></span><b>⌄</b></a></div>
        </header>

        <div className={styles.content}>
          <section className={styles.hero}>
            <div className={styles.heroText}>
              <div className={styles.eyebrow}><i /> YOUR SOCIAL CONTENT WORKSPACE</div>
              <h1>ONE <span>POST</span></h1>
              <h2>Post smarter. <em>Grow faster.</em></h2>
              <p>Create one post and prepare it for multiple social platforms with a focused creator workspace.</p>
              <div className={styles.heroButtons}><a href="/upload" className={styles.primaryButton}>＋ Start creating <b>→</b></a><a href="/#features" className={styles.secondaryButton}>Explore features</a></div>
            </div>
            <div className={styles.heroArt} aria-hidden="true">
              <div className={styles.glow} /><div className={styles.planet}>✦</div><div className={styles.floatIcon + " " + styles.insta}>◎</div><div className={styles.floatIcon + " " + styles.tiktok}>♪</div><div className={styles.floatIcon + " " + styles.youtube}>▶</div>
              <div className={styles.artCard}><div className={styles.artOrb}>↗</div><b>CREATE</b><span>BEYOND LIMITS</span><small>ONE POST · ONE WORKSPACE</small></div>
            </div>
            <div className={styles.planCard}><div className={styles.planTop}><span>YOUR PLAN</span><b>FREE</b></div><h3>Free Plan</h3><p>Use the creator workspace at no cost.</p><div className={styles.planLine}><span>Available export limit</span><b>Up to 1080p</b></div><div className={styles.planBar}><i /></div><small>2K / 4K Premium access is not active yet.</small></div>
          </section>

          <div className={styles.sectionHead}><div><span>YOUR CREATOR TOOLS</span><h2>Everything in one place</h2></div><a href="/upload">Open composer ↗</a></div>
          <section className={styles.toolGrid}>
            {tools.map((tool, index) => <a href={tool.href} key={tool.title} className={styles.toolCard}>
              <div className={styles.toolTop}><span className={styles[tool.tone]}>{tool.icon}</span>{tool.tag && <i>{tool.tag}</i>}</div>
              <h3>{tool.title}</h3><p>{tool.text}</p><b>{tool.action} <span>→</span></b>
            </a>)}
          </section>

          <section className={styles.platformPanel}>
            <div><span className={styles.kicker}>ONE WORKFLOW · MULTIPLE CHANNELS</span><h2>Prepare content for your platforms</h2><p>Choose channels in the composer and customize each post before publishing.</p></div>
            <div className={styles.platforms}>{platforms.map(([name, mark]) => <div key={name}><b>{mark}</b><span>{name}</span></div>)}</div>
          </section>

          <section className={styles.bottomGrid}>
            <div className={styles.qualityPanel}><div className={styles.qualityIcon}>✓</div><div><span className={styles.kicker}>BEFORE YOU PUBLISH</span><h3>Check your post quality</h3><p>Review your selected media, captions, hashtags and platform settings.</p><a href="/upload">Open Quality Checker →</a></div></div>
            <div className={styles.tipPanel}><span className={styles.kicker}>CREATOR TIP</span><h3>One upload. Different stories.</h3><p>Customize the caption and format for each audience instead of copying the same post everywhere.</p></div>
          </section>
          <footer className={styles.footer}>© {new Date().getFullYear()} ONE POST · Workspace preview. Direct publishing, cloud storage, analytics and AI enhancement require their respective secure integrations.</footer>
        </div>
      </section>
    </main>
  );
}

const platforms = [
  { name: "Instagram", slug: "instagram", color: "#E4405F" },
  { name: "TikTok", slug: "tiktok", color: "#25F4EE" },
  { name: "YouTube", slug: "youtube", color: "#FF0033" },
  { name: "Facebook", slug: "facebook", color: "#1877F2" },
  { name: "LinkedIn", slug: "linkedin", color: "#0A66C2" },
  { name: "Pinterest", slug: "pinterest", color: "#BD081C" },
  { name: "X", slug: "x", color: "#111111" },
  { name: "Threads", slug: "threads", color: "#111111" },
  { name: "Snapchat", slug: "snapchat", color: "#F5C518" },
];

const features = [
  ["📸", "Media Library", "Keep your creative assets organized in one workspace."],
  ["🎬", "Post Composer", "Prepare one post, then select the social platforms you want to target."],
  ["✦", "Intelligence Mode", "A planned AI-assisted workspace for smarter captions, content ideas and platform-specific drafts."],
  ["📅", "Content Calendar", "Plan upcoming content and publishing dates."],
  ["✍️", "Caption Studio", "Draft captions and discover relevant hashtag ideas."],
  ["📊", "Performance Overview", "Review publishing activity and available insights."],
  ["💎", "Credit Wallet", "See your credit balance and usage once enabled."],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <nav className="container nav">
          <a className="brand" href="/"><span>ONE</span> POST</a>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#platforms">Platforms</a>
            <a href="#how">How it works</a>
          </div>
          <div className="nav-actions">
            <a className="btn btn-quiet" href="/login">Log in</a>
            <a className="btn btn-primary" href="/signup">Get started</a>
          </div>
        </nav>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse-dot" /> YOUR SOCIAL CONTENT WORKSPACE</div>
          <h1>One place for<br /><span className="gradient-text">every post.</span></h1>
          <p className="hero-lead">Create one post and prepare it for all your social channels from a single workspace. Plan, customize and organize your content with ONE POST.</p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-large" href="/signup">Create your free account <span>→</span></a>
            <a className="text-link" href="#features">Explore features <span>↓</span></a>
          </div>
          <div className="hero-note"><span>✦</span> One upload. Multiple platforms. One workspace.</div>
        </div>
        <div className="hero-visual" aria-label="ONE POST workspace preview">
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="preview-window">
            <div className="preview-top"><div className="window-dots"><i /><i /><i /></div><span>ONE POST / WORKSPACE</span><b>•••</b></div>
            <div className="preview-body">
              <aside className="preview-sidebar"><div className="mini-brand">OP</div><span className="side-active">▦</span><span>▣</span><span>◷</span><span>⚙</span></aside>
              <div className="preview-main">
                <div className="preview-heading"><div><small>YOUR OVERVIEW</small><h3>Good things are<br />ready to publish.</h3></div><div className="avatar">OP</div></div>
                <div className="preview-stats"><div><small>Draft posts</small><strong>08</strong></div><div><small>Scheduled</small><strong>04</strong></div></div>
                <div className="preview-post"><div className="post-thumb">✦</div><div><b>Summer collection</b><small>Draft · Updated recently</small></div><span className="status-pill">Draft</span></div>
                <div className="preview-post"><div className="post-thumb thumb-purple">◈</div><div><b>Behind the scenes</b><small>Planning · Social campaign</small></div><span className="status-pill status-blue">Plan</span></div>
              </div>
            </div>
            <div className="preview-caption">Workspace concept preview · Sample data</div>
          </div>
        </div>
      </section>

      <section className="platform-strip" id="platforms">
        <div className="container platform-inner">
          <p>ONE POST · MULTI-PLATFORM WORKFLOW</p>
          <div className="platform-list">
            {platforms.map((p) => (
              <span key={p.name} className="platform-brand">
                <img src={`https://cdn.simpleicons.org/${p.slug}/${p.color.replace("#", "")}`} alt="" width="20" height="20" loading="lazy" />
                {p.name}
              </span>
            ))}
          </div>
          <small>Connect and publish availability depends on each platform’s official API, account permissions and approval.</small>
        </div>
      </section>

      <section className="section container" id="features">
        <div className="section-heading"><div><div className="eyebrow">A BETTER WAY TO CREATE</div><h2>Everything starts<br />with <span className="gradient-text">one workspace.</span></h2></div><p>Keep the busywork together, so you can spend more time making content your audience loves.</p></div>
        <div className="feature-grid">{features.map(([icon,title,desc],i) => <article className="feature-card" key={title}><div className="feature-icon">{icon}</div><span className="feature-number">{String(i+1).padStart(2,"0")}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>

      <section className="section workflow-section" id="how"><div className="container">
        <div className="section-heading centered"><div><div className="eyebrow">SIMPLE BY DESIGN</div><h2>From idea to <span className="gradient-text">publish.</span></h2></div><p>A clear workflow helps you stay organized at every step.</p></div>
        <div className="steps-grid"><div className="step-card"><b>01</b><h3>Prepare</h3><p>Add your media and shape your post.</p></div><div className="step-card"><b>02</b><h3>Customize</h3><p>Write a caption and choose one or more platforms.</p></div><div className="step-card"><b>03</b><h3>Manage</h3><p>Review your plan and publish when official integrations are available.</p></div></div>
      </div></section>

      <section className="cta-section container"><div className="cta-card"><div className="eyebrow">YOUR NEXT POST STARTS HERE</div><h2>Make room for<br /><span className="gradient-text">more creativity.</span></h2><p>Set up your ONE POST workspace and get your content organized.</p><a className="btn btn-primary btn-large" href="/signup">Get started for free <span>→</span></a></div></section>

      <footer className="site-footer"><div className="container footer-inner"><a className="brand" href="/"><span>ONE</span> POST</a><p>One Upload. Multiple Platforms.</p><small>© {new Date().getFullYear()} ONE POST. All rights reserved.</small></div></footer>
    </main>
  );
}

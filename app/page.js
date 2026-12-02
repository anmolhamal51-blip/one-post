const platforms = [
  { name: "TikTok", icon: "♪", color: "#25F4EE" },
  { name: "Instagram", icon: "◎", color: "#E879F9" },
  { name: "YouTube", icon: "▶", color: "#FF4444" },
  { name: "Facebook", icon: "f", color: "#60A5FA" },
  { name: "LinkedIn", icon: "in", color: "#38BDF8" },
];

const features = [
  ["📸", "Media Library", "Keep your creative assets organized in one workspace."],
  ["🎬", "Post Composer", "Prepare images, videos, captions and hashtags."],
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
          <p className="hero-lead">Plan, prepare and organize your social content with a calmer, clearer workflow. Create once, then manage your publishing process from ONE POST.</p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-large" href="/signup">Create your free account <span>→</span></a>
            <a className="text-link" href="#features">Explore features <span>↓</span></a>
          </div>
          <div className="hero-note"><span>✦</span> Built for creators, teams and growing brands</div>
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
          <p>DESIGNED AROUND YOUR SOCIAL WORKFLOW</p>
          <div className="platform-list">{platforms.map((p) => <span key={p.name}><b style={{color:p.color}}>{p.icon}</b>{p.name}</span>)}</div>
          <small>Account connections and publishing depend on each platform’s official API and approval.</small>
        </div>
      </section>

      <section className="section container" id="features">
        <div className="section-heading"><div><div className="eyebrow">A BETTER WAY TO CREATE</div><h2>Everything starts<br />with <span className="gradient-text">one workspace.</span></h2></div><p>Keep the busywork together, so you can spend more time making content your audience loves.</p></div>
        <div className="feature-grid">{features.map(([icon,title,desc],i) => <article className="feature-card" key={title}><div className="feature-icon">{icon}</div><span className="feature-number">0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>

      <section className="section workflow-section" id="how"><div className="container">
        <div className="section-heading centered"><div><div className="eyebrow">SIMPLE BY DESIGN</div><h2>From idea to <span className="gradient-text">publish.</span></h2></div><p>A clear workflow helps you stay organized at every step.</p></div>
        <div className="steps-grid"><div className="step-card"><b>01</b><h3>Prepare</h3><p>Add your media and shape your post.</p></div><div className="step-card"><b>02</b><h3>Customize</h3><p>Write a caption and choose your platforms.</p></div><div className="step-card"><b>03</b><h3>Manage</h3><p>Review your plan and publish when integrations are available.</p></div></div>
      </div></section>

      <section className="cta-section container"><div className="cta-card"><div className="eyebrow">YOUR NEXT POST STARTS HERE</div><h2>Make room for<br /><span className="gradient-text">more creativity.</span></h2><p>Set up your ONE POST workspace and get your content organized.</p><a className="btn btn-primary btn-large" href="/signup">Get started for free <span>→</span></a></div></section>

      <footer className="site-footer"><div className="container footer-inner"><a className="brand" href="/"><span>ONE</span> POST</a><p>One Upload. Multiple Platforms.</p><small>© {new Date().getFullYear()} ONE POST. All rights reserved.</small></div></footer>
    </main>
  );
}

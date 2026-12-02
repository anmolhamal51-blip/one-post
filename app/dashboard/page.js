const items = [
  { icon: "＋", title: "Create a post", description: "Upload a video or image and prepare separate content for every channel.", href: "/upload", primary: true },
  { icon: "▣", title: "Media library", description: "Your future home for saved photos and videos.", href: "/gallery" },
  { icon: "◷", title: "Content calendar", description: "Plan your publishing dates and campaigns.", href: "/schedule" },
  { icon: "▤", title: "Post history", description: "Review saved drafts and publishing activity.", href: "/history" },
];

export default function DashboardPage() {
  return (
    <main className="dashboard-shell">
      <header className="dashboard-topbar">
        <a className="brand" href="/"><span>ONE</span> POST</a>
        <div><span className="online-dot" /> YOUR CREATOR WORKSPACE <a href="/">Home ↗</a></div>
      </header>
      <div className="dashboard-wrap">
        <section className="dashboard-welcome">
          <div><div className="eyebrow">YOUR CREATOR SPACE</div><h1>Make your next post <span className="gradient-text">count.</span></h1><p>One media upload. Separate content for every social channel. All organized in one place.</p></div>
          <a className="btn btn-primary btn-large" href="/upload">＋ Create a post</a>
        </section>
        <section className="dashboard-quickstart">
          <div className="quickstart-icon">▶</div><div><span className="section-kicker">START HERE</span><h2>Upload your video or photo</h2><p>Choose Instagram, TikTok, YouTube, Facebook and more. Add a unique title, caption and hashtags for each platform.</p></div><a href="/upload">Open composer →</a>
        </section>
        <div className="dashboard-section-title"><div><span className="section-kicker">YOUR TOOLS</span><h2>Workspace</h2></div><span>4 modules</span></div>
        <section className="dashboard-tool-grid">
          {items.map((item,index)=><a key={item.title} href={item.href} className={item.primary ? "dashboard-tool primary-tool" : "dashboard-tool"}><span className="tool-index">0{index+1}</span><span className="tool-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.description}</p><b>Open tool ↗</b></a>)}
        </section>
        <section className="dashboard-platforms"><div><span className="section-kicker">MULTI-PLATFORM</span><h2>One post. Nine channels.</h2><p>Prepare content for all these platforms in one composer.</p></div><div className="dashboard-platform-list">{["Instagram","TikTok","YouTube","Facebook","LinkedIn","Pinterest","X","Threads","Snapchat"].map((name)=><span key={name}>{name}</span>)}</div></section>
        <p className="dashboard-disclaimer">Workspace preview: drafts can currently be saved in this browser. Cloud media storage, account sign-in, AI generation and direct social publishing still require secure backend services and official platform approvals.</p>
      </div>
    </main>
  );
}

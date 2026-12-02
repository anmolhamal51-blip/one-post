const items = [
  { icon: "＋", title: "Create a post", description: "Prepare a new social post.", href: "/upload" },
  { icon: "▣", title: "Media library", description: "View your media workspace.", href: "/gallery" },
  { icon: "◷", title: "Content calendar", description: "Plan upcoming content.", href: "/schedule" },
  { icon: "▤", title: "Post history", description: "Review publishing activity.", href: "/history" },
];

export default function DashboardPage() {
  return (
    <main className="container" style={{paddingTop:40,paddingBottom:80}}>
      <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,borderBottom:"1px solid var(--line)",paddingBottom:20}}>
        <a className="brand" href="/"><span>ONE</span> POST</a>
        <a className="btn btn-quiet" href="/">← Home</a>
      </header>
      <section style={{padding:"55px 0 30px"}}>
        <div className="eyebrow">YOUR CREATOR SPACE</div>
        <h1 style={{font:"700 clamp(36px,5vw,54px) 'Space Grotesk'",marginTop:12}}>Workspace overview</h1>
        <p style={{color:"var(--muted)",marginTop:10}}>Your content tools, gathered in one place.</p>
      </section>
      <div className="setup-note" role="status">Dashboard preview only. Secure sign-in, personal data, saved posts and connected accounts are not active yet. Please do not enter private information here.</div>
      <section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:15,marginTop:25}}>
        {items.map(item=><a key={item.title} href={item.href} className="feature-card" style={{minHeight:165}}><div style={{fontSize:27,color:"#9ebaff"}}>{item.icon}</div><h2 style={{font:"600 18px 'Space Grotesk'",marginTop:16}}>{item.title}</h2><p style={{color:"var(--muted)",fontSize:12,marginTop:6}}>{item.description}</p><span style={{display:"inline-block",marginTop:15,color:"#9fc3ff",fontSize:12}}>Open workspace →</span></a>)}
      </section>
      <section style={{marginTop:35,padding:24,border:"1px solid var(--line)",borderRadius:18,background:"var(--surface)"}}>
        <h2 style={{font:"600 20px 'Space Grotesk'"}}>Connect your social accounts</h2>
        <p style={{color:"var(--muted)",fontSize:13,marginTop:8}}>Official platform connections will be added after the required developer app approvals and secure authentication setup.</p>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:18}}>{["Instagram","Facebook","TikTok","YouTube","LinkedIn"].map(p=><span key={p} style={{padding:"8px 13px",border:"1px solid var(--line)",borderRadius:30,fontSize:12,color:"#c3cee6"}}>{p} · Not connected</span>)}</div>
      </section>
    </main>
  );
}
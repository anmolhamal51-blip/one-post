export const metadata = { title: "Content calendar" };

export default function Page() {
  return (
    <main className="container" style={{paddingTop:70,paddingBottom:90,maxWidth:760}}>
      <a className="brand" href="/"><span>ONE</span> POST</a>
      <section className="feature-card" style={{marginTop:45,padding:32}}>
        <div className="eyebrow">WORKSPACE MODULE</div>
        <h1 style={{font:"700 clamp(32px,5vw,46px) 'Space Grotesk'",marginTop:14}}>Content calendar</h1>
        <p style={{color:"var(--muted)",marginTop:14}}>Scheduling tools are being prepared. Automatic publishing requires approved official platform integrations.</p>
        <div className="setup-note">This module is a preview and does not save or publish content yet.</div>
        <a className="btn btn-primary" href="/dashboard" style={{marginTop:24}}>Back to dashboard</a>
      </section>
    </main>
  );
}

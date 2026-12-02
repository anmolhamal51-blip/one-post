export const metadata = { title: "Create a post" };

export default function Page() {
  return (
    <main className="container" style={{paddingTop:70,paddingBottom:90,maxWidth:760}}>
      <a className="brand" href="/"><span>ONE</span> POST</a>
      <section className="feature-card" style={{marginTop:45,padding:32}}>
        <div className="eyebrow">WORKSPACE MODULE</div>
        <h1 style={{font:"700 clamp(32px,5vw,46px) 'Space Grotesk'",marginTop:14}}>Create a post</h1>
        <p style={{color:"var(--muted)",marginTop:14}}>Your post composer is being prepared. Secure media upload, storage and publishing will be enabled after the backend and platform integrations are configured.</p>
        <div className="setup-note">This module is a preview and does not save or publish content yet.</div>
        <a className="btn btn-primary" href="/dashboard" style={{marginTop:24}}>Back to dashboard</a>
      </section>
    </main>
  );
}

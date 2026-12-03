"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";

const labels = {
  facebook: { title: "Facebook + Instagram", detail: "Connect a Facebook Page and an eligible Instagram professional account." },
  threads: { title: "Threads", detail: "Authorize Threads separately using the Threads app credentials." },
  tiktok: { title: "TikTok", detail: "Connect TikTok using Login Kit and request approved video publishing permissions." },
};

export default function ConnectionsPage() {
  const [session, setSession] = useState(null);
  const [connections, setConnections] = useState([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState("");
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  async function refresh() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) { setMessage("Supabase login is not configured yet."); setLoading(false); return; }
    const { data } = await supabase.auth.getSession();
    const current = data.session;
    setSession(current);
    if (!current) { setLoading(false); return; }
    const response = await fetch("/api/meta/connections", {
      headers: { Authorization: "Bearer " + current.access_token },
      cache: "no-store",
    });
    const result = await response.json();
    if (!response.ok) setMessage(result.error || "Could not load connections.");
    else setConnections(result.connections || []);
    setLoading(false);
  }

  useEffect(() => { refresh(); }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("meta") || params.get("tiktok") || "");
  }, []);

  async function connect(provider) {
    if (!session?.access_token) { setMessage("Please log in before connecting an account."); return; }
    setBusy(provider); setMessage("");
    try {
      const endpoint = provider === "tiktok" ? "/api/tiktok/connect" : "/api/meta/connect";
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json", Authorization: "Bearer " + session.access_token },
        body: JSON.stringify({ provider }),
      });
      const result = await response.json();
      if (!response.ok || !result.url) throw new Error(result.error || "Could not start connection.");
      window.location.assign(result.url);
    } catch (error) {
      setMessage(error.message || "Connection could not be started.");
      setBusy("");
    }
  }


  const statusMessage = {
    connected: "Meta account connected. Token is stored encrypted on the server.",
    cancelled: "Authorization was cancelled.",
    invalid_state: "The security check expired. Please try again.",
    not_configured: "Server setup is incomplete. Ask the project administrator to finish the environment variables.",
    connection_failed: "Meta could not be connected. Check the app setup and permissions, then try again.",
    tiktok_connected: "TikTok account connected. Tokens are encrypted and stored on the server.",
    tiktok_cancelled: "TikTok authorization was cancelled.",
    tiktok_invalid_state: "TikTok security check expired. Please try again.",
    tiktok_not_configured: "TikTok server setup is incomplete.",
    tiktok_connection_failed: "TikTok could not be connected. Check app setup and approved permissions.",
  }[query];

  return (
    <main className="auth-page" style={{minHeight:"100vh",padding:"36px 18px"}}>
      <section className="auth-card" style={{width:"min(760px,100%)",margin:"0 auto"}}>
        <a className="brand" href="/dashboard"><span>ONE</span> POST</a>
        <div className="eyebrow" style={{marginTop:32}}>SOCIAL ACCOUNT SETTINGS</div>
        <h1 style={{fontSize:"clamp(30px,5vw,44px)",margin:"12px 0"}}>Connected <span className="gradient-text">platforms</span></h1>
        <p>Authorize each platform securely. ONE POST requests only the permissions shown on that platform’s consent screen.</p>
        {statusMessage && <div className="setup-note" role="status">{statusMessage}</div>}
        {message && <div className="setup-note" role="status">{message}</div>}
        {!session && !loading && <div className="setup-note">Please <a href="/login">log in</a> to manage connected accounts.</div>}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:14,marginTop:24}}>
          {Object.entries(labels).map(([provider,item]) => {
            const connection = connections.find((entry) => entry.provider === provider);
            return <article key={provider} style={{border:"1px solid rgba(132,157,220,.2)",borderRadius:16,padding:18,background:"rgba(16,25,50,.55)"}}>
              <div style={{fontSize:12,color:"#9daed0",textTransform:"uppercase",letterSpacing:1}}>{provider === "facebook" ? "Meta" : provider === "threads" ? "Meta · Threads" : "TikTok"}</div>
              <h2 style={{fontSize:20,margin:"8px 0"}}>{item.title}</h2>
              <p style={{fontSize:13,minHeight:58}}>{item.detail}</p>
              <div style={{fontSize:12,color:connection ? "#8de6bd" : "#9daed0",margin:"12px 0"}}>
                {connection ? "Connected" + (connection.expires_at ? " · Token expiry: " + new Date(connection.expires_at).toLocaleDateString() : "") : "Not connected"}
              </div>
              <button className="btn btn-primary" type="button" disabled={!session || !!busy || loading} onClick={() => connect(provider)}>
                {busy === provider ? (provider === "tiktok" ? "Opening TikTok…" : "Opening Meta…") : connection ? "Reconnect" : "Connect"}
              </button>
            </article>;
          })}
        </div>
        <div className="setup-note" style={{marginTop:22}}>
          <strong>Important:</strong> Facebook and Instagram use the Meta Facebook Login flow here; Threads has its own authorization flow. TikTok uses TikTok Login Kit. Account connection alone does not publish posts: each platform needs its approved publishing permissions and separate publishing implementation.
        </div>
        <p style={{marginTop:22,fontSize:12}}><a href="/dashboard">← Back to dashboard</a></p>
      </section>
    </main>
  );
}

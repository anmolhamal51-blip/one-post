"use client";

import { useState } from "react";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "../../lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const configured = isSupabaseConfigured();

  async function login(event) {
    event.preventDefault();
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return setMessage("Login setup is incomplete. Add the Supabase environment variables in Vercel first.");
    setBusy(true); setMessage("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setMessage(error.message);
    window.location.assign("/dashboard");
  }

  async function googleLogin() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return setMessage("Google login needs Supabase configuration first.");
    setBusy(true); setMessage("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin + "/dashboard" },
    });
    if (error) { setBusy(false); setMessage(error.message); }
  }

  return (
    <main className="auth-page">
      <section className="auth-side">
        <a className="brand" href="/"><span>ONE</span> POST</a>
        <div><div className="eyebrow">WELCOME BACK</div><h1>Your content,<br /><span className="gradient-text">all in sync.</span></h1><p>Return to your creative workspace and keep your social content organized.</p></div>
        <small style={{color:"#7180a2"}}>One Upload. Multiple Platforms.</small>
      </section>
      <section className="auth-main">
        <div className="auth-card">
          <a className="text-link" href="/">← Back to home</a>
          <h2>Welcome back</h2>
          <p>Sign in to continue to your ONE POST workspace.</p>
          <button className="btn btn-quiet" type="button" onClick={googleLogin} disabled={!configured || busy} style={{width:"100%",marginBottom:15}}>
            Continue with Google
          </button>
          <div style={{textAlign:"center",fontSize:10,color:"#7f8eac",marginBottom:14}}>OR CONTINUE WITH EMAIL</div>
          <form className="auth-form" onSubmit={login}>
            <label htmlFor="email">Email address<input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required value={email} onChange={e=>setEmail(e.target.value)} /></label>
            <label htmlFor="password">Password<input id="password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required value={password} onChange={e=>setPassword(e.target.value)} /></label>
            <button className="btn btn-primary" type="submit" disabled={!configured || busy}>{busy ? "Signing in…" : "Login"}</button>
          </form>
          {message && <p role="status" style={{color:"#f0b6c1",fontSize:11,marginTop:14}}>{message}</p>}
          {!configured && <div className="setup-note">Setup needed: add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel Environment Variables. See the repository README.</div>}
          <div className="auth-foot">New to ONE POST? <a href="/signup">Create an account</a></div>
        </div>
      </section>
    </main>
  );
}

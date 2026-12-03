"use client";

import { useState } from "react";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "../../lib/supabase/client";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const configured = isSupabaseConfigured();

  async function signup(event) {
    event.preventDefault();
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return setMessage("Signup setup is incomplete. Add the Supabase environment variables in Vercel first.");
    setBusy(true); setMessage("");
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: window.location.origin + "/dashboard",
      },
    });
    setBusy(false);
    if (error) return setMessage(error.message);
    if (data.session) window.location.assign("/dashboard");
    else setMessage("Account created. Check your email for the confirmation link, then log in.");
  }

  async function googleSignup() {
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
        <div><div className="eyebrow">CREATE YOUR WORKSPACE</div><h1>Make every<br /><span className="gradient-text">post count.</span></h1><p>Bring your content planning into one focused space, built to grow with your ideas.</p></div>
        <small style={{color:"#7180a2"}}>One Upload. Multiple Platforms.</small>
      </section>
      <section className="auth-main">
        <div className="auth-card">
          <a className="text-link" href="/">← Back to home</a>
          <h2>Create your account</h2>
          <p>Start organizing your social content with ONE POST.</p>
          <button className="btn btn-quiet" type="button" onClick={googleSignup} disabled={!configured || busy} style={{width:"100%",marginBottom:15}}>Sign up with Google</button>
          <div style={{textAlign:"center",fontSize:10,color:"#7f8eac",marginBottom:14}}>OR USE EMAIL</div>
          <form className="auth-form" onSubmit={signup}>
            <label htmlFor="name">Full name<input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" required value={name} onChange={e=>setName(e.target.value)} /></label>
            <label htmlFor="email">Email address<input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required value={email} onChange={e=>setEmail(e.target.value)} /></label>
            <label htmlFor="password">Create password<input id="password" name="password" type="password" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" required value={password} onChange={e=>setPassword(e.target.value)} /></label>
            <button className="btn btn-primary" type="submit" disabled={!configured || busy}>{busy ? "Creating account…" : "Create account"}</button>
          </form>
          {message && <p role="status" style={{color:"#b9d1ff",fontSize:11,marginTop:14}}>{message}</p>}
          {!configured && <div className="setup-note">Setup needed: add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel Environment Variables. See the repository README.</div>}
          <div className="auth-foot">Already have an account? <a href="/login">Log in</a></div>
        </div>
      </section>
    </main>
  );
}

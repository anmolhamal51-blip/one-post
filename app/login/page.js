export default function LoginPage() {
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
          <form className="auth-form">
            <label htmlFor="email">Email address<input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            <label htmlFor="password">Password<input id="password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required /></label>
            <button className="btn btn-primary" type="button" disabled aria-disabled="true">Login — setup required</button>
          </form>
          <div className="setup-note">Authentication is not connected yet. Login will be enabled after secure Supabase Auth configuration.</div>
          <div className="auth-foot">New to ONE POST? <a href="/signup">Create an account</a></div>
        </div>
      </section>
    </main>
  );
}

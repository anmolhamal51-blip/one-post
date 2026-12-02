export default function SignupPage() {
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
          <form className="auth-form">
            <label htmlFor="name">Full name<input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
            <label htmlFor="email">Email address<input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            <label htmlFor="password">Create password<input id="password" name="password" type="password" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" required /></label>
            <button className="btn btn-primary" type="button" disabled aria-disabled="true">Create account — setup required</button>
          </form>
          <div className="setup-note">Account creation is not active yet. Secure signup will be enabled after Supabase Auth configuration.</div>
          <div className="auth-foot">Already have an account? <a href="/login">Log in</a></div>
        </div>
      </section>
    </main>
  );
}

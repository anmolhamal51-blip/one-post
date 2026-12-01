
const platforms = [
  { name: "TikTok", icon: "♪", color: "#25F4EE" },
  { name: "Instagram", icon: "◎", color: "#E879F9" },
  { name: "YouTube", icon: "▶", color: "#FF4444" },
  { name: "Facebook", icon: "f", color: "#60A5FA" },
  { name: "LinkedIn", icon: "in", color: "#38BDF8" },
];

const features = [
  { icon: "📸", title: "Image Upload", description: "Upload and organize your images in one workspace." },
  { icon: "🎬", title: "Video Upload", description: "Prepare videos for your connected social platforms." },
  { icon: "🗂️", title: "Media Gallery", description: "Keep your images and videos organized." },
  { icon: "📅", title: "Post Scheduling", description: "Plan posts for supported platforms." },
  { icon: "✍️", title: "Caption & Hashtags", description: "Prepare captions and relevant hashtags." },
  { icon: "📊", title: "Post History", description: "Review your publishing activity." },
  { icon: "🚀", title: "Boost Views Tools", description: "Get content ideas, hashtag tips and posting-time suggestions. No fake views." },
  { icon: "💎", title: "Credit System", description: "Track your available credits and usage." },
];

const creditRules = [
  ["New signup bonus", "70 Credits"],
  ["Daily free credits", "50 Credits"],
  ["First day total", "120 Credits"],
  ["One platform video upload", "10 Credits"],
];

const plans = [
  {
    name: "Free",
    description: "Start creating and managing content.",
    features: ["Daily free credits", "Basic dashboard", "Content preparation"],
  },
  {
    name: "Pro",
    description: "For creators who need more tools.",
    features: ["Higher credit allowance", "Advanced planning", "Growth suggestions"],
  },
  {
    name: "Business",
    description: "For teams and growing businesses.",
    features: ["Business workspace", "Team tools (planned)", "Advanced reports (planned)"],
  },
];

export default function Home() {
  return (
    <main style={{ overflow: "hidden" }}>
      <header style={{
        borderBottom: "1px solid rgba(96,165,250,.18)",
        background: "rgba(5,8,22,.96)",
        position: "sticky",
        top: 0,
        zIndex: 10,
        backdropFilter: "blur(15px)",
      }}>
        <nav className="container" style={{
          minHeight: 76,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
        }}>
          <a href="/" style={{ fontSize: 25, fontWeight: 900 }}>
            <span className="gradient-text">ONE POST</span>
          </a>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="#features">Features</a>
            <a href="#platforms">Platforms</a>
            <a href="#credits">Credits</a>
            <a href="#boost">Boost Views</a>
            <a href="#plans">Plans</a>
            <a href="/dashboard">Dashboard</a>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <a href="/login" className="btn">Login</a>
            <a href="/signup" className="btn btn-primary">Get Started</a>
          </div>
        </nav>
      </header>

      <section className="container" style={{
        paddingTop: 90,
        paddingBottom: 85,
        textAlign: "center",
      }}>
        <div style={{
          display: "inline-block",
          padding: "8px 16px",
          border: "1px solid rgba(96,165,250,.3)",
          borderRadius: 30,
          color: "#67E8F9",
          marginBottom: 25,
        }}>
          ✦ YOUR ALL-IN-ONE SOCIAL WORKSPACE
        </div>

        <h1 style={{
          fontSize: "clamp(42px, 8vw, 76px)",
          fontWeight: 900,
          lineHeight: 1.12,
          maxWidth: 850,
          margin: "0 auto 24px",
        }}>
          One Upload.
          <br />
          <span className="gradient-text">Multiple Platforms.</span>
        </h1>

        <p style={{
          color: "var(--text-muted)",
          maxWidth: 620,
          margin: "0 auto 32px",
          fontSize: 17,
        }}>
          Prepare, organize and manage your social media content
          from one powerful workspace.
        </p>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: 14,
          flexWrap: "wrap",
        }}>
          <a href="/signup" className="btn btn-primary">Start Free →</a>
          <a href="/dashboard" className="btn">Open Dashboard →</a>
        </div>

        <div style={{
          margin: "55px auto 0",
          maxWidth: 850,
          padding: 25,
          borderRadius: 24,
          border: "1px solid var(--border)",
          background: "linear-gradient(135deg, rgba(37,99,235,.15), rgba(147,51,234,.15))",
        }}>
          <p style={{ color: "#A5B4FC", marginBottom: 20 }}>
            YOUR SOCIAL PLATFORMS
          </p>
          <div style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 25,
          }}>
            {platforms.map((platform) => (
              <div key={platform.name} style={{ minWidth: 85, textAlign: "center" }}>
                <div style={{
                  fontSize: 34,
                  fontWeight: 900,
                  color: platform.color,
                }}>
                  {platform.icon}
                </div>
                <div style={{ fontSize: 13 }}>{platform.name}</div>
              </div>
            ))}
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 18 }}>
            Publishing availability depends on each platform's official API and account permissions.
          </p>
        </div>
      </section>

      <section id="features" className="container" style={{
        paddingTop: 65,
        paddingBottom: 75,
      }}>
        <div style={{ textAlign: "center", marginBottom: 38 }}>
          <p className="gradient-text" style={{ fontWeight: 800 }}>POWERFUL FEATURES</p>
          <h2 style={{ fontSize: 34, marginTop: 10 }}>Everything in One Place</h2>
          <p style={{ color: "var(--text-muted)", marginTop: 10 }}>
            Your content workflow, organized in one workspace.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: 18,
        }}>
          {features.map((feature) => (
            <article key={feature.title} className="card">
              <div style={{ fontSize: 35, marginBottom: 14 }}>{feature.icon}</div>
              <h3 style={{ fontSize: 19, marginBottom: 8 }}>{feature.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="credits" className="container" style={{
        paddingTop: 55,
        paddingBottom: 75,
      }}>
        <div className="card" style={{
          background: "linear-gradient(120deg, rgba(37,99,235,.18), rgba(147,51,234,.18))",
        }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <p className="gradient-text" style={{ fontWeight: 800 }}>ONE POST REWARDS</p>
            <h2 style={{ fontSize: 32, marginTop: 10 }}>Free Daily Credits</h2>
            <p style={{ color: "var(--text-muted)", marginTop: 10 }}>
              Start with free credits and track your usage.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
            gap: 14,
          }}>
            {creditRules.map(([label, amount]) => (
              <div key={label} style={{
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: 20,
                textAlign: "center",
                background: "rgba(5,8,22,.45)",
              }}>
                <p style={{ color: "var(--text-muted)", fontSize: 14 }}>{label}</p>
                <h3 className="gradient-text" style={{ fontSize: 27, marginTop: 8 }}>
                  {amount}
                </h3>
              </div>
            ))}
          </div>

          <p style={{
            color: "var(--text-muted)",
            textAlign: "center",
            fontSize: 13,
            marginTop: 20,
          }}>
            Proposed credit rules. Actual credit deduction will work after secure database integration.
          </p>
          <div style={{ textAlign: "center", marginTop: 22 }}>
            <a href="/signup" className="btn btn-primary">Create Free Account →</a>
          </div>
        </div>
      </section>

      <section id="boost" className="container" style={{
        paddingTop: 45,
        paddingBottom: 75,
      }}>
        <div className="card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 42 }}>🚀</div>
          <h2 style={{ fontSize: 30, marginTop: 12 }}>Boost Your Content Reach</h2>
          <p style={{
            color: "var(--text-muted)",
            maxWidth: 650,
            margin: "12px auto 22px",
          }}>
            Improve your content strategy with hashtag ideas, caption tips,
            posting-time suggestions and performance tracking.
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: 13 }}>
            No fake views, bots or guaranteed engagement. Real reach depends on your content and audience.
          </p>
          <div style={{ marginTop: 24 }}>
            <a href="/dashboard" className="btn btn-primary">Explore Dashboard →</a>
          </div>
        </div>
      </section>

      <section id="platforms" className="container" style={{
        paddingTop: 45,
        paddingBottom: 75,
      }}>
        <div className="card" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 30, marginBottom: 15 }}>
            Your Platforms. One Workspace.
          </h2>
          <p style={{ color: "var(--text-muted)", marginBottom: 25 }}>
            Connect supported accounts through official authorization.
          </p>
          <div style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 12,
          }}>
            {platforms.map((platform) => (
              <span key={platform.name} style={{
                padding: "10px 16px",
                borderRadius: 30,
                border: "1px solid var(--border)",
              }}>
                {platform.icon} {platform.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="plans" className="container" style={{
        paddingTop: 45,
        paddingBottom: 75,
      }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <p className="gradient-text" style={{ fontWeight: 800 }}>SIMPLE PLANS</p>
          <h2 style={{ fontSize: 32, marginTop: 10 }}>Choose Your Workspace</h2>
          <p style={{ color: "var(--text-muted)", marginTop: 10 }}>
            Plan preview — subscriptions and payments are not active yet.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 18,
        }}>
          {plans.map((plan) => (
            <div key={plan.name} className="card">
              <h3 style={{ fontSize: 23 }}>{plan.name}</h3>
              <p style={{ color: "var(--text-muted)", marginTop: 8 }}>
                {plan.description}
              </p>
              <ul style={{ paddingLeft: 20, marginTop: 18 }}>
                {plan.features.map((item) => (
                  <li key={item} style={{ marginBottom: 10 }}>{item}</li>
                ))}
              </ul>
              <a href="/signup" className="btn" style={{
                display: "inline-block",
                marginTop: 12,
              }}>
                Get Started
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="container" style={{
        paddingTop: 45,
        paddingBottom: 75,
      }}>
        <h2 style={{ textAlign: "center", fontSize: 32, marginBottom: 30 }}>
          How ONE POST Works
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: 18,
        }}>
          {[
            ["01", "Upload", "Choose your image or video."],
            ["02", "Customize", "Prepare captions and hashtags."],
            ["03", "Publish", "Select authorized platforms and publish."],
          ].map(([number, title, description]) => (
            <div className="card" key={number}>
              <span className="gradient-text" style={{ fontSize: 30, fontWeight: 900 }}>
                {number}
              </span>
              <h3 style={{ marginTop: 12 }}>{title}</h3>
              <p style={{ color: "var(--text-muted)", marginTop: 8 }}>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="get-started" className="container" style={{
        paddingTop: 35,
        paddingBottom: 85,
      }}>
        <div className="card" style={{
          textAlign: "center",
          padding: "45px 20px",
          background: "linear-gradient(120deg, rgba(37,99,235,.2), rgba(147,51,234,.2))",
        }}>
          <h2 style={{ fontSize: 32, marginBottom: 12 }}>
            Start Your ONE POST Journey
          </h2>
          <p style={{ color: "var(--text-muted)", marginBottom: 25 }}>
            One Upload. Multiple Platforms.
          </p>
          <a href="/signup" className="btn btn-primary">
            Create Your Account →
          </a>
          <p style={{ marginTop: 18 }}>
            <a href="/dashboard">Open Dashboard</a>
          </p>
        </div>
      </section>

      <footer style={{
        borderTop: "1px solid var(--border)",
        padding: "28px 12px",
        textAlign: "center",
        color: "var(--text-muted)",
        fontSize: 13,
      }}>
        <p>© {new Date().getFullYear()} ONE POST. All rights reserved.</p>
        <p style={{ marginTop: 6 }}>One Upload. Multiple Platforms.</p>
      </footer>
    </main>
  );
   }
  

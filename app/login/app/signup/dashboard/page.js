
const platforms = [
  "Instagram",
  "Facebook",
  "TikTok",
  "YouTube",
  "LinkedIn",
];

const stats = [
  ["Total Posts", "0"],
  ["Scheduled", "0"],
  ["Published", "0"],
  ["Connected Platforms", "0"],
];

export default function DashboardPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#050816",
        color: "white",
        padding: "24px 16px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "auto" }}>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
          }}
        >
          <h1>
            <span style={{ color: "#8b7cff" }}>ONE</span> POST
          </h1>
          <a href="/" style={{ color: "#a99cff" }}>
            Back to Home
          </a>
        </header>

        <section style={{ marginTop: "45px" }}>
          <p style={{ color: "#9b8cff" }}>YOUR WORKSPACE</p>
          <h2 style={{ fontSize: "32px" }}>Dashboard</h2>
          <p style={{ color: "#aab3cc" }}>
            Manage your social media content in one place.
          </p>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
            gap: "15px",
            marginTop: "30px",
          }}
        >
          {stats.map(([label, value]) => (
            <div
              key={label}
              style={{
                background: "#0d1428",
                border: "1px solid #26345c",
                borderRadius: "14px",
                padding: "20px",
              }}
            >
              <p style={{ color: "#aab3cc", fontSize: "14px" }}>
                {label}
              </p>
              <h2 style={{ fontSize: "30px" }}>{value}</h2>
            </div>
          ))}
        </section>

        <section style={{ marginTop: "35px" }}>
          <h2>Quick Actions</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "15px",
              marginTop: "15px",
            }}
          >
            <a href="/upload" style={actionStyle}>
              <h3>＋ Create Post</h3>
              <p style={mutedStyle}>Upload an image or video</p>
            </a>

            <a href="/gallery" style={actionStyle}>
              <h3>▣ My Gallery</h3>
              <p style={mutedStyle}>View your media collection</p>
            </a>

            <a href="/schedule" style={actionStyle}>
              <h3>◷ Schedule Posts</h3>
              <p style={mutedStyle}>Plan your content</p>
            </a>

            <a href="/history" style={actionStyle}>
              <h3>▤ Post History</h3>
              <p style={mutedStyle}>View your post activity</p>
            </a>
          </div>
        </section>

        <section style={{ marginTop: "35px" }}>
          <h2>Social Platforms</h2>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "15px",
            }}
          >
            {platforms.map((platform) => (
              <div
                key={platform}
                style={{
                  background: "#151e38",
                  border: "1px solid #34436a",
                  padding: "12px 18px",
                  borderRadius: "10px",
                  color: "#dce3ff",
                }}
              >
                {platform} · Not connected
              </div>
            ))}
          </div>
        </section>

        <p style={{ color: "#8290b2", marginTop: "45px", fontSize: "13px" }}>
          Dashboard preview. Account login, database, media uploads and
          publishing integrations will be connected in later steps.
        </p>
      </div>
    </main>
  );
}

const actionStyle = {
  display: "block",
  textDecoration: "none",
  color: "white",
  background: "#0d1428",
  border: "1px solid #26345c",
  borderRadius: "14px",
  padding: "20px",
};

const mutedStyle = {
  color: "#aab3cc",
  fontSize: "14px",
};
    

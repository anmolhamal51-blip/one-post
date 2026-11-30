
const stats = [
  { label: "Total Posts", value: "0" },
  { label: "Scheduled", value: "0" },
  { label: "Published", value: "0" },
  { label: "Connected Platforms", value: "0" },
];

const platforms = [
  "Instagram",
  "Facebook",
  "TikTok",
  "YouTube",
  "LinkedIn",
];

const actions = [
  {
    title: "Create New Post",
    description: "Upload an image or video.",
    href: "/upload",
    icon: "＋",
  },
  {
    title: "My Gallery",
    description: "View your uploaded media.",
    href: "/gallery",
    icon: "▣",
  },
  {
    title: "Schedule Posts",
    description: "Plan your future posts.",
    href: "/schedule",
    icon: "◷",
  },
  {
    title: "Post History",
    description: "View your post activity.",
    href: "/history",
    icon: "▤",
  },
];

export default function DashboardPage() {
  return (
    <main style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <a href="/" style={styles.logo}>
            <span style={{ color: "#9b8cff" }}>ONE</span> POST
          </a>
          <a href="/" style={styles.homeLink}>
            Home ↗
          </a>
        </header>

        <section style={styles.hero}>
          <p style={styles.eyebrow}>YOUR WORKSPACE</p>
          <h1 style={styles.heading}>Dashboard</h1>
          <p style={styles.muted}>
            Manage your social media content in one place.
          </p>
        </section>

        <section style={styles.statsGrid}>
          {stats.map((item) => (
            <div style={styles.card} key={item.label}>
              <p style={styles.muted}>{item.label}</p>
              <h2 style={styles.statNumber}>{item.value}</h2>
            </div>
          ))}
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Quick Actions</h2>

          <div style={styles.actionGrid}>
            {actions.map((item) => (
              <a href={item.href} style={styles.actionCard} key={item.title}>
                <span style={styles.actionIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p style={styles.muted}>{item.description}</p>
              </a>
            ))}
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Social Platforms</h2>

          <div style={styles.platformGrid}>
            {platforms.map((platform) => (
              <div style={styles.platform} key={platform}>
                <span>{platform}</span>
                <span style={styles.status}>Not connected</span>
              </div>
            ))}
          </div>
        </section>

        <section style={styles.section}>
          <div style={styles.emptyCard}>
            <h2>No posts yet</h2>
            <p style={styles.muted}>
              Your posts will appear here after you create them.
            </p>
          </div>
        </section>

        <footer style={styles.footer}>
          ONE POST · Create Beyond Imagination.
        </footer>
      </div>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#050816",
    color: "#ffffff",
    padding: "22px 16px",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
  },
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 0 24px",
    borderBottom: "1px solid #26345c",
  },
  logo: {
    color: "white",
    fontSize: "24px",
    fontWeight: "bold",
    textDecoration: "none",
  },
  homeLink: {
    color: "#b8adff",
    textDecoration: "none",
  },
  hero: {
    padding: "38px 0 25px",
  },
  eyebrow: {
    color: "#a99aff",
    letterSpacing: "3px",
    fontSize: "12px",
  },
  heading: {
    fontSize: "clamp(30px, 6vw, 44px)",
    margin: "12px 0",
  },
  muted: {
    color: "#aab3cc",
    fontSize: "14px",
    lineHeight: 1.6,
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
    gap: "14px",
  },
  card: {
    background: "#0d1428",
    border: "1px solid #26345c",
    borderRadius: "14px",
    padding: "18px",
  },
  statNumber: {
    fontSize: "30px",
    margin: "12px 0 0",
  },
  section: {
    marginTop: "38px",
  },
  sectionTitle: {
    fontSize: "21px",
    marginBottom: "17px",
  },
  actionGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
    gap: "14px",
  },
  actionCard: {
    display: "block",
    textDecoration: "none",
    color: "white",
    background: "#0d1428",
    border: "1px solid #34436a",
    borderRadius: "14px",
    padding: "20px",
  },
  actionIcon: {
    color: "#b2a5ff",
    fontSize: "28px",
  },
  platformGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "12px",
  },
  platform: {
    display: "flex",
    flexDirection: "column",
    gap: "9px",
    background: "#0d1428",
    border: "1px solid #26345c",
    borderRadius: "12px",
    padding: "16px",
  },
  status: {
    color: "#f5c46b",
    fontSize: "12px",
  },
  emptyCard: {
    textAlign: "center",
    padding: "35px 15px",
    border: "1px dashed #34436a",
    borderRadius: "14px",
    background: "#0d1428",
  },
  footer: {
    textAlign: "center",
    color: "#8290b2",
    fontSize: "12px",
    padding: "35px 0 15px",
  },
};

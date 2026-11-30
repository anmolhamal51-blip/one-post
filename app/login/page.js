
export default function LoginPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#050816",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "32px 24px",
          border: "1px solid #26345c",
          borderRadius: "20px",
          background: "#0d1428",
          boxSizing: "border-box",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "32px",
            marginBottom: "8px",
          }}
        >
          <span style={{ color: "#8b7cff" }}>ONE</span> POST
        </h1>

        <p style={{ textAlign: "center", color: "#aab3cc" }}>
          One Upload. Multiple Platforms.
        </p>

        <h2 style={{ marginTop: "35px" }}>Welcome Back</h2>

        <p style={{ color: "#aab3cc", fontSize: "14px" }}>
          Login to your ONE POST account
        </p>

        <form>
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            required
            style={inputStyle}
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            required
            style={inputStyle}
          />

          <button
            type="button"
            disabled
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "20px",
              border: "none",
              borderRadius: "10px",
              background: "#555477",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              opacity: 0.7,
            }}
          >
            Login — Setup Pending
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            color: "#aab3cc",
            fontSize: "13px",
            marginTop: "24px",
          }}
        >
          Don't have an account? Signup setup coming next.
        </p>

        <p style={{ textAlign: "center", marginTop: "25px" }}>
          <a href="/" style={{ color: "#9b8cff" }}>
            ← Back to Home
          </a>
        </p>
      </div>
    </main>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: "14px",
  marginTop: "9px",
  marginBottom: "20px",
  borderRadius: "9px",
  border: "1px solid #34436a",
  background: "#080e20",
  color: "white",
  fontSize: "15px",
};
        

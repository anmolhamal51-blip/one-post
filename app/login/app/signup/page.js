
export default function SignupPage() {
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
        <h1 style={{ textAlign: "center", fontSize: "32px" }}>
          <span style={{ color: "#8b7cff" }}>ONE</span> POST
        </h1>

        <p style={{ textAlign: "center", color: "#aab3cc" }}>
          Create your account
        </p>

        <h2 style={{ marginTop: "30px" }}>Join ONE POST</h2>

        <form>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            required
            style={inputStyle}
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            required
            style={inputStyle}
          />

          <label htmlFor="password">Create Password</label>
          <input
            id="password"
            type="password"
            placeholder="Create a password"
            minLength={8}
            required
            style={inputStyle}
          />

          <button
            type="button"
            disabled
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "15px",
              border: "none",
              borderRadius: "10px",
              background: "#555477",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              opacity: 0.7,
            }}
          >
            Signup — Setup Pending
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#aab3cc" }}>
          Already have an account?{" "}
          <a href="/login" style={{ color: "#9b8cff" }}>
            Login
          </a>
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
        

import { useState } from "react";

function Auth() {
  const [mode, setMode] = useState("signin");

  return (
    <section className="section">
      <h2 className="section-title">{mode === "signin" ? "Welcome back" : "Create account"}</h2>
      <p className="section-subtitle">Sign in to access your studio and sales dashboard.</p>

      <div className="panel" style={{ maxWidth: "520px" }}>
        <div className="nav-actions" style={{ marginBottom: "16px" }}>
          <button
            className={`btn ${mode === "signin" ? "btn-primary" : "btn-ghost"}`}
            type="button"
            onClick={() => setMode("signin")}
          >
            Sign in
          </button>
          <button
            className={`btn ${mode === "signup" ? "btn-primary" : "btn-ghost"}`}
            type="button"
            onClick={() => setMode("signup")}
          >
            Sign up
          </button>
        </div>
        <div className="form-grid">
          {mode === "signup" && (
            <div>
              <label>Full name</label>
              <input className="input" placeholder="Your name" />
            </div>
          )}
          <div>
            <label>Email</label>
            <input className="input" type="email" placeholder="you@email.com" />
          </div>
          <div>
            <label>Password</label>
            <input className="input" type="password" placeholder="********" />
          </div>
          <button className="btn btn-primary" type="button">
            {mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Auth;

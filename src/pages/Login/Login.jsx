import { useState } from "react";
import "./Login.css";

export default function Login({ onLogin }) {
  const [formData, setFormData] = useState({
    email: "admin@dashboard.com",
    password: "admin123"
  });
  const [error, setError] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
    setError("");
  };

  const submitLogin = (event) => {
    event.preventDefault();
    const result = onLogin(formData);
    if (!result.ok) {
      setError(result.message);
    }
  };

  return (
    <main className="login-page">
      <section className="login-visual">
        <div className="login-hero-top">
          <div className="login-logo">
            <span />
            <span />
            <span />
          </div>
          <span className="login-badge">Live operations portal</span>
        </div>
        <h1>Operations Command Center</h1>
        <p>Admin can login with the main account. Added users can login only with credentials saved in User Management.</p>
        <div className="login-stats">
          <div>
            <strong>Admin</strong>
            <span>admin@dashboard.com</span>
          </div>
          <div>
            <strong>Users</strong>
            <span>Saved credentials only</span>
          </div>
          <div>
            <strong>Storage</strong>
            <span>Session stays after refresh</span>
          </div>
        </div>
      </section>
      <section className="login-panel" aria-label="Login form">
        <form onSubmit={submitLogin}>
          <p className="eyebrow">Secure access</p>
          <h2>Sign in</h2>
          <p className="login-form-copy">Use admin credentials or any user account created in User Management.</p>
          <label>
            <span>Email address</span>
            <input name="email" onChange={updateField} required type="email" value={formData.email} />
          </label>
          <label>
            <span>Password</span>
            <input name="password" onChange={updateField} required type="password" value={formData.password} />
          </label>
          {error ? <p className="login-error">{error}</p> : null}
          <div className="login-row">
            <label className="check-line">
              <input checked readOnly type="checkbox" />
              Keep me logged in
            </label>
          </div>
          <button type="submit">Open Dashboard</button>
          <div className="credential-hint">
            <span>Admin</span>
            <strong>admin@dashboard.com</strong>
            <small>admin123</small>
          </div>
        </form>
      </section>
    </main>
  );
}

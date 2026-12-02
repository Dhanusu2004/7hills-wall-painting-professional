import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { await login(email, password); navigate("/dashboard"); }
    catch (err) {
      setError(
        err?.response?.data?.message ||
        (err?.request
          ? "Unable to reach the server. Make sure MongoDB and the backend are running."
          : "Unable to sign in. Please try again.")
      );
    }
    finally { setBusy(false); }
  }

  return <div className="login-page">
    <form className="login-card" onSubmit={submit}>
      <Link className="logo" to="/">7<span>HILLS</span></Link>
      <p className="eyebrow">ADMIN PORTAL</p><h1>Welcome back</h1><p className="login-subtitle">Sign in to manage your business website.</p>
      <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@7hills.com" required /></label>
      <label>Password<input type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" required /></label>
      {error && <p className="error-message">{error}</p>}
      <button className="primary-btn" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
      <Link className="back-link" to="/">← Back to website</Link>
    </form>
  </div>;
}

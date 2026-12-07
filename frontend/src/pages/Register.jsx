import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, User, Mail, Lock } from "lucide-react";
import api from "../services/api";
import { BotAvatar, RobotHeroIllustration } from "../components/BotAvatar";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleRegister(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
      });

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.detail || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-split-card">
        <div className="auth-hero-panel">
          <div className="auth-hero-brand">
            <div className="auth-hero-brand-pill">
              <BotAvatar size={34} />
              <span>Dynamic AI</span>
            </div>
            <p>Smarter Chat. Bigger Possibilities.</p>
          </div>

          <div className="auth-hero-illustration">
            <RobotHeroIllustration />
          </div>

          <div className="auth-hero-features">
            <div className="auth-hero-feature">
              <span className="auth-hero-check"><Check size={13} strokeWidth={3} /></span>
              <span>Build your own AI chatbot</span>
            </div>
            <div className="auth-hero-feature">
              <span className="auth-hero-check"><Check size={13} strokeWidth={3} /></span>
              <span>Share with the world</span>
            </div>
            <div className="auth-hero-feature">
              <span className="auth-hero-check"><Check size={13} strokeWidth={3} /></span>
              <span>Track performance</span>
            </div>
          </div>
        </div>

        <form className="auth-card" onSubmit={handleRegister}>
          <div className="auth-card-header">
            <BotAvatar size={46} />
            <h2>Dynamic AI</h2>
            <span>Intelligent chatbot platform</span>
          </div>

          <h1>Create your account</h1>
          <p className="muted">Start building AI chatbots in minutes.</p>

          {error && <p className="error">{String(error)}</p>}

          <label>Full name</label>
          <div className="auth-input-wrap">
            <User size={18} />
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>

          <label>Email address</label>
          <div className="auth-input-wrap">
            <Mail size={18} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <label>Password</label>
          <div className="auth-input-wrap">
            <Lock size={18} />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              placeholder="Create a password"
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>

          <p className="muted" style={{ textAlign: "center", marginTop: "10px" }}>
            Already registered? <Link to="/" style={{ fontWeight: 700 }}>Sign in</Link>
          </p>
        </form>
      </div>
    </main>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Check } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { BotAvatar, RobotHeroIllustration } from "../components/BotAvatar";
import "./Login.css";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.detail || "Login failed. Check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-split-card">
        <div className="login-hero">
          <div className="login-hero-brand">
            <div className="login-hero-title">
              <BotAvatar size={34} />
              <span>Dynamic AI</span>
            </div>
            <p>Smarter Chat. Bigger Possibilities.</p>
          </div>

          <div className="login-hero-mascot">
            <RobotHeroIllustration />
          </div>

          <div className="login-hero-points">
            <div className="login-hero-point">
              <span className="hero-check"><Check size={13} strokeWidth={3} /></span>
              <span>Build your own AI chatbot</span>
            </div>
            <div className="login-hero-point">
              <span className="hero-check"><Check size={13} strokeWidth={3} /></span>
              <span>Share with the world</span>
            </div>
            <div className="login-hero-point">
              <span className="hero-check"><Check size={13} strokeWidth={3} /></span>
              <span>Track performance</span>
            </div>
          </div>
        </div>

        <div className="login-card">
          <div className="login-logo">
            <div className="logo-icon">
              <BotAvatar size={46} />
            </div>
            <h2>Dynamic AI</h2>
            <p>Intelligent chatbot platform</p>
          </div>

          <div className="login-heading">
            <h1>Welcome back</h1>
            <p>Sign in to continue to your workspace.</p>
          </div>

          {error && <div className="login-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <label>Email address</label>
            <div className="login-input">
              <Mail size={18} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label>Password</label>
            <div className="login-input">
              <Lock size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="login-footer">
            Don't have an account?
            <Link to="/register"> Create account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

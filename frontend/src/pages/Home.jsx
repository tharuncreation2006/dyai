import { useAuth } from "../context/AuthContext";
import PlatformIntro from "../components/PlatformIntro";
import "./Home.css";

function Home() {
  const { user } = useAuth();
  const displayName = user?.name || user?.email || "User";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="home-page">
      <header className="home-topbar">
        <div>
          <span className="home-label">AI WORKSPACE</span>
          <h1>Home</h1>
          <p>Explore your Dynamic AI platform capabilities</p>
        </div>

        <div className="home-user-badge">
          <div className="home-user-avatar">{initial}</div>
          <span className="home-user-name">{displayName}</span>
        </div>
      </header>

      <PlatformIntro />
    </div>
  );
}

export default Home;

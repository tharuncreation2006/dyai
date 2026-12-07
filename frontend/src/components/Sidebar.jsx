import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Bot,
  MessageSquare,
  FileText,
  LayoutDashboard,
  LogOut,
  BarChart3,
  Menu,
  X
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { SidebarLogoMark, SidebarRobotMascot } from "./BotAvatar";
import "./Sidebar.css";

function Sidebar({ onAppearanceClick }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigate = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const links = [
    { name: "Home", path: "/home", icon: Home },
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Chatbots", path: "/chatbots", icon: Bot },
    { name: "Knowledge Base", path: "/knowledge", icon: FileText },
    { name: "Analytics", path: "/analytics", icon: BarChart3 },
    { name: "AI Chat", path: "/chat", icon: MessageSquare }
  ];

  return (
    <>
      <button
        className="sidebar-mobile-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        {/* Decorative layered waves & glowing backdrop behind robot */}
        <div className="sidebar-backdrop" aria-hidden="true">
          <div className="sidebar-orb sidebar-orb-top" />
          <div className="sidebar-orb sidebar-orb-mid" />
          <svg
            className="sidebar-waves"
            viewBox="0 0 260 220"
            preserveAspectRatio="none"
          >
            <path
              d="M0,115 C55,60 130,150 260,85 L260,220 L0,220 Z"
              fill="rgba(255,255,255,0.10)"
            />
            <path
              d="M0,150 C85,105 165,180 260,120 L260,220 L0,220 Z"
              fill="rgba(255,255,255,0.12)"
            />
          </svg>
        </div>

        <div className="brand">
          <SidebarLogoMark size={40} className="brand-avatar" />
          <span className="brand-title">Dynamic AI</span>
          <div className="brand-status">
            <span className="brand-status-dot" />
            <span>Online</span>
          </div>
        </div>

        <nav>
          {links.map(({ name, path, icon: Icon }) => (
            <button
              key={path}
              className={`nav-item ${
                location.pathname === path ||
                (path === "/chat" && location.pathname.startsWith("/chat/"))
                  ? "active"
                  : ""
              }`}
              onClick={() => handleNavigate(path)}
            >
              <span className="nav-icon-wrap">
                <Icon size={18} />
              </span>
              {name}
            </button>
          ))}
        </nav>

        <div className="sidebar-robot-stage" aria-hidden="true">
          <SidebarRobotMascot className="sidebar-robot-svg" />
          <p className="sidebar-robot-caption">
            Ask anything,<br />get instant answers!
          </p>
        </div>

        <div className="sidebar-bottom">
          <button
            className="nav-item logout"
            onClick={handleLogout}
          >
            <span className="nav-icon-wrap">
              <LogOut size={18} />
            </span>
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

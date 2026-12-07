import { useEffect, useState } from "react";
import api from "../services/api";
import {
  Bot, Globe, MessageSquare, FileText,
  TrendingUp, EyeOff, RefreshCw, BarChart3
} from "lucide-react";
import "./analytics.css";

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/api/analytics/overview");
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Unable to load analytics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  if (loading) return <div className="analytics-loading">Loading analytics...</div>;
  if (error) {
    return (
      <div className="analytics-error">
        <span>{error}</span>
        <button onClick={loadAnalytics}>Retry</button>
      </div>
    );
  }
  if (!data) return null;

  const stats = data.overview || {};

  const cards = [
    { title: "Total Chatbots", value: stats.total_chatbots, icon: Bot, tone: "purple" },
    { title: "Published", value: stats.published_chatbots, icon: Globe, tone: "green" },
    { title: "Unpublished", value: stats.unpublished_chatbots, icon: EyeOff, tone: "amber" },
    { title: "Conversations", value: stats.total_conversations, icon: MessageSquare, tone: "blue" },
    { title: "Messages", value: stats.total_messages, icon: TrendingUp, tone: "indigo" },
    { title: "Documents", value: stats.total_documents ?? 0, icon: FileText, tone: "teal" }
  ];

  const chatbotStats = data.chatbot_stats || [];
  const maxConversations = Math.max(
    1,
    ...chatbotStats.map((bot) => Number(bot.conversations) || 0)
  );
  const publishedCount = Number(stats.published_chatbots) || 0;
  const unpublishedCount = Number(stats.unpublished_chatbots) || 0;
  const totalBotStatus = publishedCount + unpublishedCount;
  const publishedRatio = totalBotStatus > 0 ? (publishedCount / totalBotStatus) * 100 : 0;

  return (
    <div className="analytics-page">
      <div className="analytics-heading">
        <div className="analytics-title-group">
          <div className="analytics-heading-icon">
            <BarChart3 size={26} />
          </div>
          <div>
            <span className="knowledge-label">AI ANALYTICS</span>
            <h1>Analytics Overview</h1>
            <p>Monitor your chatbot platform performance.</p>
          </div>
        </div>
        <button onClick={loadAnalytics} className="refresh-btn">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <div className="analytics-grid">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div className="analytics-card" key={card.title}>
              <div className={`analytics-icon tone-${card.tone}`}>
                <Icon size={20} />
              </div>
              <p>{card.title}</p>
              <h2>{card.value}</h2>
            </div>
          );
        })}
      </div>

      <div className="analytics-charts-grid">
        <div className="analytics-chart-card">
          <h2>Conversation Overview</h2>
          {chatbotStats.length === 0 ? (
            <p className="analytics-chart-empty">No chatbot conversation data yet.</p>
          ) : (
            <div className="analytics-bars">
              {chatbotStats.slice(0, 6).map((bot) => {
                const count = Number(bot.conversations) || 0;
                const heightPct = Math.max(8, Math.round((count / maxConversations) * 100));
                return (
                  <div className="analytics-bar-col" key={bot.id}>
                    <span className="analytics-bar-value">{count}</span>
                    <div className="analytics-bar-track">
                      <div
                        className="analytics-bar-fill"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="analytics-bar-label" title={bot.name}>
                      {bot.name}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="analytics-chart-card">
          <h2>Chatbot Status Mix</h2>
          <div className="analytics-donut-wrap">
            <svg viewBox="0 0 120 120" className="analytics-donut" aria-hidden="true">
              <circle
                cx="60"
                cy="60"
                r="44"
                fill="none"
                stroke="#ede9fe"
                strokeWidth="16"
              />
              {totalBotStatus > 0 && (
                <circle
                  cx="60"
                  cy="60"
                  r="44"
                  fill="none"
                  stroke="#6d4aff"
                  strokeWidth="16"
                  strokeDasharray={`${(publishedRatio / 100) * 276.46} 276.46`}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                />
              )}
              <text x="60" y="57" textAnchor="middle" className="donut-total">
                {totalBotStatus}
              </text>
              <text x="60" y="72" textAnchor="middle" className="donut-sub">
                Chatbots
              </text>
            </svg>
            <div className="analytics-donut-legend">
              <div>
                <span className="legend-dot published" />
                <span>Published</span>
                <strong>{publishedCount}</strong>
              </div>
              <div>
                <span className="legend-dot unpublished" />
                <span>Unpublished</span>
                <strong>{unpublishedCount}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="analytics-table">
        <h2>Chatbot Performance</h2>
        <table>
          <thead>
            <tr>
              <th>Chatbot</th>
              <th>Status</th>
              <th>Conversations</th>
            </tr>
          </thead>
          <tbody>
            {chatbotStats.map((bot) => (
              <tr key={bot.id}>
                <td className="bot-name-cell">{bot.name}</td>
                <td>
                  <span className={bot.is_published ? "status-published" : "status-unpublished"}>
                    {bot.is_published ? "Published" : "Unpublished"}
                  </span>
                </td>
                <td className="bot-conv-cell">{bot.conversations}</td>
              </tr>
            ))}
            {chatbotStats.length === 0 && (
              <tr><td colSpan="3">No chatbots created yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

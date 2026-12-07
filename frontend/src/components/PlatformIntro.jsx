
import "./PlatformIntro.css";

const features = [
  {
    icon: "✦",
    title: "Build AI chatbots",
    description:
      "Create custom chatbots for your business without building an AI system from scratch.",
  },
  {
    icon: "▤",
    title: "Train with your knowledge",
    description:
      "Upload PDF, DOCX and TXT files to help your chatbot answer using your own information.",
  },
  {
    icon: "⌘",
    title: "Test and improve",
    description:
      "Preview conversations, check responses and improve your chatbot's instructions and knowledge.",
  },
  {
    icon: "↗",
    title: "Deploy anywhere",
    description:
      "Publish your chatbot and connect it to your website using an embeddable chat widget.",
  },
];

const steps = [
  ["01", "Create", "Set up your chatbot"],
  ["02", "Connect", "Add your documents"],
  ["03", "Test", "Try questions and answers"],
  ["04", "Deploy", "Share it with your users"],
];

export default function PlatformIntro() {
  return (
    <section className="platform-intro">
      <div className="intro-glow intro-glow-one" />
      <div className="intro-glow intro-glow-two" />

      <div className="intro-top">
        <div className="intro-copy">
          <div className="intro-label">
            <span className="intro-status-dot" />
            YOUR AI WORKSPACE
          </div>

          <h1>
            Build AI assistants.
            <br />
            <span>Powered by your knowledge.</span>
          </h1>

          <p className="intro-description">
            Welcome to your Dynamic  AI chatbot workspace. Create intelligent
            assistants, connect your own business knowledge, test their
            responses and deploy them on your website — all from one place.
          </p>

          <div className="intro-tags">
            <span>✦ No-code chatbot builder</span>
            <span>▤ Document-based knowledge</span>
            <span>↗ Website integration</span>
          </div>
        </div>

        <div className="intro-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />

          <div className="ai-core">
            <span>✦</span>
            <small>DYNAMIC</small>
            <small>AI</small>
          </div>

          <div className="visual-node node-top">
            <span>▤</span>
            <div>
              <strong>Knowledge</strong>
              <small>Your documents</small>
            </div>
          </div>

          <div className="visual-node node-left">
            <span>⌘</span>
            <div>
              <strong>AI Engine</strong>
              <small>Find relevant answers</small>
            </div>
          </div>

          <div className="visual-node node-right">
            <span>↗</span>
            <div>
              <strong>Deployment</strong>
              <small>Website chatbot</small>
            </div>
          </div>

          <div className="visual-caption">YOUR KNOWLEDGE. YOUR AI.</div>
        </div>
      </div>

      <div className="intro-divider" />

      <div className="intro-section-heading">
        <div>
          <span className="intro-eyebrow">PLATFORM CAPABILITIES</span>
          <h2>Everything you need to launch your AI assistant</h2>
        </div>
        <p>One workspace. Four simple capabilities.</p>
      </div>

      <div className="intro-feature-grid">
        {features.map((feature) => (
          <article className="intro-feature" key={feature.title}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>

      <div className="intro-workflow">
        <div className="workflow-heading">
          <span className="intro-eyebrow">GET STARTED</span>
          <h2>Your AI journey in four steps</h2>
        </div>

        <div className="workflow-steps">
          {steps.map(([number, title, description], index) => (
            <div className="workflow-step" key={number}>
              <div className="workflow-number">{number}</div>
              <div>
                <strong>{title}</strong>
                <p>{description}</p>
              </div>
              {index !== steps.length - 1 && (
                <span className="workflow-arrow">→</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="intro-footer">
        <div>
          <strong>Ready to build your first AI chatbot?</strong>
          <p>Start by creating a chatbot and connecting its knowledge.</p>
        </div>
        <span className="intro-footer-mark">AI WORKSPACE ✦</span>
      </div>
    </section>
  );
}

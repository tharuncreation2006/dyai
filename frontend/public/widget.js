(function () {
  const script = document.currentScript;

  const chatbotId = script?.getAttribute("data-chatbot-id");
  const baseUrl =
    script?.getAttribute("data-base-url") ||
    new URL(script.src).origin;

  if (!chatbotId) {
    console.error("Chatbot Widget: data-chatbot-id is missing.");
    return;
  }

  // Prevent duplicate widget installation.
  if (document.getElementById("dynamic-ai-widget")) return;

  const host = document.createElement("div");
  host.id = "dynamic-ai-widget";
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });

  const botIconSvg = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="4"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>`;
  const closeIconSvg = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;

  shadow.innerHTML = `
    <style>
      * {
        box-sizing: border-box;
      }

      .chat-button {
        position: fixed;
        right: 24px;
        bottom: 24px;
        width: 62px;
        height: 62px;
        display: grid;
        place-items: center;
        border: 2px solid rgba(255, 255, 255, 0.35);
        border-radius: 50%;
        background: linear-gradient(135deg, #6366f1 0%, #6d4aff 52%, #8b5cf6 100%);
        color: #ffffff;
        cursor: pointer;
        box-shadow: 0 12px 32px rgba(109, 74, 255, 0.42);
        transition: transform 0.18s ease, box-shadow 0.18s ease;
        z-index: 999999;
      }

      .chat-button:hover {
        transform: translateY(-2px) scale(1.04);
        box-shadow: 0 16px 38px rgba(109, 74, 255, 0.5);
      }

      .chat-panel {
        display: none;
        position: fixed;
        right: 24px;
        bottom: 100px;
        width: 390px;
        height: 580px;
        max-height: calc(100vh - 120px);
        background: #ffffff;
        border: 1px solid #e7e4f8;
        border-radius: 24px;
        overflow: hidden;
        box-shadow: 0 24px 64px rgba(109, 74, 255, 0.28);
        z-index: 999999;
      }

      .chat-panel.open {
        display: block;
      }

      .chat-frame {
        width: 100%;
        height: 100%;
        border: none;
        display: block;
      }

      @media (max-width: 480px) {
        .chat-panel {
          width: calc(100vw - 20px);
          height: calc(100vh - 110px);
          max-height: none;
          right: 10px;
          bottom: 86px;
        }

        .chat-button {
          right: 16px;
          bottom: 16px;
        }
      }
    </style>

    <div class="chat-panel">
      <iframe
        class="chat-frame"
        title="AI Chatbot"
        loading="lazy"
      ></iframe>
    </div>

    <button class="chat-button" type="button"
      aria-label="Open chat">
      ${botIconSvg}
    </button>
  `;

  const button = shadow.querySelector(".chat-button");
  const panel = shadow.querySelector(".chat-panel");
  const frame = shadow.querySelector(".chat-frame");

  let loaded = false;

  button.addEventListener("click", function () {
    const isOpen = panel.classList.toggle("open");

    if (isOpen && !loaded) {
      frame.src =
        `${baseUrl}/public/${encodeURIComponent(chatbotId)}`;
      loaded = true;
    }

    button.innerHTML = isOpen ? closeIconSvg : botIconSvg;
  });
})();

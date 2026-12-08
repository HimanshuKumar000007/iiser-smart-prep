// Configuration for Backend API URL
// In Vite dev server (:3000), route through same-origin Vite proxy so LAN/mobile phones work cleanly.
var _isViteDevPort = window.location.port === "3000";
var _isLanOrLocalHost = /^(localhost|127\.0\.0\.1|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(window.location.hostname);
var _apiOrigin = _isViteDevPort
    ? window.location.origin
    : (_isLanOrLocalHost ? (window.location.protocol + "//" + window.location.hostname + ":5000") : "https://api.iisersmartprep.space");

var API_BASE_URL = _apiOrigin + "/api";

// Use the exact path requested by the user (/ai)
var AI_API_URL = _apiOrigin + "/ai";
var AI_HEALTH_URL = _apiOrigin + "/ai-health";

// Razorpay Key (LIVE)
const RAZORPAY_KEY_ID = "rzp_live_SC3R47SGOoJHvE";

// Google OAuth 2.0 Client ID
var GOOGLE_CLIENT_ID = "789129344852-5tavad9unkkjt0dvoa55bs7b5fv8e0ge.apps.googleusercontent.com";

// Mixpanel Analytics Configuration
// Configure your project token from Mixpanel Settings > Project Settings > Project Token
var MIXPANEL_TOKEN = window.MIXPANEL_TOKEN || "402e83996720ec06e2fb612a03778002";
var MIXPANEL_REGION = window.MIXPANEL_REGION || "US"; // "US" or "EU"

// Global PRO UI Manager
document.addEventListener("DOMContentLoaded", () => {
    const plan = localStorage.getItem("IAT_PLAN") || "FREE";
    const isPro = plan.toUpperCase() === "PRO";
    if (isPro) {
        // 1. Inject strictly enforced CSS to hide all .pro-hidden elements globally
        // We use double classes, IDs, and aggressive resets to win all specificity wars.
        const style = document.createElement("style");
        style.innerHTML = `
            .pro-hidden,
            div.pro-hidden,
            section.pro-hidden,
            a.pro-hidden,
            button.pro-hidden {
                display: none !important;
                visibility: hidden !important;
                opacity: 0 !important;
                height: 0 !important;
                width: 0 !important;
                pointer-events: none !important;
                position: absolute !important;
                margin: 0 !important;
                padding: 0 !important;
                overflow: hidden !important;
                z-index: -9999 !important;
            }
        `;
        document.head.appendChild(style);

        // 2. Add PRO badge to header logo
        const logoEl = document.querySelector(".logo");
        if (logoEl && !logoEl.querySelector(".pro-badge")) {
            logoEl.innerHTML += ' <span class="pro-badge" style="background: linear-gradient(135deg, #4f46e5, #06b6d4); color: white; padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: bold; margin-left: 8px; vertical-align: middle; line-height: 1;">PRO</span>';
        }
    }
});

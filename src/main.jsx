import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { SettingsProvider } from "./context/SettingsContext";
import { AppProvider } from "./context/AppContext";
import ErrorBoundary from "./components/ErrorBoundary";
import "./index.css";

// Add a persistent debug banner before React mounts so we can tell if the page
// is blank due to a React runtime crash or CSS/visual issue.
try {
  const existing = document.getElementById("__debug_banner__");
  if (!existing) {
    const banner = document.createElement("div");
    banner.id = "__debug_banner__";
    banner.setAttribute("aria-hidden", "true");
    banner.style.position = "fixed";
    banner.style.top = "0";
    banner.style.left = "0";
    banner.style.right = "0";
    banner.style.padding = "8px 12px";
    banner.style.zIndex = "99999";
    banner.style.background = "#fffbcc";
    banner.style.color = "#333";
    banner.style.fontWeight = "700";
    banner.style.fontFamily = "sans-serif";
    banner.style.textAlign = "left";
    banner.style.boxShadow = "0 2px 6px rgba(0,0,0,0.08)";
    banner.style.pointerEvents = "none";
    banner.innerText = "[DEBUG] Starting app...";
    document.body.appendChild(banner);
  }
} catch (err) {
  // ignore DOM errors
  // eslint-disable-next-line no-console
  console.error("Failed to add debug banner", err);
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <SettingsProvider>
        <AppProvider>
          <App />
        </AppProvider>
      </SettingsProvider>
    </ErrorBoundary>
  </React.StrictMode>
);

// After a short delay, update the debug banner to signal React mounted.
setTimeout(() => {
  try {
    const banner = document.getElementById("__debug_banner__");
    if (banner) {
      banner.innerText =
        "[DEBUG] React mounted — if you still see a blank page, open DevTools (F12) and check the Console for errors.";
      banner.style.background = "#e6ffed";
      banner.style.color = "#064e3b";
    }
    // Expose a global flag for manual checks
    // eslint-disable-next-line no-undef
    window.__app_mounted__ = true;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
  }
}, 500);

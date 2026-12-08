/**
 * main.js — Application entry point.
 *
 * Registers all routes, initializes navigation (sidebar + mobile
 * drawer), wires the header progress indicator, and starts the router.
 */

import { startRouter, registerRoute, setNotFound } from "./router.js";
import { store } from "./store.js";
import { renderHome } from "./modules/home.js";
import { renderPhishing } from "./modules/phishing.js";
import { renderSms } from "./modules/sms.js";
import { renderLinks } from "./modules/links.js";
import { renderSocial } from "./modules/social.js";
import { renderQuiz } from "./modules/quiz.js";
import { renderDashboard } from "./modules/dashboard.js";
import { initNavigation } from "./navigation.js";

// ---- Routes ----
registerRoute("/", renderHome);
registerRoute("/phishing", renderPhishing);
registerRoute("/sms", renderSms);
registerRoute("/links", renderLinks);
registerRoute("/social", renderSocial);
registerRoute("/quiz", renderQuiz);
registerRoute("/dashboard", renderDashboard);

setNotFound((container, path) => {
  container.innerHTML = `
    <div class="page">
      <header class="page__header">
        <p class="page__eyebrow">404</p>
        <h1 class="page__title">Page not found</h1>
        <p class="page__intro">The page <code>${escapeHtml(path)}</code> does not exist.
        It may have been moved, or the address may contain a typo.</p>
      </header>
      <div class="page__section">
        <a class="btn btn--primary" href="#/">Back to Home</a>
      </div>
    </div>`;
});

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
}

// ---- Header progress indicator (placeholder wiring) ----
function updateHeaderProgress() {
  const fill = document.getElementById("header-progress-fill");
  const value = document.getElementById("header-progress-value");
  if (!fill || !value) return;
  const pct = store.overallPercent();
  fill.style.width = `${pct}%`;
  value.textContent = `${pct}%`;
}
store.subscribe(updateHeaderProgress);
updateHeaderProgress();

// ---- Navigation & boot ----
initNavigation();
startRouter();

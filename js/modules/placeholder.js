/**
 * placeholder.js — Shared builder for module placeholder pages.
 *
 * Used while the six simulator modules are under development.
 * Each placeholder shows the module title, an educational description,
 * the topics it will cover, an "under development" status and a way back.
 */

import { pageHeader, badge, card, notice, button } from "../ui.js";

/**
 * @param {Object} spec
 * @param {string} spec.eyebrow      Small uppercase label above the title
 * @param {string} spec.title        Module title
 * @param {string} spec.intro        Short educational description
 * @param {string[]} spec.topics     Topics the module will cover
 * @param {string} spec.status       Status badge text
 */
export function renderPlaceholder(container, spec) {
  const page = document.createElement("div");
  page.className = "page";

  page.appendChild(pageHeader(spec));

  const statusRow = document.createElement("div");
  statusRow.style.marginTop = "1.25rem";
  statusRow.appendChild(badge(spec.status, "warning"));
  page.appendChild(statusRow);

  page.appendChild(notice(
    "This is an educational simulation. All examples shown in this module will be fictional " +
    "and created for training purposes only.",
    { variant: "safety", icon: "🛡️" }
  ));

  const panel = document.createElement("div");
  panel.className = "placeholder-panel";

  panel.innerHTML = `
    <div class="placeholder-panel__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor"
           stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2 4 5v6c0 5.25 3.4 10.15 8 11 4.6-.85 8-5.75 8-11V5l-8-3z"/>
        <path d="M12 8v4"/><circle cx="12" cy="15.5" r="0.6" fill="currentColor"/>
      </svg>
    </div>
    <h2 class="placeholder-panel__title">Module under development</h2>
    <p class="placeholder-panel__text">
      The interactive exercises for this module are being built and will appear here
      in an upcoming development phase.
    </p>`;

  const topics = document.createElement("ul");
  topics.className = "placeholder-topics";
  spec.topics.forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t;
    topics.appendChild(li);
  });
  panel.appendChild(topics);

  panel.appendChild(button("Back to Home", { type: "secondary", href: "#/" }));
  page.appendChild(panel);

  container.appendChild(page);
}

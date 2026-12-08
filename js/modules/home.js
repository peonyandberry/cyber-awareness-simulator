/**
 * home.js — Home / overview page.
 */

import { pageHeader, card, notice, moduleCard, button } from "../ui.js";
import { store } from "../store.js";

const MODULES = [
  {
    href: "#/phishing",
    title: "Phishing Email Simulator",
    description: "Inspect fictional emails and decide which ones are genuine and which are phishing attempts.",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
  },
  {
    href: "#/sms",
    title: "SMS & WhatsApp Scam Simulator",
    description: "Read fictional text and chat conversations and spot classic scam patterns before they catch you.",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-2.9-.4-4.1-1L3 20l1.1-5.2A8.5 8.5 0 1 1 21 11.5z"/></svg>`,
  },
  {
    href: "#/links",
    title: "Suspicious Link Detection",
    description: "Break URLs into their parts and learn how misleading domains and subdomains trick people.",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>`,
  },
  {
    href: "#/social",
    title: "Social Engineering Scenarios",
    description: "Face fictional manipulation scenarios and choose the safest response — verify, refuse or report.",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.7-3.4 3.4-5.5 6.5-5.5s5.8 2.1 6.5 5.5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.7c2.6.3 4.8 2 5.5 4.8"/></svg>`,
  },
  {
    href: "#/quiz",
    title: "Cybersecurity Quiz",
    description: "Test what you have learned with scored multiple-choice questions and instant explanations.",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.9 2.9 0 0 1 5.6 1c0 1.8-2.8 2.3-2.8 4"/><circle cx="12" cy="17.5" r="0.5" fill="currentColor"/></svg>`,
  },
  {
    href: "#/dashboard",
    title: "Learning Dashboard",
    description: "Track your progress across all modules, review your level and see how far you have come.",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 14l3-3 3 2 4-5"/></svg>`,
  },
];

export function renderHome(container) {
  const page = document.createElement("div");
  page.className = "page";

  // Hero
  const hero = card(null);
  hero.className = "card hero";
  hero.innerHTML = `
    <h1 class="hero__title">Learn to recognize digital threats — safely</h1>
    <p class="hero__text">
      The Cyber Awareness Simulator trains you to spot phishing emails, scam messages,
      suspicious links and social engineering tactics through realistic
      <strong>but entirely fictional</strong> scenarios. Nothing you see here is real,
      and nothing is collected from you.
    </p>
    <div class="hero__actions" id="hero-actions"></div>`;
  page.appendChild(hero);

  const actions = hero.querySelector("#hero-actions");
  actions.appendChild(button("Start learning — open the first module", {
    type: "primary",
    href: "#/phishing",
  }));
  actions.appendChild(button("View my dashboard", { type: "secondary", href: "#/dashboard" }));

  // Educational simulation notice
  page.appendChild(notice(
    "This is an educational simulation. Every email, message, link and scenario is fictional " +
    "and created for training purposes. The simulator never sends messages, never asks for " +
    "real credentials, and never connects to the addresses shown.",
    { variant: "safety", icon: "🛡️" }
  ));

  // Modules section
  const section = document.createElement("section");
  section.className = "page__section";
  section.setAttribute("aria-labelledby", "modules-heading");
  section.innerHTML = `<h2 class="page__section-title" id="modules-heading">Training modules</h2>`;

  const grid = document.createElement("div");
  grid.className = "module-grid";
  MODULES.forEach((m) => grid.appendChild(moduleCard({ ...m, meta: null })));
  section.appendChild(grid);
  page.appendChild(section);

  // Progress overview placeholder
  const progressSection = document.createElement("section");
  progressSection.className = "page__section";
  progressSection.setAttribute("aria-labelledby", "progress-heading");
  progressSection.innerHTML = `<h2 class="page__section-title" id="progress-heading">Your learning progress</h2>`;

  const progressCard = card(null);
  progressCard.appendChild(buildProgressOverview());
  progressSection.appendChild(progressCard);
  page.appendChild(progressSection);

  container.appendChild(page);
}

function buildProgressOverview() {
  const wrap = document.createElement("div");
  wrap.id = "home-progress-overview";
  const pct = store.overallPercent();
  wrap.innerHTML = `
    <div class="progress-row">
      <span class="progress-row__label">Overall completion</span>
      <span class="progress-row__value">${pct}%</span>
      <div class="progress-row__track" role="progressbar" aria-valuemin="0" aria-valuemax="100"
           aria-valuenow="${pct}" aria-label="Overall completion: ${pct}%">
        <div class="progress-row__fill" style="width:${pct}%"></div>
      </div>
    </div>
    <p class="page__intro">Module results and your learning level will appear here as you
    complete the simulators and quizzes.</p>`;
  return wrap;
}

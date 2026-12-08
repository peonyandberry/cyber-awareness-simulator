/**
 * dashboard.js — Learning Dashboard.
 *
 * All statistics are derived live from the shared progress store:
 * overall completion, aggregate first-attempt accuracy, per-module
 * rows, quiz best score and the learning level (computed in store.js,
 * never persisted). Re-renders on every store change.
 */

import { pageHeader, card, notice, badge } from "../ui.js";
import { store } from "../store.js";

const MODULE_ROWS = [
  { id: "phishing", label: "Phishing Email Simulator" },
  { id: "sms", label: "SMS & WhatsApp Scam Simulator" },
  { id: "links", label: "Suspicious Link Detection" },
  { id: "social", label: "Social Engineering Scenarios" },
  { id: "quiz", label: "Cybersecurity Quiz" },
];

export function renderDashboard(container) {
  const page = document.createElement("div");
  page.className = "page";

  page.appendChild(pageHeader({
    eyebrow: "Progress",
    title: "Learning Dashboard",
    intro:
      "A live summary of your practice across all five training modules. Every figure is derived from " +
      "your first-attempt answers, stored locally in this browser only.",
  }));

  const stats = store.aggregateStats();
  const level = store.learningLevel();

  // ---- Overall progress ----
  const overallCard = card(null);
  overallCard.appendChild(buildProgressBar("Overall module completion", store.overallPercent(),
    `${stats.modulesCompleted} of ${stats.modulesTotal} modules completed`));
  overallCard.appendChild(buildProgressBar("Overall first-attempt accuracy", stats.accuracy,
    `${stats.correct} of ${stats.attempted} correct`));
  page.appendChild(section(overallCard));

  // ---- Aggregate stats ----
  const statsGrid = document.createElement("div");
  statsGrid.className = "stats-grid";
  statsGrid.style.marginTop = "1.5rem";
  statsGrid.appendChild(statCard("Scenarios attempted", `${stats.attempted}`));
  statsGrid.appendChild(statCard("Correct first attempts", `${stats.correct}`));
  statsGrid.appendChild(statCard("Incorrect first attempts", `${stats.incorrect}`));
  statsGrid.appendChild(statCard("Best quiz score", stats.bestQuizScore > 0 ? `${stats.bestQuizScore}%` : "—"));
  page.appendChild(statsGrid);

  // ---- Learning level ----
  const levelCard = card(null);
  levelCard.style.marginTop = "1.5rem";
  levelCard.appendChild(statLabel("Current learning level"));
  const levelRow = document.createElement("p");
  levelRow.appendChild(badge(level, level === "Proficient" ? "success" : level === "Developing" ? "warning" : "accent"));
  levelCard.appendChild(levelRow);
  levelCard.appendChild(statNote(levelCriteriaText(level)));
  page.appendChild(section(levelCard));

  // ---- Module breakdown ----
  const moduleCardEl = card(null);
  MODULE_ROWS.forEach((m) => {
    const row = store.getProgress().modules[m.id];
    const pct = row.attempted > 0 ? Math.round((row.correct / row.attempted) * 100) : 0;
    moduleCardEl.appendChild(buildProgressBar(
      m.label,
      pct,
      row.attempted > 0
        ? `${row.correct} of ${row.attempted} correct${row.completed ? " · completed" : ""}`
        : "not started"
    ));
  });
  page.appendChild(section(moduleCardEl, "Module breakdown"));

  // ---- Disclaimers ----
  page.appendChild(notice(
    "Reflects practice within this simulator — not a certification or measure of real-world " +
    "cybersecurity expertise.",
    { variant: "info", icon: "ⓘ" }
  ));

  page.appendChild(notice(
    "Your progress is stored locally in this browser only and is never uploaded or shared.",
    { variant: "safety", icon: "🛡️" }
  ));

  container.appendChild(page);
}

// ---- helpers ----

function levelCriteriaText(level) {
  if (level === "Proficient") {
    return "Reached: 30+ first attempts across all 5 modules, 80%+ accuracy, quiz best score 70%+.";
  }
  if (level === "Developing") {
    return "Reached: 15+ first attempts across 3+ modules with 60%+ accuracy. Proficient requires 30+ " +
      "attempts across all 5 modules, 80%+ accuracy and a quiz best score of 70%+.";
  }
  return "Answer 15+ scenarios across 3+ modules with 60%+ accuracy to reach Developing.";
}

function section(content, headingText) {
  const node = document.createElement("section");
  node.className = "page__section";
  if (headingText) {
    const h = document.createElement("h2");
    h.className = "page__section-title";
    h.textContent = headingText;
    node.appendChild(h);
  }
  node.appendChild(content);
  return node;
}

function buildProgressBar(label, pct, valueText) {
  const row = document.createElement("div");
  row.className = "progress-row";
  row.innerHTML = `
    <span class="progress-row__label">${label}</span>
    <span class="progress-row__value">${valueText ?? pct + "%"}</span>
    <div class="progress-row__track" role="progressbar" aria-valuemin="0" aria-valuemax="100"
         aria-valuenow="${pct}" aria-label="${label}: ${valueText ?? pct + "%"}">
      <div class="progress-row__fill" style="width:${pct}%"></div>
    </div>`;
  return row;
}

function statCard(label, value) {
  const el = document.createElement("div");
  el.className = "card stat-card";
  el.appendChild(statLabel(label));
  el.appendChild(statValue(value));
  return el;
}

function statLabel(text) {
  const el = document.createElement("span");
  el.className = "stat-card__label";
  el.textContent = text;
  return el;
}

function statValue(text) {
  const el = document.createElement("span");
  el.className = "stat-card__value" + (text === "—" ? " stat-card__value--muted" : "");
  el.textContent = text;
  return el;
}

function statNote(text) {
  const el = document.createElement("span");
  el.className = "stat-card__label";
  el.textContent = text;
  return el;
}

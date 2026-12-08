/**
 * social.js — Social Engineering Scenarios.
 *
 * Presents fictional manipulation situations one at a time with three
 * plausible response options (radio-group semantics, keyboard friendly).
 * Records first-attempt answers via the shared store; feedback reveals
 * the safest response, the technique used, warning signs and a
 * recommended action.
 */

import { SOCIAL_SCENARIOS } from "../data/social.js";
import { store } from "../store.js";
import { pageHeader, notice, badge, button } from "../ui.js";

const MODULE_ID = "social";

export function renderSocial(container) {
  const page = document.createElement("div");
  page.className = "page";

  page.appendChild(pageHeader({
    eyebrow: "Module 4",
    title: "Social Engineering Scenarios",
    intro:
      "Work through fictional situations involving impersonation, urgency, pretexting, baiting and " +
      "pressure. Choose the safest response for each and learn why it protects you — and why the " +
      "plausible alternatives still carry risk.",
  }));

  page.appendChild(notice(
    "All scenarios in this simulator are fictional and created for training purposes. Nothing is sent, " +
    "called or shared — every interaction stays inside this page.",
    { variant: "safety", icon: "🛡️" }
  ));

  const stage = document.createElement("div");
  stage.className = "page__section";
  page.appendChild(stage);

  container.appendChild(page);

  const progress = store.getProgress().modules[MODULE_ID];
  const answeredIds = new Set(progress.answeredIds);

  if (progress.attempted >= SOCIAL_SCENARIOS.length) {
    renderSummary(stage);
  } else {
    const next = SOCIAL_SCENARIOS.find((s) => !answeredIds.has(s.id)) || SOCIAL_SCENARIOS[0];
    renderScenario(stage, next, answeredIds);
  }
}

/* ---------------------------------------------------------------- */
/* Scenario view                                                     */
/* ---------------------------------------------------------------- */

function renderScenario(stage, scenario, answeredIds) {
  stage.innerHTML = "";

  const position = SOCIAL_SCENARIOS.indexOf(scenario) + 1;
  const total = SOCIAL_SCENARIOS.length;

  const progressLine = document.createElement("p");
  progressLine.className = "page__intro";
  progressLine.style.fontWeight = "600";
  progressLine.textContent = `Scenario ${position} of ${total} — ${answeredIds.size} answered so far · Difficulty: ${scenario.difficulty} · Channel: ${scenario.channel}`;
  stage.appendChild(progressLine);

  const banner = document.createElement("div");
  banner.className = "simulated-banner";
  banner.innerHTML = `
    <span class="simulated-banner__icon" aria-hidden="true">🛡️</span>
    <span><strong>SIMULATED — FICTIONAL EXAMPLE.</strong> This situation is invented for training and involves no real people.</span>`;
  stage.appendChild(banner);

  // Scenario panel
  const panel = document.createElement("article");
  panel.className = "card scenario-panel";
  panel.setAttribute("aria-label", `Scenario ${position} of ${total}: ${scenario.title}`);

  panel.appendChild(el("h2", "scenario-panel__title", scenario.title));

  const situation = document.createElement("p");
  situation.className = "scenario-panel__situation";
  situation.textContent = scenario.scenario;
  panel.appendChild(situation);
  stage.appendChild(panel);

  // Options as a radio group
  const fieldset = document.createElement("fieldset");
  fieldset.className = "options-group";
  const legend = document.createElement("legend");
  legend.className = "verdict-question";
  legend.textContent = "Which response is safest?";
  fieldset.appendChild(legend);

  const submitBtn = button("Submit answer", { type: "primary", onClick: () => submitSelection() });
  let selectedId = null;

  scenario.options.forEach((opt) => {
    const wrap = document.createElement("div");
    wrap.className = "option-item";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = `scenario-${scenario.id}`;
    input.id = `opt-${scenario.id}-${opt.id}`;
    input.value = opt.id;
    input.addEventListener("change", () => {
      selectedId = opt.id;
      submitBtn.disabled = false;
    });
    const label = document.createElement("label");
    label.className = "option-item__label";
    label.htmlFor = input.id;
    const letter = document.createElement("span");
    letter.className = "option-item__letter";
    letter.textContent = opt.id.toUpperCase();
    const text = document.createElement("span");
    text.className = "option-item__text";
    text.textContent = opt.text;
    label.append(letter, text);
    wrap.append(input, label);
    fieldset.appendChild(wrap);
  });

  const submitRow = document.createElement("div");
  submitRow.className = "verdict-row";
  submitBtn.disabled = true;
  submitRow.appendChild(submitBtn);
  fieldset.appendChild(submitRow);
  stage.appendChild(fieldset);

  function submitSelection() {
    if (!selectedId) return;
    const isCorrect = selectedId === scenario.correctOptionId;
    submitAnswer(scenario, isCorrect, selectedId, stage, answeredIds);
  }
}

/* ---------------------------------------------------------------- */
/* Feedback                                                          */
/* ---------------------------------------------------------------- */

function submitAnswer(scenario, isCorrect, selectedId, stage, answeredIds) {
  const isFirstAttempt = store.recordAnswer(MODULE_ID, scenario.id, isCorrect);
  answeredIds.add(scenario.id);

  stage.innerHTML = "";

  const position = SOCIAL_SCENARIOS.indexOf(scenario) + 1;
  const progressLine = document.createElement("p");
  progressLine.className = "page__intro";
  progressLine.style.fontWeight = "600";
  progressLine.textContent = `Scenario ${position} of ${SOCIAL_SCENARIOS.length} — ${answeredIds.size} answered so far · Difficulty: ${scenario.difficulty}`;
  stage.appendChild(progressLine);

  // Restate situation compactly
  const panel = document.createElement("article");
  panel.className = "card scenario-panel scenario-panel--compact";
  panel.appendChild(el("h2", "scenario-panel__title", scenario.title));
  stage.appendChild(panel);

  const feedback = document.createElement("div");
  feedback.className = "card feedback " + (isCorrect ? "feedback--correct" : "feedback--incorrect");
  feedback.setAttribute("role", "status");

  const fh = document.createElement("h2");
  fh.className = "feedback__header";
  fh.innerHTML = isCorrect
    ? '<span class="feedback__icon" aria-hidden="true">✓</span> Correct — that is the safest response!'
    : '<span class="feedback__icon" aria-hidden="true">✗</span> Not the safest choice.';
  feedback.appendChild(fh);

  const chosen = scenario.options.find((o) => o.id === selectedId);
  const chosenLine = document.createElement("p");
  chosenLine.innerHTML = `You chose: <strong>"${escapeHtml(chosen.text)}"</strong>`;
  feedback.appendChild(chosenLine);

  const safest = scenario.options.find((o) => o.id === scenario.correctOptionId);
  const safestLine = document.createElement("p");
  safestLine.innerHTML = `The safest response is <strong>"${escapeHtml(safest.text)}"</strong>.`;
  feedback.appendChild(safestLine);

  if (!isFirstAttempt) {
    const reNote = document.createElement("p");
    reNote.className = "feedback__note";
    reNote.textContent =
      "You had already answered this scenario, so this review does not change your recorded score.";
    feedback.appendChild(reNote);
  }

  const tech = document.createElement("p");
  tech.innerHTML = `Technique demonstrated: <strong>${scenario.technique}</strong>`;
  feedback.appendChild(tech);

  const why = document.createElement("div");
  why.className = "feedback__section";
  why.appendChild(el("h3", null, "Why:"));
  why.appendChild(el("p", null, scenario.explanation));
  feedback.appendChild(why);

  if (scenario.warningSigns.length > 0) {
    const flags = document.createElement("div");
    flags.className = "feedback__section";
    flags.appendChild(el("h3", null, "Warning signs in this scenario:"));
    const list = document.createElement("ol");
    scenario.warningSigns.forEach((flag) => {
      const li = document.createElement("li");
      li.textContent = flag;
      list.appendChild(li);
    });
    flags.appendChild(list);
    feedback.appendChild(flags);
  }

  const action = document.createElement("div");
  action.className = "feedback__section";
  action.appendChild(el("h3", null, "Recommended action:"));
  action.appendChild(el("p", null, scenario.recommendedAction));
  feedback.appendChild(action);

  const lesson = document.createElement("div");
  lesson.className = "feedback__section feedback__lesson";
  lesson.appendChild(el("h3", null, "Key lesson:"));
  lesson.appendChild(el("p", null, scenario.keyLesson));
  feedback.appendChild(lesson);

  stage.appendChild(feedback);

  const remaining = SOCIAL_SCENARIOS.filter((s) => !answeredIds.has(s.id));
  const actions = document.createElement("div");
  actions.className = "verdict-row";
  if (remaining.length > 0) {
    actions.appendChild(button("Next scenario →", {
      type: "primary",
      onClick: () => renderScenario(stage, remaining[0], answeredIds),
    }));
  } else {
    store.completeModule(MODULE_ID, SOCIAL_SCENARIOS.length);
    actions.appendChild(button("View your results →", {
      type: "primary",
      onClick: () => renderSummary(stage),
    }));
  }
  actions.appendChild(button("Back to Home", { type: "secondary", href: "#/" }));
  stage.appendChild(actions);

  stage.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------------------------------------------------------------- */
/* End-of-module summary                                             */
/* ---------------------------------------------------------------- */

function renderSummary(stage) {
  stage.innerHTML = "";

  const mod = store.getProgress().modules[MODULE_ID];
  const total = SOCIAL_SCENARIOS.length;

  const summary = document.createElement("div");
  summary.className = "card";
  summary.appendChild(el("h2", "page__section-title", "Module results — Social Engineering Scenarios"));

  const stats = document.createElement("div");
  stats.className = "stats-grid";
  stats.style.marginTop = "1rem";
  stats.appendChild(statCard("Scenarios attempted", `${mod.attempted} of ${total}`));
  stats.appendChild(statCard("Correct first attempts", `${mod.correct}`));
  stats.appendChild(statCard("Accuracy", `${pct(mod.correct, mod.attempted)}%`));
  summary.appendChild(stats);

  const learn = document.createElement("div");
  learn.className = "feedback__section";
  learn.style.marginTop = "1.25rem";
  learn.appendChild(el("h3", null, "Learning summary:"));
  learn.appendChild(el("p", null, summaryText(pct(mod.correct, mod.attempted))));
  summary.appendChild(learn);

  if (mod.completed) {
    const row = document.createElement("p");
    row.style.marginTop = "1rem";
    row.appendChild(badge("Module completed ✓", "success"));
    summary.appendChild(row);
  }

  stage.appendChild(summary);

  const actions = document.createElement("div");
  actions.className = "verdict-row";
  actions.style.marginTop = "1rem";
  actions.appendChild(button("Review module again", {
    type: "secondary",
    onClick: () => renderScenario(stage, SOCIAL_SCENARIOS[0], new Set(mod.answeredIds)),
  }));
  actions.appendChild(button("Back to Home", { type: "primary", href: "#/" }));
  actions.appendChild(button("Open Learning Dashboard", { type: "secondary", href: "#/dashboard" }));
  stage.appendChild(actions);
}

function summaryText(accuracy) {
  if (accuracy >= 80) {
    return "Strong result. Across impersonation, urgency, pretexting, baiting, tailgating, quid pro quo " +
      "and trust exploitation, you consistently chose verification over reaction. Carry the core habit " +
      "into real life: any request for money, codes, credentials or access gets verified through a " +
      "channel you obtain independently — and suspicious behavior gets reported.";
  }
  if (accuracy >= 50) {
    return "Good progress. Notice how often the safest option was the same move in different clothing: " +
      "end the interaction, then contact the organization or person yourself on a channel that existed " +
      "before the request. Also watch the plausible-but-risky options — asking for IDs, testing with " +
      "personal questions, or sharing 'temporary' credentials all still engage the attacker.";
  }
  return "Keep practicing. One principle covers most scenarios: verification beats reaction. When " +
    "someone pressures you — with fear, reward, authority or friendship — the safe response is to stop " +
    "engaging and reach the real organization or person through contact details you already trust.";
}

/* ---------------------------------------------------------------- */
/* Helpers                                                           */
/* ---------------------------------------------------------------- */

function pct(part, whole) {
  return whole > 0 ? Math.round((part / whole) * 100) : 0;
}

function statCard(label, value) {
  const cardEl = document.createElement("div");
  cardEl.className = "card stat-card";
  cardEl.appendChild(el("span", "stat-card__label", label));
  cardEl.appendChild(el("span", "stat-card__value", value));
  return cardEl;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
}

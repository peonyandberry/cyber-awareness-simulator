/**
 * sms.js — SMS & WhatsApp Scam Simulator.
 *
 * Presents fictional messaging conversations in a chat-style viewer,
 * records first-attempt verdicts via the shared store, teaches scam
 * tactics through explanations and numbered warning signs, and ends
 * with a per-category summary (scam vs legitimate accuracy) computed
 * from the store's per-item first-answer detail.
 */

import { SMS_SCAMS } from "../data/sms.js";
import { store } from "../store.js";
import { pageHeader, notice, badge, button } from "../ui.js";

const MODULE_ID = "sms";

export function renderSms(container) {
  const page = document.createElement("div");
  page.className = "page";

  page.appendChild(pageHeader({
    eyebrow: "Module 2",
    title: "SMS & WhatsApp Scam Simulator",
    intro:
      "Read each fictional conversation, look for impersonation, urgency and payment pressure, then " +
      "decide whether it is legitimate or a scam. Your first answer for each scenario is recorded.",
  }));

  page.appendChild(notice(
    "All conversations in this simulator are fictional and created for training purposes. Nothing is " +
    "sent, no messaging service is contacted, and links are shown as plain text only.",
    { variant: "safety", icon: "🛡️" }
  ));

  const stage = document.createElement("div");
  stage.className = "page__section";
  page.appendChild(stage);

  container.appendChild(page);

  const progress = store.getProgress().modules[MODULE_ID];
  const answeredIds = new Set(progress.answeredIds);

  if (progress.attempted >= SMS_SCAMS.length) {
    renderSummary(stage, answeredIds);
  } else {
    const next = SMS_SCAMS.find((s) => !answeredIds.has(s.id)) || SMS_SCAMS[0];
    renderScenario(stage, next, answeredIds);
  }
}

/* ---------------------------------------------------------------- */
/* Scenario view                                                     */
/* ---------------------------------------------------------------- */

function renderScenario(stage, scenario, answeredIds) {
  stage.innerHTML = "";

  const position = SMS_SCAMS.indexOf(scenario) + 1;
  const total = SMS_SCAMS.length;

  const progressLine = document.createElement("p");
  progressLine.className = "page__intro";
  progressLine.style.fontWeight = "600";
  progressLine.textContent = `Scenario ${position} of ${total} — ${answeredIds.size} answered so far`;
  stage.appendChild(progressLine);

  const banner = document.createElement("div");
  banner.className = "simulated-banner";
  banner.innerHTML = `
    <span class="simulated-banner__icon" aria-hidden="true">🛡️</span>
    <span><strong>SIMULATED — FICTIONAL EXAMPLE.</strong> This conversation is not real and comes from a training dataset.</span>`;
  stage.appendChild(banner);

  // Chat viewer
  const chat = document.createElement("article");
  chat.className = "card chat-viewer";
  chat.setAttribute("aria-label", `Conversation ${position} of ${total} (${scenario.platform} simulation)`);

  const header = document.createElement("div");
  header.className = "chat-viewer__header";
  const platformIcon = scenario.platform === "WhatsApp"
    ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-2.9-.4-4.1-1L3 20l1.1-5.2A8.5 8.5 0 1 1 21 11.5z"/></svg>'
    : '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M10 18h4"/></svg>';
  header.innerHTML = `
    <span class="chat-viewer__platform" aria-hidden="true">${platformIcon}</span>
    <div class="chat-viewer__contact">
      <span class="chat-viewer__contact-name">${escapeHtml(scenario.contact)}</span>
      <span class="chat-viewer__platform-name">${scenario.platform} simulation</span>
    </div>`;
  chat.appendChild(header);

  const thread = document.createElement("div");
  thread.className = "chat-thread";
  scenario.messages.forEach((msg) => {
    const row = document.createElement("div");
    row.className = "chat-msg " + (msg.from === "them" ? "chat-msg--them" : "chat-msg--me");
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    const text = document.createElement("p");
    text.className = "chat-bubble__text";
    text.textContent = msg.text;
    bubble.appendChild(text);
    const time = document.createElement("span");
    time.className = "chat-bubble__time";
    time.textContent = msg.time;
    bubble.appendChild(time);
    row.appendChild(bubble);
    thread.appendChild(row);
  });
  chat.appendChild(thread);
  stage.appendChild(chat);

  // Verdict
  const question = document.createElement("p");
  question.className = "verdict-question";
  question.textContent = "Your verdict — is this conversation legitimate or suspicious?";
  stage.appendChild(question);

  const verdictRow = document.createElement("div");
  verdictRow.className = "verdict-row";
  verdictRow.appendChild(button("✓  Legitimate message", {
    type: "secondary",
    onClick: () => submitVerdict(scenario, false, stage, answeredIds),
  }));
  verdictRow.appendChild(button("⚠  Scam / suspicious message", {
    type: "danger",
    onClick: () => submitVerdict(scenario, true, stage, answeredIds),
  }));
  stage.appendChild(verdictRow);
}

/* ---------------------------------------------------------------- */
/* Feedback                                                          */
/* ---------------------------------------------------------------- */

function submitVerdict(scenario, userSaysScam, stage, answeredIds) {
  const isCorrect = userSaysScam === scenario.isScam;
  const isFirstAttempt = store.recordAnswer(MODULE_ID, scenario.id, isCorrect);
  answeredIds.add(scenario.id);

  stage.innerHTML = "";

  const position = SMS_SCAMS.indexOf(scenario) + 1;
  const progressLine = document.createElement("p");
  progressLine.className = "page__intro";
  progressLine.style.fontWeight = "600";
  progressLine.textContent = `Scenario ${position} of ${SMS_SCAMS.length} — ${answeredIds.size} answered so far`;
  stage.appendChild(progressLine);

  // Compact conversation shown again for comparison
  const chat = document.createElement("article");
  chat.className = "card chat-viewer chat-viewer--compact";
  const header = document.createElement("div");
  header.className = "chat-viewer__header";
  header.innerHTML = `<div class="chat-viewer__contact"><span class="chat-viewer__contact-name">${escapeHtml(scenario.contact)}</span>
    <span class="chat-viewer__platform-name">${scenario.platform} simulation</span></div>`;
  chat.appendChild(header);
  const thread = document.createElement("div");
  thread.className = "chat-thread";
  scenario.messages.forEach((msg) => {
    const row = document.createElement("div");
    row.className = "chat-msg " + (msg.from === "them" ? "chat-msg--them" : "chat-msg--me");
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    const text = document.createElement("p");
    text.className = "chat-bubble__text";
    text.textContent = msg.text;
    bubble.appendChild(text);
    thread.appendChild(row);
  });
  chat.appendChild(thread);
  stage.appendChild(chat);

  const feedback = document.createElement("div");
  feedback.className = "card feedback " + (isCorrect ? "feedback--correct" : "feedback--incorrect");
  feedback.setAttribute("role", "status");

  const fh = document.createElement("h2");
  fh.className = "feedback__header";
  fh.innerHTML = isCorrect
    ? '<span class="feedback__icon" aria-hidden="true">✓</span> Correct — well spotted!'
    : '<span class="feedback__icon" aria-hidden="true">✗</span> Not quite.';
  feedback.appendChild(fh);

  const actual = document.createElement("p");
  actual.innerHTML = scenario.isScam
    ? "This conversation is a <strong>scam / suspicious</strong> message."
    : "This conversation is <strong>legitimate</strong>.";
  feedback.appendChild(actual);

  if (!isFirstAttempt) {
    const reNote = document.createElement("p");
    reNote.className = "feedback__note";
    reNote.textContent =
      "You had already answered this scenario, so this review does not change your recorded score.";
    feedback.appendChild(reNote);
  }

  const why = document.createElement("div");
  why.className = "feedback__section";
  why.appendChild(el("h3", null, "Why:"));
  why.appendChild(el("p", null, scenario.explanation));
  feedback.appendChild(why);

  if (scenario.isScam && scenario.redFlags.length > 0) {
    const flags = document.createElement("div");
    flags.className = "feedback__section";
    flags.appendChild(el("h3", null, "Warning signs in this conversation:"));
    const list = document.createElement("ol");
    scenario.redFlags.forEach((flag) => {
      const li = document.createElement("li");
      li.textContent = flag;
      list.appendChild(li);
    });
    flags.appendChild(list);
    feedback.appendChild(flags);
  }

  const lesson = document.createElement("div");
  lesson.className = "feedback__section feedback__lesson";
  lesson.appendChild(el("h3", null, "Key lesson:"));
  lesson.appendChild(el("p", null, scenario.keyLesson));
  feedback.appendChild(lesson);

  stage.appendChild(feedback);

  const remaining = SMS_SCAMS.filter((s) => !answeredIds.has(s.id));
  const actions = document.createElement("div");
  actions.className = "verdict-row";
  if (remaining.length > 0) {
    actions.appendChild(button("Next scenario →", {
      type: "primary",
      onClick: () => renderScenario(stage, remaining[0], answeredIds),
    }));
  } else {
    store.completeModule(MODULE_ID, SMS_SCAMS.length);
    actions.appendChild(button("View your results →", {
      type: "primary",
      onClick: () => renderSummary(stage, answeredIds),
    }));
  }
  actions.appendChild(button("Back to Home", { type: "secondary", href: "#/" }));
  stage.appendChild(actions);

  stage.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------------------------------------------------------------- */
/* End-of-module summary (per-category, from first answers)          */
/* ---------------------------------------------------------------- */

function renderSummary(stage, answeredIds) {
  stage.innerHTML = "";

  const mod = store.getProgress().modules[MODULE_ID];
  const total = SMS_SCAMS.length;

  const scamScenarios = SMS_SCAMS.filter((s) => s.isScam);
  const legitScenarios = SMS_SCAMS.filter((s) => !s.isScam);

  const scamAnswered = scamScenarios.filter((s) => mod.firstAnswers[s.id] !== undefined);
  const legitAnswered = legitScenarios.filter((s) => mod.firstAnswers[s.id] !== undefined);
  const scamCorrect = scamAnswered.filter((s) => mod.firstAnswers[s.id] === true).length;
  const legitCorrect = legitAnswered.filter((s) => mod.firstAnswers[s.id] === true).length;

  const summary = document.createElement("div");
  summary.className = "card";
  summary.appendChild(el("h2", "page__section-title", "Module results — SMS & WhatsApp Scam Simulator"));

  const stats = document.createElement("div");
  stats.className = "stats-grid";
  stats.style.marginTop = "1rem";
  stats.appendChild(statCard("Scenarios attempted", `${mod.attempted} of ${total}`));
  stats.appendChild(statCard("Correct first-attempt answers", `${mod.correct}`));
  stats.appendChild(statCard("Accuracy", `${pct(mod.correct, mod.attempted)}%`));
  stats.appendChild(statCard("Scam scenarios correct", `${scamCorrect} of ${scamScenarios.length}`));
  stats.appendChild(statCard("Legitimate scenarios correct", `${legitCorrect} of ${legitScenarios.length}`));
  summary.appendChild(stats);

  const learn = document.createElement("div");
  learn.className = "feedback__section";
  learn.style.marginTop = "1.25rem";
  learn.appendChild(el("h3", null, "Learning summary:"));
  learn.appendChild(el("p", null, learningSummaryText(pct(mod.correct, mod.attempted), scamCorrect, legitCorrect)));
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
    onClick: () => renderScenario(stage, SMS_SCAMS[0], new Set(mod.answeredIds)),
  }));
  actions.appendChild(button("Back to Home", { type: "primary", href: "#/" }));
  actions.appendChild(button("Open Learning Dashboard", { type: "secondary", href: "#/dashboard" }));
  stage.appendChild(actions);
}

function learningSummaryText(accuracy, scamCorrect, legitCorrect) {
  if (accuracy >= 80) {
    return "Strong result. You are recognizing the core scam mechanics: impersonation with secrecy, " +
      "urgency deadlines, small 'fee' requests, and OTP/TAC collection. Keep verifying any payment or " +
      "code request through a channel you contact yourself — that single habit defeats nearly every " +
      "pattern shown here.";
  }
  if (accuracy >= 50) {
    return "Solid progress. Focus on the repeating core: anyone asking for money, codes or secrecy on a " +
      "new or unexpected channel needs verification through the old trusted channel — a saved number, an " +
      "official app, a printed hotline. Also remember that normal messages from saved contacts exist; " +
      "suspicion should come from the request, not the notification.";
  }
  return "Keep practicing. Two habits to build: (1) whenever money, codes or personal details are " +
    "requested, pause and verify through an independent channel you already trust; (2) read who is " +
    "really asking — a new number claiming to be family, an unverified business account, or an " +
    "unrecognized 'officer' all deserve a verification call before any response.";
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

/**
 * links.js — Suspicious Link Detection Simulator.
 *
 * Shows one fictional URL at a time in a browser-address-bar-style viewer
 * with a color-coded anatomy breakdown (protocol, subdomain, registered
 * domain, path, query). Records first-attempt verdicts via the shared
 * store; summary reports per-category accuracy from firstAnswers.
 *
 * SAFETY: URLs are rendered as plain text only — never anchors, never
 * opened, never fetched. No network requests are made to scenario URLs.
 */

import { LINK_SCENARIOS } from "../data/links.js";
import { store } from "../store.js";
import { pageHeader, notice, badge, button } from "../ui.js";

const MODULE_ID = "links";

export function renderLinks(container) {
  const page = document.createElement("div");
  page.className = "page";

  page.appendChild(pageHeader({
    eyebrow: "Module 3",
    title: "Suspicious Link Detection",
    intro:
      "Examine each fictional URL with a full anatomy breakdown — protocol, subdomain, registered " +
      "domain, path and query — and decide whether it is legitimate or suspicious. Links are plain " +
      "text and are never opened by the simulator.",
  }));

  page.appendChild(notice(
    "All URLs in this simulator are fictional examples using reserved domains. They are displayed as " +
    "plain text: the simulator never opens, visits or fetches them, and never sends any data anywhere.",
    { variant: "safety", icon: "🛡️" }
  ));

  const stage = document.createElement("div");
  stage.className = "page__section";
  page.appendChild(stage);

  container.appendChild(page);

  const progress = store.getProgress().modules[MODULE_ID];
  const answeredIds = new Set(progress.answeredIds);

  if (progress.attempted >= LINK_SCENARIOS.length) {
    renderSummary(stage);
  } else {
    const next = LINK_SCENARIOS.find((s) => !answeredIds.has(s.id)) || LINK_SCENARIOS[0];
    renderScenario(stage, next, answeredIds);
  }
}

/* ---------------------------------------------------------------- */
/* URL anatomy                                                       */
/* ---------------------------------------------------------------- */

/**
 * Splits a fictional URL into display segments. Simple, educational
 * parser — not a general URL validator. The registered domain is the
 * last two labels of the hostname (sufficient for the .example
 * scenarios used here).
 */
function parseUrlParts(url) {
  const parts = { protocol: "", subdomain: "", domain: "", path: "", query: "" };
  let rest = url;
  const schemeIdx = rest.indexOf("://");
  if (schemeIdx !== -1) {
    parts.protocol = rest.slice(0, schemeIdx + 3);
    rest = rest.slice(schemeIdx + 3);
  }
  const slashIdx = rest.indexOf("/");
  const hostAndPath = slashIdx === -1 ? rest : rest.slice(0, slashIdx);
  const pathAndQuery = slashIdx === -1 ? "" : rest.slice(slashIdx);

  const qIdx = pathAndQuery.indexOf("?");
  if (qIdx !== -1) {
    parts.path = pathAndQuery.slice(0, qIdx);
    parts.query = pathAndQuery.slice(qIdx);
  } else {
    parts.path = pathAndQuery;
  }

  const labels = hostAndPath.split(".");
  if (labels.length > 2) {
    parts.subdomain = labels.slice(0, -2).join(".") + ".";
    parts.domain = labels.slice(-2).join(".");
  } else {
    parts.domain = hostAndPath;
  }
  return parts;
}

/* ---------------------------------------------------------------- */
/* Scenario view                                                     */
/* ---------------------------------------------------------------- */

function renderScenario(stage, scenario, answeredIds) {
  stage.innerHTML = "";

  const position = LINK_SCENARIOS.indexOf(scenario) + 1;
  const total = LINK_SCENARIOS.length;

  const progressLine = document.createElement("p");
  progressLine.className = "page__intro";
  progressLine.style.fontWeight = "600";
  progressLine.textContent = `Scenario ${position} of ${total} — ${answeredIds.size} answered so far · Difficulty: ${scenario.difficulty}`;
  stage.appendChild(progressLine);

  const banner = document.createElement("div");
  banner.className = "simulated-banner";
  banner.innerHTML = `
    <span class="simulated-banner__icon" aria-hidden="true">🛡️</span>
    <span><strong>SIMULATED — FICTIONAL EXAMPLE.</strong> This URL is not real and must not be opened. The simulator never fetches it.</span>`;
  stage.appendChild(banner);

  // Address-bar viewer
  const viewer = document.createElement("article");
  viewer.className = "card url-viewer";
  viewer.setAttribute("aria-label", `URL scenario ${position} of ${total}`);

  const bar = document.createElement("div");
  bar.className = "url-viewer__bar";
  const lock = document.createElement("span");
  lock.className = "url-viewer__lock";
  lock.setAttribute("aria-hidden", "true");
  lock.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const urlText = document.createElement("span");
  urlText.className = "url-viewer__text";
  urlText.textContent = scenario.url; // plain text — never an anchor
  bar.append(lock, urlText);
  viewer.appendChild(bar);

  // Anatomy breakdown
  const parts = parseUrlParts(scenario.url);
  const anatomy = document.createElement("div");
  anatomy.className = "url-anatomy";
  anatomy.setAttribute("aria-label", "URL parts breakdown");

  anatomy.appendChild(anatomyRow("Protocol", parts.protocol, "protocol"));
  anatomy.appendChild(anatomyRow("Subdomain", parts.subdomain || "— (none)", "subdomain"));
  anatomy.appendChild(anatomyRow("Registered domain", parts.domain, "domain"));
  if (parts.path) anatomy.appendChild(anatomyRow("Path", parts.path, "path"));
  if (parts.query) anatomy.appendChild(anatomyRow("Query parameters", parts.query, "query"));
  viewer.appendChild(anatomy);

  const anatomyNote = document.createElement("p");
  anatomyNote.className = "url-anatomy__note";
  anatomyNote.textContent =
    "The registered domain is the link's true owner. Everything before it is decoration; everything after it is a page on that site.";
  viewer.appendChild(anatomyNote);

  stage.appendChild(viewer);

  // Verdict
  const question = document.createElement("p");
  question.className = "verdict-question";
  question.textContent = "Your verdict — is this link legitimate or suspicious?";
  stage.appendChild(question);

  const verdictRow = document.createElement("div");
  verdictRow.className = "verdict-row";
  verdictRow.appendChild(button("✓  Legitimate link", {
    type: "secondary",
    onClick: () => submitVerdict(scenario, false, stage, answeredIds),
  }));
  verdictRow.appendChild(button("⚠  Suspicious link", {
    type: "danger",
    onClick: () => submitVerdict(scenario, true, stage, answeredIds),
  }));
  stage.appendChild(verdictRow);
}

function anatomyRow(labelText, valueText, segmentClass) {
  const row = document.createElement("div");
  row.className = "url-anatomy__row";
  const label = document.createElement("span");
  label.className = "url-anatomy__label";
  label.textContent = labelText;
  const value = document.createElement("code");
  value.className = `url-anatomy__value url-anatomy__value--${segmentClass}`;
  value.textContent = valueText;
  row.append(label, value);
  return row;
}

/* ---------------------------------------------------------------- */
/* Feedback                                                          */
/* ---------------------------------------------------------------- */

function submitVerdict(scenario, userSaysSuspicious, stage, answeredIds) {
  const isCorrect = userSaysSuspicious === scenario.isSuspicious;
  const isFirstAttempt = store.recordAnswer(MODULE_ID, scenario.id, isCorrect);
  answeredIds.add(scenario.id);

  stage.innerHTML = "";

  const position = LINK_SCENARIOS.indexOf(scenario) + 1;
  const progressLine = document.createElement("p");
  progressLine.className = "page__intro";
  progressLine.style.fontWeight = "600";
  progressLine.textContent = `Scenario ${position} of ${LINK_SCENARIOS.length} — ${answeredIds.size} answered so far · Difficulty: ${scenario.difficulty}`;
  stage.appendChild(progressLine);

  const banner = document.createElement("div");
  banner.className = "simulated-banner";
  banner.innerHTML = `
    <span class="simulated-banner__icon" aria-hidden="true">🛡️</span>
    <span><strong>SIMULATED — FICTIONAL EXAMPLE.</strong> Compare the URL against the feedback below.</span>`;
  stage.appendChild(banner);

  const viewer = document.createElement("article");
  viewer.className = "card url-viewer url-viewer--compact";
  const bar = document.createElement("div");
  bar.className = "url-viewer__bar";
  const urlText = document.createElement("span");
  urlText.className = "url-viewer__text";
  urlText.textContent = scenario.url;
  bar.appendChild(urlText);
  viewer.appendChild(bar);
  const parts = parseUrlParts(scenario.url);
  const anatomy = document.createElement("div");
  anatomy.className = "url-anatomy";
  anatomy.appendChild(anatomyRow("Registered domain", parts.domain, "domain"));
  if (parts.subdomain) anatomy.appendChild(anatomyRow("Subdomain", parts.subdomain, "subdomain"));
  viewer.appendChild(anatomy);
  stage.appendChild(viewer);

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
  actual.innerHTML = scenario.isSuspicious
    ? "This link is <strong>suspicious</strong>."
    : "This link is <strong>legitimate</strong>.";
  feedback.appendChild(actual);

  if (!isFirstAttempt) {
    const reNote = document.createElement("p");
    reNote.className = "feedback__note";
    reNote.textContent =
      "You had already answered this scenario, so this review does not change your recorded score.";
    feedback.appendChild(reNote);
  }

  const cat = document.createElement("p");
  cat.innerHTML = `Pattern demonstrated: <strong>${scenario.category}</strong>`;
  feedback.appendChild(cat);

  const why = document.createElement("div");
  why.className = "feedback__section";
  why.appendChild(el("h3", null, "Why:"));
  why.appendChild(el("p", null, scenario.explanation));
  feedback.appendChild(why);

  if (scenario.isSuspicious && scenario.redFlags.length > 0) {
    const flags = document.createElement("div");
    flags.className = "feedback__section";
    flags.appendChild(el("h3", null, "Warning signs in this URL:"));
    const list = document.createElement("ol");
    scenario.redFlags.forEach((flag) => {
      const li = document.createElement("li");
      li.textContent = flag;
      list.appendChild(li);
    });
    flags.appendChild(list);
    feedback.appendChild(flags);
  } else {
    const verify = document.createElement("div");
    verify.className = "feedback__section";
    verify.appendChild(el("p", null,
      "Remember: even for legitimate links, verify the destination independently when money or " +
      "credentials are involved — prefer your own bookmark or typing the address yourself."
    ));
    feedback.appendChild(verify);
  }

  const lesson = document.createElement("div");
  lesson.className = "feedback__section feedback__lesson";
  lesson.appendChild(el("h3", null, "Key lesson:"));
  lesson.appendChild(el("p", null, scenario.keyLesson));
  feedback.appendChild(lesson);

  stage.appendChild(feedback);

  const remaining = LINK_SCENARIOS.filter((s) => !answeredIds.has(s.id));
  const actions = document.createElement("div");
  actions.className = "verdict-row";
  if (remaining.length > 0) {
    actions.appendChild(button("Next scenario →", {
      type: "primary",
      onClick: () => renderScenario(stage, remaining[0], answeredIds),
    }));
  } else {
    store.completeModule(MODULE_ID, LINK_SCENARIOS.length);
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
  const total = LINK_SCENARIOS.length;

  const suspiciousSet = LINK_SCENARIOS.filter((s) => s.isSuspicious);
  const legitSet = LINK_SCENARIOS.filter((s) => !s.isSuspicious);
  const suspiciousCorrect = suspiciousSet.filter((s) => mod.firstAnswers[s.id] === true).length;
  const legitCorrect = legitSet.filter((s) => mod.firstAnswers[s.id] === true).length;

  const summary = document.createElement("div");
  summary.className = "card";
  summary.appendChild(el("h2", "page__section-title", "Module results — Suspicious Link Detection"));

  const stats = document.createElement("div");
  stats.className = "stats-grid";
  stats.style.marginTop = "1rem";
  stats.appendChild(statCard("Scenarios attempted", `${mod.attempted} of ${total}`));
  stats.appendChild(statCard("Correct first attempts", `${mod.correct}`));
  stats.appendChild(statCard("Accuracy", `${pct(mod.correct, mod.attempted)}%`));
  stats.appendChild(statCard("Suspicious links correct", `${suspiciousCorrect} of ${suspiciousSet.length}`));
  stats.appendChild(statCard("Legitimate links correct", `${legitCorrect} of ${legitSet.length}`));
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
    onClick: () => renderScenario(stage, LINK_SCENARIOS[0], new Set(mod.answeredIds)),
  }));
  actions.appendChild(button("Back to Home", { type: "primary", href: "#/" }));
  actions.appendChild(button("Open Learning Dashboard", { type: "secondary", href: "#/dashboard" }));
  stage.appendChild(actions);
}

function summaryText(accuracy) {
  if (accuracy >= 80) {
    return "Strong result. You are reading URLs the way security practitioners do: identify the " +
      "registered domain first, treat subdomains as decoration, and treat hidden destinations and IP " +
      "links with caution. Keep verifying destinations through your own bookmarks when credentials or " +
      "money are involved.";
  }
  if (accuracy >= 50) {
    return "Solid progress. The two habits to drill: (1) read the hostname right-to-left — the domain " +
      "is the two labels just before the first single slash; (2) HTTPS is only encryption, not " +
      "trustworthiness — a certificate proves the site owns its own (possibly fake) domain, nothing more.";
  }
  return "Keep practicing. Start with one rule: find the registered domain — the two labels right " +
    "before the first single slash. If that domain does not match the brand the link claims, the link " +
    "is not that brand's, however official everything else looks.";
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

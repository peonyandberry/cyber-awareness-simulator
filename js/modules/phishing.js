/**
 * phishing.js — Phishing Email Simulator.
 *
 * Presents fictional emails one at a time in a mail-style viewer, records
 * the user's verdict (first attempt counts), shows explanations and red
 * flags, and ends with a summary. Reuses shared UI builders and the
 * central progress store.
 */

import { PHISHING_EMAILS } from "../data/phishing.js";
import { store } from "../store.js";
import { pageHeader, notice, badge, button } from "../ui.js";

const MODULE_ID = "phishing";

export function renderPhishing(container) {
  const page = document.createElement("div");
  page.className = "page";

  page.appendChild(pageHeader({
    eyebrow: "Module 1",
    title: "Phishing Email Simulator",
    intro:
      "Read each fictional email, inspect the sender, message and displayed links, then decide " +
      "whether it is legitimate or a phishing attempt. Your first answer for each email is recorded.",
  }));

  page.appendChild(notice(
    "All emails in this simulator are fictional and created for training purposes. Links are shown " +
    "as plain text and are never opened. The simulator never sends messages or collects information.",
    { variant: "safety", icon: "🛡️" }
  ));

  const stage = document.createElement("div");
  stage.className = "page__section";
  page.appendChild(stage);

  container.appendChild(page);

  const progress = store.getProgress().modules[MODULE_ID];
  const answeredIds = new Set(progress.answeredIds);
  const allAnswered = progress.attempted >= PHISHING_EMAILS.length;

  if (allAnswered) {
    renderSummary(stage, { reviewMode: false });
  } else {
    const nextEmail = PHISHING_EMAILS.find((e) => !answeredIds.has(e.id)) || PHISHING_EMAILS[0];
    renderEmail(stage, nextEmail, answeredIds);
  }
}

/* ---------------------------------------------------------------- */
/* Email view                                                        */
/* ---------------------------------------------------------------- */

function renderEmail(stage, email, answeredIds) {
  stage.innerHTML = "";

  const position = PHISHING_EMAILS.indexOf(email) + 1;
  const total = PHISHING_EMAILS.length;
  const answeredCount = answeredIds.size;

  // Progress indicator
  const progressLine = document.createElement("p");
  progressLine.className = "page__intro";
  progressLine.style.fontWeight = "600";
  progressLine.textContent = `Email ${position} of ${total} — ${answeredCount} answered so far`;
  stage.appendChild(progressLine);

  // Simulated banner
  const banner = document.createElement("div");
  banner.className = "simulated-banner";
  banner.innerHTML = `
    <span class="simulated-banner__icon" aria-hidden="true">🛡️</span>
    <span><strong>SIMULATED — FICTIONAL EXAMPLE.</strong> This email is not real and comes from a training dataset.</span>`;
  stage.appendChild(banner);

  // Email viewer
  const viewer = document.createElement("article");
  viewer.className = "card email-viewer";
  viewer.setAttribute("aria-label", `Email ${position} of ${total}`);

  viewer.appendChild(emailMetaRow("From:", email.sender));
  viewer.appendChild(emailMetaRow("Subject:", email.subject));

  const body = document.createElement("div");
  body.className = "email-viewer__body";
  email.body.split("\n\n").forEach((para) => {
    const p = document.createElement("p");
    p.textContent = para;
    body.appendChild(p);
  });
  viewer.appendChild(body);

  if (email.links.length > 0) {
    const linksBlock = document.createElement("div");
    linksBlock.className = "email-viewer__links";
    const label = document.createElement("span");
    label.className = "email-viewer__links-label";
    label.textContent = "Link displayed in this email (plain text — not clickable):";
    linksBlock.appendChild(label);
    email.links.forEach((url) => {
      const chip = document.createElement("code");
      chip.className = "url-chip";
      chip.textContent = url;
      linksBlock.appendChild(chip);
    });
    viewer.appendChild(linksBlock);
  }

  stage.appendChild(viewer);

  // Verdict question
  const question = document.createElement("p");
  question.className = "verdict-question";
  question.textContent = "Your verdict — what kind of email is this?";
  stage.appendChild(question);

  const verdictRow = document.createElement("div");
  verdictRow.className = "verdict-row";
  verdictRow.appendChild(button("✓  Legitimate email", {
    type: "secondary",
    onClick: () => submitVerdict(email, false, stage, answeredIds),
  }));
  verdictRow.appendChild(button("⚠  Phishing email", {
    type: "danger",
    onClick: () => submitVerdict(email, true, stage, answeredIds),
  }));
  stage.appendChild(verdictRow);
}

function emailMetaRow(labelText, valueText) {
  const row = document.createElement("div");
  row.className = "email-viewer__meta";
  const label = document.createElement("span");
  label.className = "email-viewer__meta-label";
  label.textContent = labelText;
  const value = document.createElement("span");
  value.className = "email-viewer__meta-value";
  value.textContent = valueText;
  row.append(label, value);
  return row;
}

/* ---------------------------------------------------------------- */
/* Feedback                                                          */
/* ---------------------------------------------------------------- */

function submitVerdict(email, userSaysPhishing, stage, answeredIds) {
  const isCorrect = userSaysPhishing === email.isPhishing;
  const isFirstAttempt = store.recordAnswer(MODULE_ID, email.id, isCorrect);
  answeredIds.add(email.id);

  stage.innerHTML = "";

  const position = PHISHING_EMAILS.indexOf(email) + 1;
  const progressLine = document.createElement("p");
  progressLine.className = "page__intro";
  progressLine.style.fontWeight = "600";
  progressLine.textContent = `Email ${position} of ${PHISHING_EMAILS.length} — ${answeredIds.size} answered so far`;
  stage.appendChild(progressLine);

  // Email shown again for comparison with feedback
  const banner = document.createElement("div");
  banner.className = "simulated-banner";
  banner.innerHTML = `
    <span class="simulated-banner__icon" aria-hidden="true">🛡️</span>
    <span><strong>SIMULATED — FICTIONAL EXAMPLE.</strong> Review the email against the feedback below.</span>`;
  stage.appendChild(banner);

  const viewer = document.createElement("article");
  viewer.className = "card email-viewer email-viewer--compact";
  viewer.appendChild(emailMetaRow("From:", email.sender));
  viewer.appendChild(emailMetaRow("Subject:", email.subject));
  stage.appendChild(viewer);

  // Feedback panel: icon + text header so it works without color alone
  const feedback = document.createElement("div");
  feedback.className = "card feedback " + (isCorrect ? "feedback--correct" : "feedback--incorrect");
  feedback.setAttribute("role", "status");

  const header = document.createElement("h2");
  header.className = "feedback__header";
  header.innerHTML = isCorrect
    ? '<span class="feedback__icon" aria-hidden="true">✓</span> Correct — well spotted!'
    : '<span class="feedback__icon" aria-hidden="true">✗</span> Not quite.';
  feedback.appendChild(header);

  const actual = document.createElement("p");
  actual.innerHTML = email.isPhishing
    ? "This email is <strong>phishing</strong>."
    : "This email is <strong>legitimate</strong>.";
  feedback.appendChild(actual);

  if (!isFirstAttempt) {
    const reNote = document.createElement("p");
    reNote.className = "feedback__note";
    reNote.textContent =
      "You had already answered this email, so this review does not change your recorded score.";
    feedback.appendChild(reNote);
  }

  // Explanation
  const why = document.createElement("div");
  why.className = "feedback__section";
  const whyTitle = document.createElement("h3");
  whyTitle.textContent = "Why:";
  why.appendChild(whyTitle);
  const whyText = document.createElement("p");
  whyText.textContent = email.explanation;
  why.appendChild(whyText);
  feedback.appendChild(why);

  // Red flags
  if (email.isPhishing && email.redFlags.length > 0) {
    const flags = document.createElement("div");
    flags.className = "feedback__section";
    const flagsTitle = document.createElement("h3");
    flagsTitle.textContent = "Warning signs in this email:";
    flags.appendChild(flagsTitle);
    const list = document.createElement("ol");
    email.redFlags.forEach((flag) => {
      const li = document.createElement("li");
      li.textContent = flag;
      list.appendChild(li);
    });
    flags.appendChild(list);
    feedback.appendChild(flags);
  }

  // Key lesson
  const lesson = document.createElement("div");
  lesson.className = "feedback__section feedback__lesson";
  const lessonTitle = document.createElement("h3");
  lessonTitle.textContent = "Key lesson:";
  lesson.appendChild(lessonTitle);
  const lessonText = document.createElement("p");
  lessonText.textContent = email.keyLesson;
  lesson.appendChild(lessonText);
  feedback.appendChild(lesson);

  stage.appendChild(feedback);

  // Next action
  const remaining = PHISHING_EMAILS.filter((e) => !answeredIds.has(e.id));
  const actions = document.createElement("div");
  actions.className = "verdict-row";

  if (remaining.length > 0) {
    actions.appendChild(button("Next email →", {
      type: "primary",
      onClick: () => renderEmail(stage, remaining[0], answeredIds),
    }));
  } else {
    store.completeModule(MODULE_ID, PHISHING_EMAILS.length);
    actions.appendChild(button("View your results →", {
      type: "primary",
      onClick: () => renderSummary(stage, { reviewMode: true }),
    }));
  }
  actions.appendChild(button("Back to Home", { type: "secondary", href: "#/" }));
  stage.appendChild(actions);

  stage.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------------------------------------------------------------- */
/* End-of-module summary                                             */
/* ---------------------------------------------------------------- */

function renderSummary(stage, { reviewMode }) {
  stage.innerHTML = "";

  const mod = store.getProgress().modules[MODULE_ID];
  const total = PHISHING_EMAILS.length;
  const attempted = mod.attempted;
  const correct = mod.correct;
  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

  const phishingSet = PHISHING_EMAILS.filter((e) => e.isPhishing);
  const legitSet = PHISHING_EMAILS.filter((e) => !e.isPhishing);
  // Per-category correctness from recorded answers cannot be reconstructed
  // per item from counts alone, so the summary reports first-attempt stats
  // overall plus the dataset composition.
  const summary = document.createElement("div");
  summary.className = "card";

  summary.appendChild(el("h2", "page__section-title", "Module results — Phishing Email Simulator"));

  const stats = document.createElement("div");
  stats.className = "stats-grid";
  stats.style.marginTop = "1rem";
  stats.appendChild(statCard("Unique emails attempted", `${attempted} of ${total}`));
  stats.appendChild(statCard("Correct first-attempt decisions", `${correct}`));
  stats.appendChild(statCard("Accuracy", `${accuracy}%`));
  stats.appendChild(statCard(
    "Dataset composition",
    `${phishingSet.length} phishing · ${legitSet.length} legitimate`
  ));
  summary.appendChild(stats);

  // Learning summary text
  const learn = document.createElement("div");
  learn.className = "feedback__section";
  learn.style.marginTop = "1.25rem";
  const learnTitle = document.createElement("h3");
  learnTitle.textContent = "Learning summary:";
  learn.appendChild(learnTitle);
  const learnText = document.createElement("p");
  learnText.textContent =
    accuracy >= 80
      ? "Strong result. You are distinguishing look-alike domains, urgency pressure and credential " +
        "requests from ordinary email. Keep verifying unexpected requests through official channels — " +
        "the habit matters more than any single verdict."
      : accuracy >= 50
        ? "Solid start. Watch the recurring patterns: look-alike domains, deadlines that pressure you, " +
          "and any request for passwords, OTPs, bank details or documents. When in doubt, verify through " +
          "a channel you contact yourself — and remember that legitimate emails exist too; links and " +
          "money do not automatically mean phishing."
        : "Good that you are practicing. Focus on two habits: (1) read the actual sender domain, not the " +
          "display name; (2) treat urgency plus a request for sensitive information as a red flag. " +
          "Review the explanations above, then go through the module again — the review does not " +
          "overwrite your first-attempt score.";
  learn.appendChild(learnText);
  summary.appendChild(learn);

  // Completion badge
  if (mod.completed) {
    summary.appendChild(badgeRow(mod));
  }

  stage.appendChild(summary);

  const actions = document.createElement("div");
  actions.className = "verdict-row";
  actions.style.marginTop = "1rem";
  actions.appendChild(button("Review module again", {
    type: "secondary",
    onClick: () => {
      const firstUnanswered = PHISHING_EMAILS.find((e) => true); // review starts from the top
      renderEmail(stage, firstUnanswered, new Set(mod.answeredIds));
    },
  }));
  actions.appendChild(button("Back to Home", { type: "primary", href: "#/" }));
  actions.appendChild(button("Open Learning Dashboard", { type: "secondary", href: "#/dashboard" }));
  stage.appendChild(actions);
}

function badgeRow(mod) {
  const row = document.createElement("p");
  row.style.marginTop = "1rem";
  row.appendChild(badge("Module completed ✓", "success"));
  return row;
}

function statCard(label, value) {
  const cardEl = document.createElement("div");
  cardEl.className = "card stat-card";
  const l = document.createElement("span");
  l.className = "stat-card__label";
  l.textContent = label;
  const v = document.createElement("span");
  v.className = "stat-card__value";
  v.textContent = value;
  cardEl.append(l, v);
  return cardEl;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/**
 * quiz.js — Cyber Awareness Quiz.
 *
 * Presents one question at a time with four options (radio-group
 * semantics). Records first answers via the shared store; a retry
 * never overwrites first-attempt results. Completed runs update the
 * best quiz score (highest wins). The results screen reports the
 * run score, per-category breakdown and a performance category
 * (Beginner < 50%, Developing 50–79%, Proficient ≥ 80%) scoped to
 * this simulator.
 */

import { QUIZ_QUESTIONS } from "../data/quiz.js";
import { store } from "../store.js";
import { pageHeader, notice, badge, button } from "../ui.js";

const MODULE_ID = "quiz";

export function renderQuiz(container) {
  const page = document.createElement("div");
  page.className = "page";

  page.appendChild(pageHeader({
    eyebrow: "Module 5",
    title: "Cybersecurity Quiz",
    intro:
      "Sixteen questions covering phishing, messaging scams, suspicious links and social engineering — " +
      "everything the simulators taught. Answer each question and review the explanation, whatever " +
      "your score.",
  }));

  page.appendChild(notice(
    "This quiz measures your understanding within this simulator. It is not a professional " +
    "cybersecurity certification.",
    { variant: "info", icon: "ⓘ" }
  ));

  const stage = document.createElement("div");
  stage.className = "page__section";
  page.appendChild(stage);

  container.appendChild(page);

  const mod = store.getProgress().modules[MODULE_ID];
  const answeredIds = new Set(mod.answeredIds);

  if (mod.attempted >= QUIZ_QUESTIONS.length) {
    renderResults(stage, { freshRun: false });
  } else {
    const nextIndex = QUIZ_QUESTIONS.findIndex((q) => !answeredIds.has(q.id));
    const next = nextIndex === -1 ? QUIZ_QUESTIONS[0] : QUIZ_QUESTIONS[nextIndex];
    renderQuestion(stage, next, answeredIds, { correct: 0, answered: 0, index: nextIndex });
  }
}

/* ---------------------------------------------------------------- */
/* Question view                                                     */
/* ---------------------------------------------------------------- */

function renderQuestion(stage, question, answeredIds, run) {
  stage.innerHTML = "";

  const position = run.index + 1;
  const total = QUIZ_QUESTIONS.length;

  const progressLine = document.createElement("p");
  progressLine.className = "page__intro";
  progressLine.style.fontWeight = "600";
  progressLine.textContent = `Question ${position} of ${total} — ${answeredIds.size} answered · ${question.category} · ${question.difficulty}`;
  stage.appendChild(progressLine);

  // Progress bar through the quiz
  const bar = document.createElement("div");
  bar.className = "quiz-progress";
  const fill = document.createElement("div");
  fill.className = "quiz-progress__fill";
  fill.style.width = `${Math.round((answeredIds.size / total) * 100)}%`;
  bar.setAttribute("role", "progressbar");
  bar.setAttribute("aria-valuemin", "0");
  bar.setAttribute("aria-valuemax", String(total));
  bar.setAttribute("aria-valuenow", String(answeredIds.size));
  bar.setAttribute("aria-label", `Quiz progress: ${answeredIds.size} of ${total} answered`);
  bar.appendChild(fill);
  stage.appendChild(bar);

  const panel = document.createElement("article");
  panel.className = "card scenario-panel";
  panel.setAttribute("aria-label", `Question ${position} of ${total}`);
  panel.appendChild(el("h2", "scenario-panel__title", question.question));
  stage.appendChild(panel);

  // Options
  const fieldset = document.createElement("fieldset");
  fieldset.className = "options-group";
  const legend = document.createElement("legend");
  legend.className = "verdict-question";
  legend.textContent = "Choose one answer:";
  fieldset.appendChild(legend);

  let selectedId = null;
  const submitBtn = button("Submit answer", { type: "primary", onClick: () => submitSelection() });
  submitBtn.disabled = true;

  question.options.forEach((opt) => {
    const wrap = document.createElement("div");
    wrap.className = "option-item";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = `quiz-${question.id}`;
    input.id = `quizopt-${question.id}-${opt.id}`;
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
  submitRow.appendChild(submitBtn);
  fieldset.appendChild(submitRow);
  stage.appendChild(fieldset);

  function submitSelection() {
    if (!selectedId) return;
    submitAnswer(question, selectedId, stage, answeredIds, run);
  }
}

/* ---------------------------------------------------------------- */
/* Feedback                                                          */
/* ---------------------------------------------------------------- */

function submitAnswer(question, selectedId, stage, answeredIds, run) {
  const isCorrect = selectedId === question.correctOptionId;
  const isFirstAttempt = store.recordAnswer(MODULE_ID, question.id, isCorrect);
  answeredIds.add(question.id);
  run.index += 1;

  // Run score counts every answer in this session run (retry included);
  // the STORE keeps only first attempts.
  run.answered += 1;
  if (isCorrect) run.correct += 1;

  stage.innerHTML = "";

  const position = run.index;
  const progressLine = document.createElement("p");
  progressLine.className = "page__intro";
  progressLine.style.fontWeight = "600";
  progressLine.textContent = `Question ${position} of ${QUIZ_QUESTIONS.length} — ${answeredIds.size} answered · ${question.category}`;
  stage.appendChild(progressLine);

  const feedback = document.createElement("div");
  feedback.className = "card feedback " + (isCorrect ? "feedback--correct" : "feedback--incorrect");
  feedback.setAttribute("role", "status");

  const fh = document.createElement("h2");
  fh.className = "feedback__header";
  fh.innerHTML = isCorrect
    ? '<span class="feedback__icon" aria-hidden="true">✓</span> Correct!'
    : '<span class="feedback__icon" aria-hidden="true">✗</span> Not this time.';
  feedback.appendChild(fh);

  const chosen = question.options.find((o) => o.id === selectedId);
  const chosenLine = document.createElement("p");
  chosenLine.innerHTML = `You chose: <strong>"${escapeHtml(chosen.text)}"</strong>`;
  feedback.appendChild(chosenLine);

  const correctOpt = question.options.find((o) => o.id === question.correctOptionId);
  const correctLine = document.createElement("p");
  correctLine.innerHTML = `Correct answer: <strong>"${escapeHtml(correctOpt.text)}"</strong>`;
  feedback.appendChild(correctLine);

  if (!isFirstAttempt) {
    const reNote = document.createElement("p");
    reNote.className = "feedback__note";
    reNote.textContent =
      "You had already answered this question, so this run does not change your recorded first-attempt results.";
    feedback.appendChild(reNote);
  }

  const why = document.createElement("div");
  why.className = "feedback__section";
  why.appendChild(el("h3", null, "Explanation:"));
  why.appendChild(el("p", null, question.explanation));
  feedback.appendChild(why);

  stage.appendChild(feedback);

  const remainingCount = QUIZ_QUESTIONS.length - run.answered;
  const actions = document.createElement("div");
  actions.className = "verdict-row";
  if (remainingCount > 0) {
    const nextIndex = run.index; // next sequential question in this run
    actions.appendChild(button("Next question →", {
      type: "primary",
      onClick: () => renderQuestion(stage, QUIZ_QUESTIONS[nextIndex], answeredIds, run),
    }));
  } else {
    // Quiz complete: record completion and this run's score.
    store.completeModule(MODULE_ID, QUIZ_QUESTIONS.length);
    store.recordQuizScore(runPercent(run));
    actions.appendChild(button("View your results →", {
      type: "primary",
      onClick: () => renderResults(stage, { freshRun: true, lastRun: { ...run } }),
    }));
  }
  actions.appendChild(button("Back to Home", { type: "secondary", href: "#/" }));
  stage.appendChild(actions);

  stage.scrollIntoView({ behavior: "smooth", block: "start" });
}

function runPercent(run) {
  return run.answered > 0 ? Math.round((run.correct / run.answered) * 100) : 0;
}

/* ---------------------------------------------------------------- */
/* Results screen                                                    */
/* ---------------------------------------------------------------- */

function renderResults(stage, { freshRun, lastRun } = {}) {
  stage.innerHTML = "";

  const mod = store.getProgress().modules[MODULE_ID];
  const total = QUIZ_QUESTIONS.length;

  // First-attempt statistics (never changed by retries)
  const firstCorrect = mod.correct;
  const firstAttempted = mod.attempted;
  const firstPct = pct(firstCorrect, firstAttempted);

  // Current run percentage: the fresh run if just completed, else best
  const runPct = freshRun && lastRun ? runPercent(lastRun) : mod.bestQuizScore;
  const bestScore = mod.bestQuizScore;

  const performance = performanceCategory(firstPct);

  const summary = document.createElement("div");
  summary.className = "card";
  summary.appendChild(el("h2", "page__section-title", "Quiz results"));

  const stats = document.createElement("div");
  stats.className = "stats-grid";
  stats.style.marginTop = "1rem";
  stats.appendChild(statCard("Total questions", `${total}`));
  stats.appendChild(statCard("Correct first attempts", `${firstCorrect}`));
  stats.appendChild(statCard("Incorrect first attempts", `${firstAttempted - firstCorrect}`));
  stats.appendChild(statCard("First-attempt score", `${firstPct}%`));
  stats.appendChild(statCard("Best quiz score", `${bestScore}%`));
  stats.appendChild(statCard("Performance category", performance.label));
  summary.appendChild(stats);

  if (freshRun && lastRun) {
    const runLine = document.createElement("p");
    runLine.style.marginTop = "1rem";
    runLine.innerHTML =
      `This run: <strong>${lastRun.correct} of ${lastRun.answered} (${runPercent(lastRun)}%)</strong>. ` +
      (runPercent(lastRun) >= bestScore
        ? "That matches or sets your best score."
        : `Your best score remains ${bestScore}%.`);
    summary.appendChild(runLine);
  }

  // Category breakdown (first answers)
  const catSection = document.createElement("div");
  catSection.className = "feedback__section";
  catSection.style.marginTop = "1.25rem";
  catSection.appendChild(el("h3", null, "Category breakdown (first attempts):"));
  const catGrid = document.createElement("div");
  catGrid.className = "stats-grid";
  const categories = [...new Set(QUIZ_QUESTIONS.map((q) => q.category))];
  categories.forEach((cat) => {
    const qs = QUIZ_QUESTIONS.filter((q) => q.category === cat);
    const answeredQs = qs.filter((q) => mod.firstAnswers[q.id] !== undefined);
    const correctQs = answeredQs.filter((q) => mod.firstAnswers[q.id] === true);
    catGrid.appendChild(statCard(
      cat,
      `${correctQs.length} of ${qs.length} correct`
    ));
  });
  catSection.appendChild(catGrid);
  summary.appendChild(catSection);

  // Feedback text
  const learn = document.createElement("div");
  learn.className = "feedback__section";
  learn.style.marginTop = "1.25rem";
  learn.appendChild(el("h3", null, "Feedback:"));
  learn.appendChild(el("p", null, feedbackText(firstPct)));
  summary.appendChild(learn);

  // Performance badge + disclaimer
  const badgeRow = document.createElement("p");
  badgeRow.style.marginTop = "1rem";
  badgeRow.appendChild(badge(`Performance: ${performance.label}`, performance.badgeVariant));
  summary.appendChild(badgeRow);

  const disclaimer = notice(
    "This quiz measures your understanding within this simulator. It is not a professional " +
    "cybersecurity certification.",
    { variant: "info", icon: "ⓘ" }
  );
  disclaimer.style.marginTop = "1rem";
  summary.appendChild(disclaimer);

  stage.appendChild(summary);

  const actions = document.createElement("div");
  actions.className = "verdict-row";
  actions.style.marginTop = "1rem";
  actions.appendChild(button("Retry quiz", {
    type: "secondary",
    onClick: () => renderQuestion(stage, QUIZ_QUESTIONS[0], new Set(mod.answeredIds), { correct: 0, answered: 0, index: 0 }),
  }));
  actions.appendChild(button("Back to Home", { type: "primary", href: "#/" }));
  actions.appendChild(button("Open Learning Dashboard", { type: "secondary", href: "#/dashboard" }));
  stage.appendChild(actions);
}

function performanceCategory(pctValue) {
  if (pctValue >= 80) return { label: "Proficient", badgeVariant: "success" };
  if (pctValue >= 50) return { label: "Developing", badgeVariant: "warning" };
  return { label: "Beginner", badgeVariant: "default" };
}

function feedbackText(pctValue) {
  if (pctValue >= 80) {
    return "Excellent. You consistently applied the core principles: verify through channels you obtain " +
      "independently, never share codes or credentials, read the registered domain, and disengage from " +
      "pressure. Revisit any category below where a question still caught you out.";
  }
  if (pctValue >= 50) {
    return "Good foundation. Review the categories below where answers slipped — the most common gaps " +
      "are URL anatomy (find the two labels before the first single slash) and the OTP rule (codes are " +
      "never shared with anyone). Then revisit the simulators for hands-on practice.";
  }
  return "This is a starting point. Work through the four simulators again, focusing on the key lessons: " +
    "verify requests through official channels you contact yourself, treat codes and credentials as " +
    "never-shareable, and read URLs right-to-left. Then retry the quiz — retries never lower your " +
    "recorded first-attempt score.";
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

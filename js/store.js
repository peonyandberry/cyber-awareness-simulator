/**
 * store.js — Central learning-progress state manager.
 *
 * The single source of truth for learning progress, persisted to
 * localStorage under a versioned key. All modules must read/write
 * progress ONLY through this store.
 *
 * Learning metric rules:
 * - Only the FIRST submitted answer per unique item counts toward stats.
 * - Re-viewing or re-answering a previously answered item never inflates
 *   the attempt/correct counts.
 * - A module is completed only when every item in it has been attempted.
 *
 * Learning level (Beginner/Developing/Proficient) is derived elsewhere
 * from raw counts; its approved criteria live in Phase 2 and are not
 * implemented here yet.
 */

const STORAGE_KEY = "cas-progress-v1";
const SCHEMA_VERSION = 1;

function defaultModuleProgress() {
  return { attempted: 0, correct: 0, completed: false, answeredIds: [], firstAnswers: {}, bestQuizScore: 0 };
}

function defaultProgress() {
  return {
    version: SCHEMA_VERSION,
    modules: {
      phishing: defaultModuleProgress(),
      sms: defaultModuleProgress(),
      links: defaultModuleProgress(),
      social: defaultModuleProgress(),
      quiz: { ...defaultModuleProgress(), bestScorePercent: 0 },
    },
    updatedAt: Date.now(),
  };
}

/** Validate a loaded object just enough to reject malformed data. */
function isValidProgress(data) {
  return (
    data &&
    typeof data === "object" &&
    data.version === SCHEMA_VERSION &&
    typeof data.modules === "object" &&
    Object.keys(defaultProgress().modules).every(
      (k) => data.modules[k] && typeof data.modules[k].attempted === "number"
    )
  );
}

/**
 * Backward-compatible migration: older stored progress (before
 * firstAnswers existed) keeps its counts and gains an empty
 * firstAnswers map — no existing phishing results change.
 */
function migrate(parsed) {
  const fresh = defaultProgress();
  for (const key of Object.keys(fresh.modules)) {
    if (parsed.modules[key]) {
      fresh.modules[key] = { ...fresh.modules[key], ...parsed.modules[key] };
      if (!fresh.modules[key].firstAnswers) fresh.modules[key].firstAnswers = {};
      if (!Array.isArray(fresh.modules[key].answeredIds)) fresh.modules[key].answeredIds = [];
    }
  }
  fresh.updatedAt = parsed.updatedAt || fresh.updatedAt;
  return fresh;
}

function loadFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    return isValidProgress(parsed) ? migrate(parsed) : defaultProgress();
  } catch {
    // Private browsing, quota or corrupt data: degrade to in-memory progress.
    return defaultProgress();
  }
}

function saveToStorage() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage unavailable: continue with session-only progress.
  }
}

let progress = loadFromStorage();
const listeners = new Set();

function notify() {
  for (const fn of listeners) fn(getProgress());
}

function persist() {
  progress.updatedAt = Date.now();
  saveToStorage();
  notify();
}

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Returns a deep copy so callers can't mutate internal state directly. */
function getProgress() {
  return JSON.parse(JSON.stringify(progress));
}

function recordAnswer(moduleId, itemId, correct) {
  const mod = progress.modules[moduleId];
  if (!mod) throw new Error(`Unknown module: ${moduleId}`);

  // First answer per unique item is the learning metric.
  if (mod.answeredIds.includes(itemId)) return false;
  mod.answeredIds.push(itemId);
  mod.attempted += 1;
  if (correct) mod.correct += 1;
  // Per-item first-answer detail enables category breakdowns in
  // module summaries without inflating any counts.
  mod.firstAnswers[itemId] = correct;

  // A module completes only when every item has been attempted.
  // The caller supplies the total via completeModule; attempted items
  // alone cannot complete a module with partial data.
  persist();
  return true;
}

/**
 * Mark a module complete. `totalItems` is the full size of the module's
 * content set; completion is only recorded when every item was attempted.
 * Returns true if completion was recorded.
 */
function completeModule(moduleId, totalItems) {
  const mod = progress.modules[moduleId];
  if (!mod) throw new Error(`Unknown module: ${moduleId}`);
  if (mod.answeredIds.length >= totalItems) {
    if (!mod.completed) {
      mod.completed = true;
      persist();
    }
    return true;
  }
  return false;
}

function reset() {
  progress = defaultProgress();
  persist();
}

/**
 * Record a completed quiz run's percentage. Only raises the best score:
 * a lower retry never overwrites a higher one. Does not touch
 * first-attempt accuracy, which is tracked separately via recordAnswer.
 * Returns the best score after the update.
 */
function recordQuizScore(percent) {
  const mod = progress.modules.quiz;
  if (typeof percent !== "number" || percent < 0 || percent > 100) return mod.bestQuizScore;
  if (percent > mod.bestQuizScore) {
    mod.bestQuizScore = Math.round(percent);
    persist();
  }
  return mod.bestQuizScore;
}

/**
 * Overall progress: share of modules that have been completed.
 * Derived, never stored — always consistent with module state.
 */
function overallPercent() {
  const mods = Object.values(progress.modules);
  const completed = mods.filter((m) => m.completed).length;
  return Math.round((completed / mods.length) * 100);
}

/**
 * Aggregated first-attempt statistics across all modules.
 * Derived on every call — never stored, so retries can never
 * contaminate it. Empty progress yields zeros (never NaN).
 */
function aggregateStats() {
  let attempted = 0;
  let correct = 0;
  let modulesTouched = 0;
  for (const mod of Object.values(progress.modules)) {
    attempted += mod.attempted;
    correct += mod.correct;
    if (mod.attempted > 0) modulesTouched += 1;
  }
  return {
    attempted,
    correct,
    incorrect: attempted - correct,
    accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
    modulesTouched,
    modulesTotal: Object.keys(progress.modules).length,
    modulesCompleted: Object.values(progress.modules).filter((m) => m.completed).length,
    bestQuizScore: progress.modules.quiz.bestQuizScore || 0,
  };
}

/**
 * Learning level, derived from raw first-attempt data only.
 * Criteria approved in Phase 2:
 * - Developing: >=15 attempts, >=3 modules touched, >=60% accuracy.
 * - Proficient: >=30 attempts, >=4 modules touched, >=80% accuracy,
 *   best quiz score >=70%, and EVERY module attempted at least once.
 * Beginner is the default. The label is never persisted.
 */
function learningLevel() {
  const s = aggregateStats();
  const meetsDeveloping = s.attempted >= 15 && s.modulesTouched >= 3 && s.accuracy >= 60;
  const meetsProficient =
    s.attempted >= 30 &&
    s.modulesTouched >= s.modulesTotal &&
    s.modulesTotal >= 4 &&
    s.accuracy >= 80 &&
    s.bestQuizScore >= 70;
  if (meetsProficient) return "Proficient";
  if (meetsDeveloping) return "Developing";
  return "Beginner";
}

export const store = {
  getProgress,
  recordAnswer,
  completeModule,
  recordQuizScore,
  reset,
  overallPercent,
  aggregateStats,
  learningLevel,
  subscribe,
};

export { defaultProgress, STORAGE_KEY };

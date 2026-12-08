/**
 * ui.js — Shared UI builders.
 *
 * Every module must build cards, badges, notices and page shells from
 * these helpers so styling and markup stay consistent across the app.
 */

function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== undefined) node.innerHTML = html;
  return node;
}

/** Standard page shell: eyebrow, title, intro paragraph. */
export function pageHeader({ eyebrow, title, intro }) {
  const header = el("header", "page__header");
  if (eyebrow) header.appendChild(el("p", "page__eyebrow", eyebrow));
  header.appendChild(el("h1", "page__title", title));
  if (intro) header.appendChild(el("p", "page__intro", intro));
  return header;
}

/** Generic card. Pass `content` as a DOM node or HTML string. */
export function card(content, { interactive = false } = {}) {
  const node = el("article", "card" + (interactive ? " card--interactive" : ""));
  if (typeof content === "string") node.innerHTML = content;
  else if (content) node.appendChild(content);
  return node;
}

/**
 * Safety notice. Variants: "safety" (accent border), "info" (default).
 * Always paired with an icon so the message does not rely on color alone.
 */
export function notice(message, { variant = "info", icon = "ⓘ" } = {}) {
  const cls = variant === "safety" ? "notice notice--safety" : "notice";
  const node = el("div", cls);
  node.appendChild(el("span", "notice__icon", icon));
  node.appendChild(el("p", null, message));
  node.setAttribute("role", "note");
  return node;
}

/** Status badge. Variants: default, accent, success, warning. */
export function badge(text, variant = "default") {
  const cls = variant === "default" ? "badge" : `badge badge--${variant}`;
  return el("span", cls, text);
}

/** Labeled progress bar. Value is 0–100. */
export function progressBar(label, percent, valueText) {
  const pct = Math.max(0, Math.min(100, percent));
  const row = el("div", "progress-row");
  const labelEl = el("span", "progress-row__label", label);
  const valueEl = el("span", "progress-row__value", valueText ?? `${pct}%`);
  const track = el("div", "progress-row__track");
  const fill = el("div", "progress-row__fill");
  fill.style.width = `${pct}%`;
  track.setAttribute("role", "progressbar");
  track.setAttribute("aria-valuemin", "0");
  track.setAttribute("aria-valuemax", "100");
  track.setAttribute("aria-valuenow", String(pct));
  track.setAttribute("aria-label", `${label}: ${valueText ?? pct + "%"}`);
  track.appendChild(fill);
  row.append(labelEl, valueEl, track);
  return row;
}

/** Button. type: "primary" | "secondary" | "danger"; size: "md" | "sm". */
export function button(text, { type = "primary", size = "md", onClick, href } = {}) {
  let node;
  if (href) {
    node = el("a", "btn", text);
    node.href = href;
  } else {
    node = el("button", "btn", text);
    node.type = "button";
    if (onClick) node.addEventListener("click", onClick);
  }
  node.classList.add(`btn--${type}`);
  if (size === "sm") node.classList.add("btn--sm");
  return node;
}

/** Module card used on the home page. */
export function moduleCard({ title, description, icon, href, meta }) {
  const node = el("article", "card card--interactive module-card");

  const iconWrap = el("div", "module-card__icon");
  iconWrap.innerHTML = icon;
  node.appendChild(iconWrap);

  node.appendChild(el("h2", "module-card__title", title));
  node.appendChild(el("p", "module-card__desc", description));

  const metaRow = el("div", "module-card__meta");
  if (meta) metaRow.appendChild(meta);
  const link = el("a", null, `Open <span aria-hidden="true">→</span>`);
  link.href = href;
  link.setAttribute("aria-label", `Open ${title}`);
  metaRow.appendChild(link);
  node.appendChild(metaRow);

  return node;
}

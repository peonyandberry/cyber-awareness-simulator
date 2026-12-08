/**
 * router.js — Hash-based router.
 *
 * Routes are registered as { path, render(container) }. The router
 * renders the matching view into #view, updates the active nav link,
 * and falls back to a friendly 404 for unknown routes.
 */

const routes = new Map();
const NOT_FOUND = Symbol("not-found");

export function registerRoute(path, render) {
  routes.set(path, render);
}

export function setNotFound(render) {
  routes.set(NOT_FOUND, render);
}

function currentPath() {
  const raw = window.location.hash.replace(/^#/, "");
  // Normalize: "#/" -> "/", "" -> "/", trailing slash trimmed.
  if (!raw || raw === "/") return "/";
  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}

function renderNotFound(container) {
  const fn = routes.get(NOT_FOUND);
  if (fn) fn(container, currentPath());
}

function updateActiveNav(path) {
  document.querySelectorAll("[data-route]").forEach((link) => {
    const isActive = link.dataset.route === path;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

export function handleRoute() {
  const container = document.getElementById("view");
  const path = currentPath();
  const render = routes.get(path);

  container.innerHTML = "";

  if (render) {
    render(container);
  } else {
    renderNotFound(container);
  }

  updateActiveNav(render ? path : "");
  window.scrollTo(0, 0);
}

export function startRouter() {
  window.addEventListener("hashchange", handleRoute);
  handleRoute();
}

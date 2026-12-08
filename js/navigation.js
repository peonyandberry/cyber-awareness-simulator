/**
 * navigation.js — Sidebar and mobile drawer behaviour.
 *
 * Desktop: static sidebar. Mobile (<=1023px): the sidebar becomes an
 * off-canvas drawer opened by the header toggle, closed by the Escape
 * key, the backdrop, or a nav selection. Focus moves into the drawer
 * on open and returns to the toggle on close.
 */

let lastFocusedElement = null;

function isMobileLayout() {
  return window.matchMedia("(max-width: 1023px)").matches;
}

function elements() {
  return {
    sidebar: document.getElementById("sidebar"),
    toggle: document.getElementById("nav-toggle"),
    backdrop: document.getElementById("sidebar-backdrop"),
  };
}

function openDrawer() {
  const { sidebar, toggle, backdrop } = elements();
  lastFocusedElement = document.activeElement;

  sidebar.classList.add("is-open");
  backdrop.hidden = false;
  backdrop.classList.add("is-visible");
  toggle.setAttribute("aria-expanded", "true");
  toggle.setAttribute("aria-label", "Close navigation menu");

  // Move focus into the drawer for keyboard users.
  const firstLink = sidebar.querySelector(".sidebar__link");
  if (firstLink) firstLink.focus();
}

function closeDrawer({ restoreFocus = true } = {}) {
  const { sidebar, toggle, backdrop } = elements();
  if (!sidebar.classList.contains("is-open")) return;

  sidebar.classList.remove("is-open");
  backdrop.classList.remove("is-visible");
  backdrop.hidden = true;
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open navigation menu");

  if (restoreFocus && lastFocusedElement) {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

export function initNavigation() {
  const { sidebar, toggle, backdrop } = elements();

  toggle.addEventListener("click", () => {
    if (sidebar.classList.contains("is-open")) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  backdrop.addEventListener("click", () => closeDrawer());

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  // Close the drawer after choosing a destination on mobile.
  sidebar.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#/']");
    if (link && isMobileLayout()) closeDrawer({ restoreFocus: false });
  });

  // Reset drawer state when resizing back to desktop.
  window.matchMedia("(max-width: 1023px)").addEventListener("change", (mq) => {
    if (!mq.matches) closeDrawer({ restoreFocus: false });
  });
}

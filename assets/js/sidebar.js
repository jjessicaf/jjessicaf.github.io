const desktopQuery = window.matchMedia("(min-width: 761px)");
const toggle = document.querySelector(".sidebar-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const backdrop = document.querySelector(".menu-backdrop");

function setCollapsed(collapsed) {
  document.body.classList.toggle("nav-collapsed", collapsed);
  if (toggle) {
    toggle.setAttribute("aria-expanded", String(!collapsed));
    toggle.setAttribute("aria-label", collapsed ? "Expand navigation" : "Collapse navigation");
    const text = toggle.querySelector(".toggle-text");
    const glyph = toggle.querySelector(".toggle-glyph");
    if (text) text.textContent = collapsed ? "Expand navigation" : "Collapse navigation";
    if (glyph) glyph.textContent = collapsed ? "→" : "←";
  }
}

function setMobileMenu(open) {
  document.body.classList.toggle("nav-open", open);
  if (mobileMenu) {
    mobileMenu.setAttribute("aria-expanded", String(open));
    mobileMenu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }
}

if (toggle) toggle.addEventListener("click", () => setCollapsed(!document.body.classList.contains("nav-collapsed")));
if (mobileMenu) mobileMenu.addEventListener("click", () => setMobileMenu(!document.body.classList.contains("nav-open")));
if (backdrop) backdrop.addEventListener("click", () => setMobileMenu(false));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMobileMenu(false);
});

document.querySelectorAll(".side-nav a").forEach((link) => {
  link.addEventListener("click", () => setMobileMenu(false));
});

const handleDesktopChange = (event) => {
  setMobileMenu(false);
  if (event.matches) setCollapsed(false);
};
if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", handleDesktopChange);
else desktopQuery.addListener(handleDesktopChange);

setCollapsed(false);

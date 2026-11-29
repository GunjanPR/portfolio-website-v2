const root = document.documentElement;
const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const copyButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector("[data-copy-status]");
const email = "gunjanrajgureinusa@gmail.com";
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

/* Theme: follows the system until the visitor picks one. */
function currentTheme() {
  return root.dataset.theme || (darkQuery.matches ? "dark" : "light");
}

function syncThemeLabel() {
  const theme = currentTheme();
  const next = theme === "dark" ? "light" : "dark";
  themeToggle?.setAttribute("aria-label", `Switch to ${next} theme`);
  // Keep the browser chrome in step with a manually chosen theme.
  if (root.dataset.theme) {
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute("content", theme === "dark" ? "#0d1524" : "#f2f4f7");
    });
  }
}

themeToggle?.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("portfolio-v2-theme", next);
  } catch {
    /* Storage can be blocked; the theme still applies for this visit. */
  }
  syncThemeLabel();
});

darkQuery.addEventListener?.("change", syncThemeLabel);
syncThemeLabel();

/* Mobile menu */
function setMenu(open) {
  header?.classList.toggle("menu-open", open);
  menuToggle?.setAttribute("aria-expanded", String(open));
  if (menuToggle) menuToggle.textContent = open ? "Close" : "Menu";
}

menuToggle?.addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header?.classList.contains("menu-open")) {
    setMenu(false);
    menuToggle?.focus();
  }
});

/* Header rule appears once the page scrolls. */
window.addEventListener("scroll", () => header?.classList.toggle("is-scrolled", window.scrollY > 8), { passive: true });

/* Figure 1: results travel from their baselines once the figure is on screen. */
const figure = document.querySelector(".fig-one");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (figure && !reduceMotion && "IntersectionObserver" in window) {
  const figObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        requestAnimationFrame(() => figure.classList.add("is-in"));
        figObserver.disconnect();
      }
    },
    { threshold: 0.35 },
  );
  figObserver.observe(figure);
} else {
  figure?.classList.add("is-in");
}

/* Active section in the nav */
const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-35% 0px -55%" },
  );
  sections.forEach((section) => navObserver.observe(section));
}

/* Copy email */
copyButton?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email);
    copyButton.textContent = "Email copied";
    if (copyStatus) copyStatus.textContent = "Email address copied to clipboard";
    window.setTimeout(() => {
      copyButton.textContent = "Copy email";
      if (copyStatus) copyStatus.textContent = "";
    }, 2200);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

/* Build details start open on wide screens and collapsed on phones. */
if (window.matchMedia("(min-width: 861px)").matches) {
  document.querySelectorAll("[data-case-details]").forEach((details) => {
    details.open = true;
  });
}

const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

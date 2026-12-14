import { initContactForm } from "./js/contact.js";
import { initPreferences } from "./js/preferences.js";
import { initGallery } from "./js/gallery.js";

function initNavigation() {
  const toggle = document.querySelector(".toggle-menu");
  const menu = document.querySelector(".links");
  const nav = document.querySelector(".nav-bullets");
  const desktop = matchMedia("(min-width: 992px)");
  const links = Array.from(menu.querySelectorAll("a"));
  const sections = new Map();

  function setMenuOpen(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  for (const link of links) {
    const section = document.getElementById(link.hash.slice(1));
    const bullet = document.createElement("a");
    bullet.href = link.hash;
    bullet.setAttribute("aria-label", link.textContent);
    bullet.title = link.textContent;
    nav.append(bullet);
    sections.set(section, [link, bullet]);
  }

  toggle.addEventListener("click", () => setMenuOpen(!menu.classList.contains("open")));
  document.addEventListener("click", event => {
    if (!toggle.contains(event.target)) setMenuOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setMenuOpen(false);
      toggle.focus();
    }
  });
  desktop.addEventListener("change", () => setMenuOpen(false));

  // Observe a narrow band in the viewport so tall and short sections both qualify.
  let observer;
  function trackSections() {
    observer?.disconnect();
    const marker = Math.floor(window.innerHeight * 0.35);
    const below = window.innerHeight - marker - 1;
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        for (const link of sections.get(entry.target)) {
          if (entry.isIntersecting) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        }
      }
    }, { rootMargin: `-${marker}px 0px -${below}px 0px` });
    for (const section of sections.keys()) observer.observe(section);
  }
  trackSections();
  window.addEventListener("resize", trackSections);
}

function initSkills() {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const progress = entry.target;
      progress.style.width = progress.dataset.progress;
      observer.unobserve(progress);
    }
  });
  document.querySelectorAll("[data-progress]").forEach(bar => observer.observe(bar));
}

initNavigation();
initPreferences();
initGallery();
initSkills();
initContactForm();

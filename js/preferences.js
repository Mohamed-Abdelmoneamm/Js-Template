const storageKeys = {
  color: "l-storage_color",
  backgrounds: "l-s-background",
  bullets: "bullets_option",
};

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writePreference(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Settings still apply to the open page when browser storage is blocked.
  }
}

function createSlideshow(hero) {
  const photos = ["01.jpg", "02.jpg", "011.jpg", "04.jpg", "05.jpg"];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let enabled = false;
  let timer;
  let index = 0;

  function nextPhoto() {
    // Choose any image except the one currently on screen.
    const step = 1 + Math.floor(Math.random() * (photos.length - 1));
    index = (index + step) % photos.length;
    hero.style.backgroundImage = `url("imgs/${photos[index]}")`;
  }

  function schedule() {
    clearInterval(timer);
    if (enabled && !document.hidden && !reducedMotion.matches) {
      timer = setInterval(nextPhoto, 6000);
    }
  }

  document.addEventListener("visibilitychange", schedule);
  reducedMotion.addEventListener("change", schedule);
  return {
    setEnabled(value) {
      enabled = value;
      schedule();
    },
    reset() {
      index = 0;
      hero.style.removeProperty("background-image");
    },
  };
}

export function initPreferences() {
  const panel = document.querySelector(".settings-box");
  const toggle = panel.querySelector(".toggle-settings");
  const options = panel.querySelector(".settings-container");
  const bullets = document.querySelector(".nav-bullets");
  const slideshow = createSlideshow(document.querySelector(".landing-page"));
  const groups = Array.from(options.querySelectorAll("[data-preference]"));

  function setOpen(open) {
    panel.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    options.inert = !open;
  }

  function apply(group, value) {
    const buttons = Array.from(group.querySelectorAll("button"));
    const selected = buttons.find(button => button.value === value) ?? buttons[0];
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button === selected));
    }
    switch (group.dataset.preference) {
      case "color":
        document.documentElement.style.setProperty("--main-color", selected.value);
        break;
      case "backgrounds":
        slideshow.setEnabled(selected.value === "true");
        break;
      case "bullets":
        bullets.hidden = selected.value === "none";
        break;
    }
  }

  function restore() {
    for (const group of groups) {
      apply(group, readPreference(storageKeys[group.dataset.preference]));
    }
  }

  toggle.addEventListener("click", () => setOpen(options.inert));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !options.inert) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!panel.contains(event.target)) setOpen(false);
  });

  options.addEventListener("click", event => {
    const button = event.target.closest("button");
    const group = button?.closest("[data-preference]");
    if (!group) return;
    apply(group, button.value);
    writePreference(storageKeys[group.dataset.preference], button.value);
  });

  options.querySelector(".reset-options").addEventListener("click", () => {
    slideshow.reset();
    for (const group of groups) {
      writePreference(storageKeys[group.dataset.preference], null);
      apply(group, null);
    }
  });

  window.addEventListener("storage", event => {
    if (event.key === null || Object.values(storageKeys).includes(event.key)) restore();
  });
  setOpen(false);
  restore();
}

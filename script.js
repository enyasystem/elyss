const body = document.body;
const overlay = document.querySelector(".mobile-overlay");
const menuToggle = document.querySelector(".menu-toggle");
const closeToggle = document.querySelector(".close-toggle");
const accordionGroups = document.querySelectorAll(".accordion-group");
const footerColumns = document.querySelectorAll(".footer-column");
const scrollProgressBar = document.querySelector(".scroll-progress-bar");
const scrollTopButton = document.querySelector(".scroll-top");
const siteHeader = document.querySelector(".site-header");
const divisionsTrigger = document.querySelector(".nav-trigger");
const megaDropdown = document.querySelector(".mega-dropdown");
const themeToggles = document.querySelectorAll("[data-theme-toggle]");
const themeStorageKey = "elyss-theme";
let megaCloseTimeout;

const setMenuState = (isOpen) => {
  overlay.classList.toggle("is-open", isOpen);
  overlay.setAttribute("aria-hidden", String(!isOpen));
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  body.classList.toggle("is-locked", isOpen);
};

const setMegaState = (isOpen) => {
  if (!megaDropdown || !divisionsTrigger) {
    return;
  }

  if (window.innerWidth < 768 && isOpen) {
    return;
  }

  megaDropdown.classList.toggle("is-open", isOpen);
  megaDropdown.setAttribute("aria-hidden", String(!isOpen));
  divisionsTrigger.setAttribute("aria-expanded", String(isOpen));
};

const clearMegaCloseTimeout = () => {
  if (megaCloseTimeout) {
    window.clearTimeout(megaCloseTimeout);
    megaCloseTimeout = undefined;
  }
};

const scheduleMegaClose = () => {
  clearMegaCloseTimeout();
  megaCloseTimeout = window.setTimeout(() => {
    setMegaState(false);
  }, 150);
};

const updateScrollProgress = () => {
  if (!scrollProgressBar) {
    return 0;
  }

  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight <= 0 ? 0 : window.scrollY / scrollableHeight;
  scrollProgressBar.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
  return progress;
};

const updateScrollTopButton = () => {
  if (!scrollTopButton) {
    return;
  }

  const shouldShow = window.scrollY > window.innerHeight * 0.35;
  scrollTopButton.classList.toggle("is-visible", shouldShow);
};

const setTheme = (theme) => {
  const nextTheme = theme === "light" ? "light" : "dark";
  const isDark = nextTheme === "dark";
  const nextLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  body.dataset.theme = nextTheme;

  themeToggles.forEach((toggle) => {
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", nextLabel);
    const label = toggle.querySelector(".theme-toggle-label");
    if (label) {
      label.textContent = nextLabel;
    }
  });

  window.localStorage.setItem(themeStorageKey, nextTheme);
};

const initializeTheme = () => {
  const savedTheme = window.localStorage.getItem(themeStorageKey);
  setTheme(savedTheme || body.dataset.theme || "dark");
};

menuToggle?.addEventListener("click", () => {
  setMenuState(true);
});

closeToggle?.addEventListener("click", () => {
  setMenuState(false);
});

overlay?.addEventListener("click", (event) => {
  if (event.target === overlay) {
    setMenuState(false);
  }
});

themeToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    setTheme(body.dataset.theme === "dark" ? "light" : "dark");
  });
});

scrollTopButton?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && overlay?.classList.contains("is-open")) {
    setMenuState(false);
  }

  if (event.key === "Escape" && megaDropdown?.classList.contains("is-open")) {
    clearMegaCloseTimeout();
    setMegaState(false);
  }
});

accordionGroups.forEach((group) => {
  const trigger = group.querySelector(".accordion-trigger");

  trigger?.addEventListener("click", () => {
    const isOpen = group.classList.contains("is-open");
    group.classList.toggle("is-open", !isOpen);
    trigger.setAttribute("aria-expanded", String(!isOpen));
  });
});

footerColumns.forEach((column) => {
  const trigger = column.querySelector(".footer-trigger");

  trigger?.addEventListener("click", () => {
    if (window.innerWidth >= 768) {
      return;
    }

    const isOpen = column.classList.contains("is-open");
    column.classList.toggle("is-open", !isOpen);
    trigger.setAttribute("aria-expanded", String(!isOpen));
  });
});

divisionsTrigger?.addEventListener("mouseenter", () => {
  clearMegaCloseTimeout();
  setMegaState(true);
});

divisionsTrigger?.addEventListener("focus", () => {
  clearMegaCloseTimeout();
  setMegaState(true);
});

siteHeader?.addEventListener("mouseleave", () => {
  scheduleMegaClose();
});

siteHeader?.addEventListener("focusout", (event) => {
  if (!siteHeader.contains(event.relatedTarget)) {
    scheduleMegaClose();
  }
});

megaDropdown?.addEventListener("mouseenter", () => {
  clearMegaCloseTimeout();
  setMegaState(true);
});

megaDropdown?.addEventListener("focusin", () => {
  clearMegaCloseTimeout();
  setMegaState(true);
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768 && overlay?.classList.contains("is-open")) {
    setMenuState(false);
  }

  if (window.innerWidth < 768) {
    clearMegaCloseTimeout();
    setMegaState(false);
  }

  if (window.innerWidth >= 768) {
    footerColumns.forEach((column) => {
      const trigger = column.querySelector(".footer-trigger");
      column.classList.remove("is-open");
      trigger?.setAttribute("aria-expanded", "false");
    });
  }

  updateScrollProgress();
  updateScrollTopButton();
});

window.addEventListener(
  "scroll",
  () => {
    updateScrollProgress();
    updateScrollTopButton();
  },
  { passive: true }
);
initializeTheme();
updateScrollProgress();
updateScrollTopButton();

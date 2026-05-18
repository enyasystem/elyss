const body = document.body;
const overlay = document.querySelector(".mobile-overlay");
const menuToggle = document.querySelector(".menu-toggle");
const closeToggle = document.querySelector(".close-toggle");
const accordionGroups = document.querySelectorAll(".accordion-group");
const scrollProgressBar = document.querySelector(".scroll-progress-bar");
const siteHeader = document.querySelector(".site-header");
const divisionsTrigger = document.querySelector(".nav-trigger");
const megaDropdown = document.querySelector(".mega-dropdown");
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
    return;
  }

  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight <= 0 ? 0 : window.scrollY / scrollableHeight;
  scrollProgressBar.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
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

  updateScrollProgress();
});

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

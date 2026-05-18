const body = document.body;
const overlay = document.querySelector(".mobile-overlay");
const menuToggle = document.querySelector(".menu-toggle");
const closeToggle = document.querySelector(".close-toggle");
const accordionGroups = document.querySelectorAll(".accordion-group");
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

siteHeader?.addEventListener("mouseleave", () => {
  scheduleMegaClose();
});

megaDropdown?.addEventListener("mouseenter", () => {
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
});

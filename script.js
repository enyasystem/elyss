const body = document.body;
const overlay = document.querySelector(".mobile-overlay");
const menuToggle = document.querySelector(".menu-toggle");
const closeToggle = document.querySelector(".close-toggle");
const accordionGroups = document.querySelectorAll(".accordion-group");

const setMenuState = (isOpen) => {
  overlay.classList.toggle("is-open", isOpen);
  overlay.setAttribute("aria-hidden", String(!isOpen));
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  body.classList.toggle("is-locked", isOpen);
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

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768 && overlay?.classList.contains("is-open")) {
    setMenuState(false);
  }
});

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (!(hamburger instanceof HTMLButtonElement)) {
  throw new Error('The navigation menu is missing the "#hamburger" element.');
}

if (!(navLinks instanceof HTMLElement)) {
  throw new Error('The navigation menu is missing the "#navLinks" element.');
}

const hamburgerButton: HTMLButtonElement = hamburger;
const navigationLinks: HTMLElement = navLinks;

function setNavigationOpen(isOpen: boolean): void {
  hamburgerButton.classList.toggle("active", isOpen);
  navigationLinks.classList.toggle("active", isOpen);
  hamburgerButton.setAttribute("aria-expanded", String(isOpen));
  hamburgerButton.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu",
  );
  if (isOpen) {
    navigationLinks.querySelector<HTMLAnchorElement>("a")?.focus();
  }
}

hamburgerButton.addEventListener("click", () => {
  setNavigationOpen(!hamburgerButton.classList.contains("active"));
});

navigationLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    setNavigationOpen(false);
  });
});

document.addEventListener("click", (event: MouseEvent) => {
  if (
    hamburgerButton.classList.contains("active") &&
    event.target instanceof Node &&
    !navigationLinks.contains(event.target) &&
    !hamburgerButton.contains(event.target)
  ) {
    setNavigationOpen(false);
  }
});

document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Escape" && hamburgerButton.classList.contains("active")) {
    setNavigationOpen(false);
    hamburgerButton.focus();
  }
});

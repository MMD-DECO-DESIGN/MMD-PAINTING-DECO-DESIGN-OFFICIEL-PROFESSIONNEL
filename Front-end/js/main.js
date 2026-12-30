"use strict";
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
if (!(hamburger instanceof HTMLButtonElement)) {
    throw new Error('The navigation menu is missing the "#hamburger" element.');
}
if (!(navLinks instanceof HTMLElement)) {
    throw new Error('The navigation menu is missing the "#navLinks" element.');
}
const hamburgerButton = hamburger;
const navigationLinks = navLinks;
function setNavigationOpen(isOpen) {
    hamburgerButton.classList.toggle("active", isOpen);
    navigationLinks.classList.toggle("active", isOpen);
    hamburgerButton.setAttribute("aria-expanded", String(isOpen));
    hamburgerButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    if (isOpen) {
        navigationLinks.querySelector("a")?.focus();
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
document.addEventListener("click", (event) => {
    if (hamburgerButton.classList.contains("active") &&
        event.target instanceof Node &&
        !navigationLinks.contains(event.target) &&
        !hamburgerButton.contains(event.target)) {
        setNavigationOpen(false);
    }
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && hamburgerButton.classList.contains("active")) {
        setNavigationOpen(false);
        hamburgerButton.focus();
    }
});

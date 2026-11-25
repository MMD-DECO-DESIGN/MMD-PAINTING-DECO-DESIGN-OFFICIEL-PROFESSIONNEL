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
}
hamburgerButton.addEventListener("click", () => {
    setNavigationOpen(!hamburgerButton.classList.contains("active"));
});
navigationLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        setNavigationOpen(false);
    });
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && hamburgerButton.classList.contains("active")) {
        setNavigationOpen(false);
        hamburgerButton.focus();
    }
});

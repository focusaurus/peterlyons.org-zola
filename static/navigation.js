/* global document */
const nav = document.querySelector("nav.menu");
const openButton = document.querySelector("button.open-nav");

function openNav() {
  nav.classList.add("open");
  openButton.classList.add("open");
}

function closeNav() {
  nav.classList.remove("open");
  openButton.classList.remove("open");
}

openButton.addEventListener("click", openNav);
// The overlay is full-screen, so any click in it (a link, the close button,
// or empty space) closes it.
nav.addEventListener("click", closeNav);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNav();
  }
});

// Highlight the nav link for the current page.
// Individual blog posts highlight the blog index link.
let path = document.location.pathname;
if (path.startsWith("/persblog/")) {
  path = "/persblog/";
}
document.querySelectorAll(`nav a[href='${path}']`).forEach((el) => {
  el.classList.add("current");
});

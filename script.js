const menuEl = document.querySelector(".menu-icon");
const asideEl = document.querySelector("aside");
const navLinkEl = document.querySelectorAll("aside a");
menuEl.addEventListener("click", () => {
  asideEl.classList.toggle("top");
});

navLinkEl.forEach((link) => {
  link.addEventListener("click", () => {
    asideEl.classList.remove("top");
  });
});

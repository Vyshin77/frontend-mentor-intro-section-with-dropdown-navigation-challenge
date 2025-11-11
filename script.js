const dropdownToggles = document.querySelectorAll(".dropdown-toggle");
const menuIcon = document.querySelector(".menu");
const closeIcon = document.querySelector(".close");
const navBar = document.querySelector(".navbar");
const overlay = document.querySelector(".overlay");

dropdownToggles.forEach((toggle) => {
  toggle.addEventListener("click", (e) => {
    e.preventDefault();

    const menu = toggle.nextElementSibling;
    const arrow = toggle.querySelector(".arrow");

    const isOpen = menu.classList.toggle("show");

    if (isOpen) {
      arrow.src = "images/icon-arrow-up.svg";
    } else {
      arrow.src = "images/icon-arrow-down.svg";
    }
  });
});

menuIcon.addEventListener("click", () => {
  menuIcon.style.display = "none";
  closeIcon.style.display = "block";
  navBar.style.display = "block";
  overlay.style.display = "block";
});

closeIcon.addEventListener("click", () => {
  menuIcon.style.display = "block";
  closeIcon.style.display = "none";
  navBar.style.display = "none";
  overlay.style.display = "none";
});

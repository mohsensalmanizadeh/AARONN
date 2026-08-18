const menuBtn = document.querySelector("#menu-btn");
const menu = document.querySelector("#mobile-menu");
const menuIcon = document.querySelector("#menu-icon");
const header = document.querySelector("#header");

let isOpen = false;

menuBtn.addEventListener("click", () => {
  isOpen = !isOpen;

  if (isOpen) {
    // باز شدن منو
    menu.classList.remove(
      "max-h-0",
      "opacity-0",
      "pointer-events-none"
    );

    menu.classList.add(
      "max-h-[500px]",
      "opacity-100",
      "pointer-events-auto"
    );

    // هدر هم‌رنگ منو
    header.style.backgroundColor = "#1a1a1a";

    // آیکون X
    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-xmark");
  } else {
    // بسته شدن منو
    menu.classList.remove(
      "max-h-[500px]",
      "opacity-100",
      "pointer-events-auto"
    );

    menu.classList.add(
      "max-h-0",
      "opacity-0",
      "pointer-events-none"
    );

    // برگرداندن رنگ هدر
    header.style.backgroundColor = "#1A1A1A";

    // آیکون همبرگر
    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");
  }
});
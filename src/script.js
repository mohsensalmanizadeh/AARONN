// Menu
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("mobile-menu");
const menuIcon = document.getElementById("menu-icon");
const header = document.getElementById("header");

if (menuBtn) {
  menuBtn.addEventListener("click", toggleMenu);
}

function toggleMenu() {
  if (!menu || !menuIcon) return; 

  menu.classList.toggle("max-h-0");
  menu.classList.toggle("opacity-0");
  menu.classList.toggle("pointer-events-none");

  menu.classList.toggle("max-h-[500px]");
  menu.classList.toggle("opacity-100");
  menu.classList.toggle("pointer-events-auto");

  menuIcon.classList.toggle("fa-bars");
  menuIcon.classList.toggle("fa-xmark");
}

// api
async function loadProfile() {
  try {
    const res = await fetch("http://localhost:8000/accouonts/api/v1/profile/");

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    const result = await res.json();
    console.log(result);

    const logo = document.getElementById("logo");
    logo.textContent = `${result.first_name}${result.last_name}`;

    const heroTitle = document.getElementById("hero-title");
    heroTitle.textContent = result.description;
  } catch (err) {
    console.log(err);
  }
}
loadProfile();

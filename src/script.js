// Menu
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("mobile-menu");
const menuIcon = document.getElementById("menu-icon");
const header = document.getElementById("header");

if (menuBtn) {
  menuBtn.addEventListener("click", toggleMenu);
}

function toggleMenu() {
<<<<<<< HEAD
  if (!menu || !menuIcon) return;
=======
  if (!menu || !menuIcon) return; 
>>>>>>> origin/main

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
<<<<<<< HEAD
      errorMessage.textContent = Error;
=======
      throw new Error(`Request failed with status ${res.status}`);
>>>>>>> origin/main
    }

    const result = await res.json();
    console.log(result);

<<<<<<< HEAD
    const logoImage = document.getElementById("logo-img");
    logoImage.src = result.logo;

    const heroTitle = document.getElementById("hero-title");
    heroTitle.textContent = result.description;

    const image = document.getElementById("image");
    image.src = result.image;

    const about = document.getElementById("about");
    about.textContent = `${result.first_name}${result.last_name}`;

    const desc = document.getElementById("description");
    desc.textContent = result.description;

    const card = document.querySelector(".card");
    for (let i = 0; i < result.lenght; i++) {
      card.src = `${result[i].image}`;

      const title = document.querySelector(".title");
      title.textContent = `${result[i].first_name}${result[i].last_name}`;
    }
=======
    const logo = document.getElementById("logo");
    logo.textContent = `${result.first_name}${result.last_name}`;

    const heroTitle = document.getElementById("hero-title");
    heroTitle.textContent = result.description;
>>>>>>> origin/main
  } catch (err) {
    console.log(err);
  }
}
loadProfile();

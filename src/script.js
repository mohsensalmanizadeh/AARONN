// mobileMenu and Header

console.log("SCRIPT WORKING");
import {
  createHeader,
  initHeaderMenu
} from "./header.js";

document.addEventListener("DOMContentLoaded", () => {
  const header = createHeader();

  document.body.prepend(header);

  initHeaderMenu();
});

// api
async function loadProfile() {
  try {
    const res = await fetch(
      "http://localhost:8000/accouonts/api/v1/portfolio-settings/",
    );

    if (!res.ok) {
      console.error(Error);
    }

    const result = await res.json();
    console.log(result);

    const portfolio = result;
    const logo = document.getElementById("logo");
    logo.textContent = portfolio.site_title;

    const owenerName = document.getElementById("owener-name");
    name.textContent = portfolio.owner_name;

    const profession = document.getElementById("profession");
    profession.textContent = portfolio.profession;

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

    const name = document.getElementById("name");
    name.textContent = `${result.first_name}${result.last_name}`;

    const text = document.getElementById("text");
    text.textContent = `${result.description}`;
  } catch (err) {
    console.log(err);
  }
}
loadProfile();



// render footer
import { renderFooter } from "./footer.js";
const footer=document.querySelector("#footer");
footer.innerHTML= renderFooter();

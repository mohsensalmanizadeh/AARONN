

// mobileMenu and Header
import { createHeader, initHeaderMenu } from "./header.js";
document.addEventListener("DOMContentLoaded", async () => {
  const header = createHeader();
  document.body.prepend(header);
  initHeaderMenu();
  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/site-data/site-settings/",
    );

    if (!response.ok) {
      throw new Error("Error in API");
    }

    const data = await response.json();
    

    if (data.logo) {
      const logo = document.querySelector("#logo img");
      logo.src = data.logo;
    }
  } catch (error) {
    console.error("API Error:", error);
  }
});



// styles of active links of every pages

document.addEventListener("DOMContentLoaded" , () =>{
  const everyPages = 
  window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("ul li a").forEach((link) => {

  const href = link.getAttribute("href");

  if (!href || href === "#") return;

  const linkPages = href.split("/").pop();
  const li = link.parentElement;

  if (linkPages === everyPages){
    li.className= "";
    li.classList.add(

      "border-b",
        "border-white/5",
        "pb-5",
        "text-[#8D8D8D]",
        "font-bold",
        "md:border",
        "md:border-Greyscale-400",
        "md:bg-[#030304]",
        "md:p-0",
        "md:py-2",
        "md:px-5",
        "md:rounded-full",
        "md:text-white",
        "lg:px-8.75",
        "lg:py-3.75"
    );
  }

  

 
});

});

// get cards with api
const container = document.querySelector(".cards-container");
async function getCards() {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/projects/");

    if (!res.ok) {
      throw new Error("API error");
    }

    const data = await res.json();


    const projects = [...data.results].sort((a, b) => {
      const order = [1, 2, 3, 4];

      return order.indexOf(a.id) - order.indexOf(b.id);
    });

    container.innerHTML = projects
      .map(
        (project) =>
          `<div class="group w-full min-w-0">
           <div class="overflow-hidden rounded-[20px] aspect-square">
            <img
              src="${project.image}"
              alt="${project.title}"
              class="w-full h-full object-cover transition duration-500 group-hover:scale-105">
          </div>

          <div class="flex items-center justify-between mt-5">
            <h3 class="text-xl md:text-2xl font-semibold text-white">
              ${project.title}
            </h3>

            <div class="mt-3 w-full h-[2px] bg-orange-500"></div>
          </div>

          <div class="mt-4 space-y-2 text-gray-400 text-sm">
            <p>
              <span class="text-white font-medium">Client:</span>
              ${project.client}
            </p>

            <p>
              <span class="text-white font-medium">Work:</span>
              ${project.works.map((work) => work.title).join("  ")}
            </p>
          </div>
        </div>`,
      )
      .join("");
  } catch (err) {
  
    container.innerHTML = `<p> API error </p>`;
  }
}
getCards();

// get Cards of my works from API

const API_URL = "http://127.0.0.1:8000/api/projects/ ";

const projectsContainer = document.getElementById("projects-container");
const loadMoreButton = document.getElementById("load-more");

let projects = [];
let currentPage = 0;
const projectsPerPage = 8;

async function getProject() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    const data = await response.json();

    console.log("API DATA:", data);

    projects = data.results || [];

    showProjects();

  } catch (error) {
    console.error("Error:", error);

    if (projectsContainer) {
      projectsContainer.innerHTML = `
        <p class="col-span-full text-center">
          Failed to load projects.
        </p>
      `;
    }
  }
}

function showProjects() {
  if (!projectsContainer) {
    console.error("projects-container پیدا نشد");
    return;
  }

  const start = currentPage * projectsPerPage;
  const end = start + projectsPerPage;

  const currentProjects = projects.slice(start, end);

  projectsContainer.innerHTML = "";

  currentProjects.forEach((project, index) => {
    const card = document.createElement("div");

    const position = index % 8;

    const colSpan =
      position === 3 || position === 4
        ? "lg:col-span-3"
        : "lg:col-span-2";

    card.className = `
      rounded-2xl
      bg-[#757984]
      overflow-hidden
      lg:bg-transparent
      ${colSpan}
    `;

    card.innerHTML = `
      <img
        src="${project.image || ""}"
        alt="${project.title || ""}"
        class="w-full h-auto block"
      />

      <div class="py-3 px-1 text-center font-['Syne']">

        <p class="font-bold text-[18px]">
          ${project.title || ""}
        </p>

        <p>
          ${project.client || ""}
        </p>

      </div>
    `;

    projectsContainer.appendChild(card);
  });

  // Load More
  if (loadMoreButton) {
    if (end >= projects.length) {
      loadMoreButton.style.display = "none";
    } else {
      loadMoreButton.style.display = "block";
    }
  }
}

if (loadMoreButton) {
  loadMoreButton.addEventListener("click", () => {
    currentPage++;
    showProjects();
  });
}

getProject();

// render footer
import { renderFooter } from "./footer.js";
import { createButton } from "./components/button.js";
const footer = document.querySelector("#footer");
footer.innerHTML = renderFooter();

// site settings api
try {
  const response = await fetch(
    "http://127.0.0.1:8000/api/site-data/site-settings/",
  );
  if (!response.ok) {
    throw new Error("Site Settings api error");
  }
  const data = await response.json();



  if (data.logo) {
    const FooterLogo = document.querySelector(".footer-logo img");

    if (FooterLogo) {
      FooterLogo.src = data.logo;
    }
  }

  if (data.copyright_text) {
    const licenseText = document.querySelector("#license");

    if (licenseText) {
      licenseText.textContent = data.copyright_text;
    }
  }

  if (data.email) {
    const FooterEmail = document.querySelector("#footer-email");

    if (FooterEmail) {
      FooterEmail.href = `mailto:${data.email}`;
      FooterEmail.textContent = data.email;
    }
  }

  if (data.address) {
    const Address = document.querySelector(".Address");

    if (Address) {
      Address.textContent = data.address;
    }
  }

  if (data.phone) {
    const PhoneNumber = document.querySelector(".phone-number");

    if (PhoneNumber) {
      PhoneNumber.textContent = data.phone;
    }
  }
} catch (error) {
  console.error("Site Settings:", error);
}

// social link api

try {
  const response = await fetch(
    "http://127.0.0.1:8000/api/site-data/social-links/",
  );

  if (!response.ok) {
    throw new Error("social link api error");
  }

  const social = await response.json();
  

  social.results.forEach((item) => {
    const socialLink = document.querySelector(
      `.footer-social[data-social="${item.name}"]`,
    );

    if (socialLink) {
      socialLink.href = item.url;

      const socialIcon = socialLink.querySelector("img");
      if (socialIcon) {
        socialIcon.src = item.icon;
      }
    }
  });
} catch (error) {
  console.error("Social link", error);
}

// components
const exploreWorksButton = document.querySelector("#explore-works-button");
if (exploreWorksButton) {
  exploreWorksButton.innerHTML = createButton({
    text: "EXPLORE WORKS",
    href: "./work.html",
    variant: "primary",
    icon: true,
  });
}

const aboutButton = document.querySelector("#about-button");
if (aboutButton) {
  aboutButton.innerHTML = createButton({
    text: "Discover More About Me",
    href: "#",
    variant: "primary",
  });
}

const exploreMoreButton = document.querySelector("#explore-more-button");
if (exploreMoreButton) {
  exploreMoreButton.innerHTML = createButton({
    text: "Explore More",
    variant: "outline",
  });
}

const loadMoreCentainer = document.querySelector("#load-more-container");
if (loadMoreCentainer) {
  loadMoreCentainer.innerHTML = createButton({
    text: "Load More Works",
    variant: "outline",
    id: "load-more",
  });
}






console.log("SCRIPT WORKING");

// mobileMenu and Header
import { createHeader, initHeaderMenu } from "./header.js";
document.addEventListener("DOMContentLoaded", async () =>{
  const header = createHeader();
  document.body.prepend(header);
  initHeaderMenu();
  try{
    const response = await fetch("http://127.0.0.1:8000/api/site-data/site-settings/");

    if (!response.ok){
      throw new Error("Error in API");
    }

    const data = await response.json();
    console.log(data);


    if (data.logo){
      const logo = document.querySelector("#logo img");
      logo.src = data.logo;
    }
    
  }
  catch (error){
    console.error("API Error:" , error);
  }
});


// get cards with api
const container = document.querySelector(".cards-container");
async function getCards() {
  try {
    const res = await fetch("http://127.0.0.1:8000/api/projects/");

    if (!res.ok) {
      throw new Error("API error");
    }

    const result = await res.json();
    console.log(result);

    for (let i = 0; i < result.length; i++) {
      container.innerHTML += `
        <div class="group">
          <div class="overflow-hidden rounded-[20px]">
            <img
              src="${result[i].image}"
              alt="${result[i].title}"
              class="w-full h-[320px] object-cover transition duration-500 group-hover:scale-105">
          </div>

          <div class="flex items-center justify-between mt-5">
            <h3 class="text-xl md:text-2xl font-semibold text-white">
              ${result[i].title}
            </h3>

            <div class="w-10 h-10 rounded-full border border-white
              flex items-center justify-center
              transition duration-300
               group-hover:bg-white group-hover:text-black">
                    →
            </div>
          </div>

          <div class="mt-4 space-y-2 text-gray-400 text-sm">
            <p>
              span class="text-white font-medium">Client:</span>
              ${result[i].client}
            </p>

            <p>
              <span class="text-white font-medium">Work:</span>
              ${result[i].work}
            </p>
          </div>
        </div>`;
    }
  } catch (err) {
    console.log(err);
    container.innerHTML = `<p> API error </p>`;
  }
}
getCards();

// render footer
import { renderFooter } from "./footer.js";
const footer = document.querySelector("#footer");
footer.innerHTML = renderFooter();

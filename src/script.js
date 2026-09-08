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

// site settings api
try{
  const response = await fetch(    "http://127.0.0.1:8000/api/site-data/site-settings/"
);
 if (!response.ok){
  throw new Error("Site Settings api error");
 }
 const data = await response.json();

  console.log("Site Settings:", data);

  if (data.logo){
    const FooterLogo = document.querySelector(".footer-logo img");

    if (FooterLogo){
      FooterLogo.src = data.logo;
    }
  }

  if (data.copyright_text){
    const licenseText = document.querySelector("#license");

    if (licenseText){
      licenseText.textContent = data.copyright_text;
    }
  }


   if (data.email){
      const FooterEmail = document.querySelector("#footer-email");
      
      if (FooterEmail){
        FooterEmail.href = `mailto:${data.email}`;
        FooterEmail.textContent = data.email;
      }
    }


    if (data.address){
      const Address = document.querySelector(".Address");

      if (Address){
        Address.textContent = data.address;
      }
    }


    if (data.phone){
      const PhoneNumber = document.querySelector(".phone-number");

      if (PhoneNumber){
        PhoneNumber.textContent = data.phone;
      }
    }


}catch (error){
  console.error("Site Settings:", error);
}




// social link api


try{
  const response = await fetch("http://127.0.0.1:8000/api/site-data/social-links/"
);

if (!response.ok){
  throw new Error("social link api error");
}

const social = await response.json();
console.log("Social link", social);

social.results.forEach((item) =>{
  const socialLink = document.querySelector(`.footer-social[data-social="${item.name}"]`);

  if (socialLink){
socialLink.href = item.url;

const socialIcon = socialLink.querySelector("img");
if (socialIcon){
  socialIcon.src = item.icon;
}
  }
});

}catch (error){
  console.error("Social link", error)
}


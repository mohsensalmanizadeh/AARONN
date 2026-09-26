export function createHeader(){
    const header = document.createElement("header");
    header.id = "header";
    header.className ="fixed top-0 z-50 w-full bg-[#1A1A1A]";

    header.innerHTML=`
    <div
      class="flex items-center justify-between px-4 md:px-7 lg:mx-auto lg:w-[95%]"
    >
      <div
        id="header-top"
        class="flex flex-1 items-center justify-between py-8"
      >

        <div id="logo">
        <a href="./index.html">
          <img
          id="logo-img"
            src="./public/image/Brand-logo.png"
            alt="Logo"
          />
        </a>
        </div>

        <button
          id="menu-btn"
          class="md:hidden"
          aria-label="Toggle menu"
        >
          <i
            id="menu-icon"
            class="fa fa-bars text-[32px] text-white"
          ></i>
        </button>

      </div>

      <nav
        id="mobile-menu"
        class="pointer-events-none absolute left-0 top-full w-full max-h-0 overflow-hidden bg-[#1A1A1A] opacity-0 transition-all duration-500 md:static md:w-auto md:max-h-none md:overflow-visible md:opacity-100 md:pointer-events-auto md:bg-transparent"
      >

        <ul
          class="flex flex-col gap-4 md:flex-row md:items-center md:gap-6 lg:gap-11.5"
        >

          <li
            class="border-y border-white/5 p-4 pb-4 text-[#8D8D8D] font-bold md:border-none md:p-0 md:pb-0"
          >
            <a href="./index.html" class="font-rubik">
              HOME
            </a>
          </li>

          <li
            class="border-b border-white/5 pb-4 text-[#8D8D8D] font-bold md:border-none md:p-0"
          >
            <a href="./about.html" class="px-4 font-rubik md:p-0">
              ABOUT ME
            </a>
          </li>

          <li
            class="border-b border-white/5 pb-4 text-[#8D8D8D] font-bold md:border-none md:p-0"
          >
            <a href="./work.html" class="px-4 font-rubik md:p-0">
              MY WORKS
            </a>
          </li>

          <li
           class="border-b border-white/5 pb-4 text-[#8D8D8D] font-bold md:border-none md:p-0"
            // class="border-b border-white/5 pb-5 text-[#8D8D8D] font-bold md:border md:border-Greyscale-400 md:bg-[#030304] md:p-0 md:py-2 md:px-5 md:rounded-full md:text-white lg:px-8.75 lg:py-3.75"
          >
            <a href="#" class="px-4 font-rubik md:px-0">
              CONTACT
            </a>
          </li>

        </ul>

      </nav>
    </div>
    `;

    return header;
}



export function initHeaderMenu() {
  const menuBtn = document.querySelector("#menu-btn");
const mobileMenu = document.querySelector("#mobile-menu");
  const menuIcon = document.querySelector("#menu-icon");

  if (!menuBtn) return;
  menuBtn.addEventListener("click", toggleMenu);

  function toggleMenu() {
    if (!mobileMenu || !menuIcon) return;
    mobileMenu.classList.toggle("max-h-0");
    mobileMenu.classList.toggle("opacity-0");
    mobileMenu.classList.toggle("pointer-events-none");
     mobileMenu.classList.toggle("max-h-[500px]");
      mobileMenu.classList.toggle("opacity-100");
    mobileMenu.classList.toggle("pointer-events-auto");
      menuIcon.classList.toggle("fa-bars");
    menuIcon.classList.toggle("fa-xmark");
  }
}
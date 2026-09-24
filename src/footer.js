export function renderFooter() {
  return `
<footer class="mt-14 bg-[#131313] px-4 py-10">
      <div class="w-[95%] mx-auto">

        <!-- Get in touch -->
        <div class="flex flex-col gap-4 items-center justify-center">
          <h3 class="font-syne font-bold text-[20px] md:text-2xl text-brand">
            Get in Touch With Us
          </h3>

          <a
          id="footer-email"
            href="mailto:info@aaronn.com"
            class="font-syne text-[24px] md:text-[38px] underline"
          >
            info@aaronn.com
          </a>
        </div>

        <!-- Footer info -->
        <div class="lg:flex lg:items-start lg:justify-between mt-10">

          <!-- Logo -->
          <div class="hidden lg:block footer-logo" >
            <img
              src="./public/image/Brand-logo.png"
              alt="Logo"
              class="w-[150px] h-[42px]"
            />
          </div>

          <!-- Address -->
          <div 
            class=" flex flex-col md:flex-row lg:flex-col
            items-center justify-center md:items-center
            gap-2 md:gap-10 lg:gap-2 mt-4 lg:mt-0"
          >
            <p class="action Address">Street Avenue 21, CA</p>
            <p class="action">0-8-00-888-000</p>
            <p class="action lg:hidden">+9 0283353</p>
          </div>

          <!-- Phone + Social -->
          <div class="hidden lg:flex flex-col items-center">
            <p class="action phone-number">+9 0283353</p>

            <div class="flex items-center justify-center gap-2 mt-4">

             <a href="#" class="footer-social" data-social="facebook">
               <img
                     src="./public/icon/facebook.png"
                       alt="Facebook"
    />
  </a>

  <a href="#" class="footer-social" data-social="twitter">
    <img
      src="./public/icon/Twitter.png"
      alt="Twitter"
    />
  </a>

  <a href="#" class="footer-social" data-social="instagram">
    <img
      src="./public/icon/instagram.png"
      alt="Instagram"
    />
  </a>
            </div>
          </div>

        </div>

        <!-- Social media mobile -->
        <div class="flex lg:hidden items-center justify-center gap-2 mt-10">

         
             <a href="#" class="footer-social" data-social="facebook">
               <img
                     src="./public/icon/facebook.png"
                       alt="Facebook"
    />
  </a>

  <a href="#" class="footer-social" data-social="twitter">
    <img
      src="./public/icon/Twitter.png"
      alt="Twitter"
    />
  </a>

  <a href="#" class="footer-social" data-social="instagram">
    <img
      src="./public/icon/instagram.png"
      alt="Instagram"
    />
  </a>
        </div>

      </div>

      <!-- Copyright -->
      <div class="text-center mt-10 border-t border-gray-400 footer-logo">

        <p class="pt-6 text-[14px] " id="license">
          © 2023. Ideapeel. All rights reserved.
        </p>

        <!-- Logo mobile -->
        <img
          src="./public/image/Brand-logo.png"
          alt="Logo"
          class="mx-auto pt-8 lg:hidden"
        />

      </div>

    </footer>
`;
}

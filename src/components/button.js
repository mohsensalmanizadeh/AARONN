export function createButton({
  text,
  href = null,
  variant = "primary",
  id = "",
  icon = false,
}) {
  const variants = {
    primary: `
      bg-brand
      text-white
      hover:bg-orange-500
    `,
    outline: `
      border
      border-brand
      text-brand
      hover:bg-brand
      hover:text-white
      `,
  };

  const buttonContent = `
    <span>${text}</span>
    ${icon ? `<i class="fa-solid fa-arrow-right-long"></i>` : ""}
    `;

  const classes = `
      inline-flex
      items-center
      justify-center
      gap-3
      rounded-full
      px-6
      py-3
      font-rubik
      text-sm
      font-bold
      transition-300
      cursor-pointer
      ${variants[variant]}
    `;

  if (href) {
    return `
      <a 
        ${id ? `id="${id}"` : ""}
        href="${href}"
        class="${classes}"
      >
        ${buttonContent}
      </a>
    `;
  }

  return `
  <button
    ${id ? `id="${id}"` : ""}
    type="button"
    class="${classes}"
  >
    ${buttonContent}
  </button>
`;
}

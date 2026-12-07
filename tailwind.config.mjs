/** @type {import('tailwindcss').Config} */
export default {
   content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
   theme: {
      extend: {
         colors: {
            // Mineral: el blanco frío de la tierra de diatomeas y de la bolsa tejida.
            chalk: "#EEF2EC",
            sack: "#FBFCFA",
            // Verde de la impresión de la bolsa DiatomiD.
            leaf: { DEFAULT: "#17793A", deep: "#0D4F25", ink: "#08361A" },
            // Verde claro del logo, solo sobre fondos oscuros.
            sprout: "#A6D66F",
            // Azul tinta del logo Ecorganico: texto y pie.
            ink: { DEFAULT: "#13324D", soft: "#3E5A70", deep: "#0B2236" },
            rule: "#C9D3C6",
         },
         gridTemplateRows: {
            layout: "auto 1fr auto",
         },
         maxWidth: {
            page: "84rem",
         },
      },
      fontFamily: {
         sans: ['"Archivo Variable"', "Archivo", "system-ui", "sans-serif"],
      },
   },
   plugins: [require("@tailwindcss/typography")],
};

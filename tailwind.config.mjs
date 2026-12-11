/** @type {import('tailwindcss').Config} */
export default {
   content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
   theme: {
      extend: {
         colors: {
            // Blanco hueso cálido, con verdes apagados de campo.
            chalk: "#F7F5F0",
            sack: "#FFFFFF",
            mist: "#E3EBDC",
            tile: "#EEF1E8",
            // Verde de la impresión de la bolsa DiatomiD.
            leaf: { DEFAULT: "#17793A", deep: "#0F5A2A", ink: "#0A4220" },
            sprout: "#A6D66F",
            // Verde casi negro para texto y pie.
            ink: { DEFAULT: "#17331F", soft: "#3F5547", deep: "#0F2217" },
            rule: "#D8DDD0",
         },
         gridTemplateRows: {
            layout: "auto 1fr auto",
         },
         maxWidth: {
            page: "84rem",
         },
      },
      fontFamily: {
         sans: ['"Inter Variable"', "system-ui", "sans-serif"],
         serif: ['"Fraunces Variable"', "Georgia", "serif"],
      },
   },
   plugins: [require("@tailwindcss/typography")],
};

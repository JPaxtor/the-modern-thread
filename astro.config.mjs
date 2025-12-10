// astro.config.mjs

import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import icon from "astro-icon";
// COMENTAR estas líneas temporalmente
// import react from "@astrojs/react";
// import tailwind from "@astrojs/tailwind";
// import icon from "astro-icon";

export default defineConfig({
  integrations: [react(), icon()],

  vite: {
    plugins: [tailwindcss()],
  },
});
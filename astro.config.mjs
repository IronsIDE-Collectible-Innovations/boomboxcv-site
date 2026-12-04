import { fileURLToPath } from "url";
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";
import tailwindv4 from '@tailwindcss/vite';
import config from "./src/config/config.json";
import locals from "./src/config/locals.json";
import sidebar from "./src/config/sidebar.json";

const { site } = config;
const { title, logo, logo_darkmode } = site;

export const locales = locals;

export default defineConfig({
  site: 'https://boomboxcv.com',
  trailingSlash: 'always',

  image: {
    service: { entrypoint: "astro/assets/services/sharp" },
  },

  integrations: [
    starlight({
      title,
      logo: {
        light: logo,
        dark: logo_darkmode,
        alt: "BooMBox Logo",
      },
      pagefind: false,
      locales: {
        root: { label: 'English', lang: 'en' },
      },
      sidebar: [
        // Comment these out by adding // at the start of the lines
        // or wrap the whole block in /* ... */
        /*
        {
          label: 'Updates',
          autogenerate: { directory: 'updates' },
        },
        {
          label: 'Support',
          items: [
            { label: 'Contact', link: '/support/contact/' },
            { label: 'FAQ', link: '/support/faq/' },
          ],
        },
        {
          label: 'Legal',
          autogenerate: { directory: 'legal' },
        },
        */
      ],
      customCss: ["./src/styles/global.css"],
      components: {
        Head: "./src/components/override-components/Head.astro",
        ThemeSelect: "./src/components/override-components/EmptyComponent.astro",
      },
    }),
    sitemap(),
  ],

  output: "static",

  vite: {
    plugins: [tailwindv4()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
        "~": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
});
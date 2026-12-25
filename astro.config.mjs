import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

export default defineConfig({
  site: "https://nativeidea-dev.github.io",
  output: "static",
  trailingSlash: "always",
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      themes: {
        dark: "github-dark-default",
        light: "github-light-default",
      },
      wrap: false,
    },
  },
});

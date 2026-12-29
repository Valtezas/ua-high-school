
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const base = process.env.GITHUB_ACTIONS
  ? "/ua-high-school/"
  : "/";

export default defineConfig({
  nitro: false,

  vite: {
    base,
  },

  tanstackStart: {
    server: {
      entry: "server",
    },

    spa: {
      enabled: true,
      prerender: {
        outputPath: "/index.html",
      },
    },
  },
});

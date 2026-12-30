import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "nissy-dev",
    compatibilityDate: "2026-12-22",
    assets: {
      htmlHandling: "none",
    },
  },
});

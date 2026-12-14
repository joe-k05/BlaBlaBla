import { defineConfig } from "vite";
import { catalog } from "./scripts/catalog.js";
export default defineConfig({
  base: "./",
  css: { postcss: { plugins: [] } },
  plugins: [
    {
      name: "unit-counts",
      configureServer(server) {
        server.middlewares.use("/catalog.json", (_, res) => {
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(catalog()));
        });
      },
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "catalog.json",
          source: JSON.stringify(catalog()),
        });
      },
    },
  ],
});

import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { discoveryFiles, seoHead } from "./src/content/seo.js";

export default defineConfig({
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "portfolio-discovery",
      transformIndexHtml: { order: "pre", handler: (html) => html.replace("<!--seo-head-->", seoHead()) },
      generateBundle() {
        for (const [fileName, source] of Object.entries(discoveryFiles())) {
          this.emitFile({ type: "asset", fileName, source });
        }
      },
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          const name = request.url?.split("?")[0].slice(1);
          const content = discoveryFiles()[name];
          if (typeof content !== "string") return next();
          response.setHeader("Content-Type", name.endsWith(".xml") ? "application/xml" : "text/plain; charset=utf-8");
          response.end(content);
        });
      },
    },
  ],
});

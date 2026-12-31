import { routes } from "./src/content/portfolio.js";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { discoveryFiles, seoHead } from "./src/content/seo.js";

export default defineConfig({
  base: "/",
  appType: "mpa",
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "portfolio-discovery",
      transformIndexHtml: {
        order: "pre",
        handler: (html, ctx) =>
          ctx.server
            ? html.replace(
                "<!--seo-head-->",
                seoHead(
                  ctx.originalUrl?.split("?")[0] in routes
                    ? ctx.originalUrl.split("?")[0]
                    : "/",
                ),
              )
            : html,
      },
      generateBundle() {
        for (const [fileName, source] of Object.entries(discoveryFiles())) {
          this.emitFile({ type: "asset", fileName, source });
        }
      },
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          const path = request.url?.split("?")[0];
          if (Object.hasOwn(routes, path + "/")) {
            response.writeHead(302, {
              Location: path + "/" + request.url.slice(path.length),
            });
            return response.end();
          }
          if (Object.hasOwn(routes, path)) request.url = "/index.html";
          const name = request.url?.split("?")[0].slice(1);
          const content = discoveryFiles()[name];
          if (typeof content !== "string") return next();
          response.setHeader(
            "Content-Type",
            name.endsWith(".xml")
              ? "application/xml"
              : "text/plain; charset=utf-8",
          );
          response.end(content);
        });
      },
    },
  ],
});

import { routes } from "../src/content/portfolio.js";
import { seoHead } from "../src/content/seo.js";
import { mkdir } from "node:fs/promises";
import { build } from "vite";
import { mkdtemp, readFile, readdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
if (args.length && (args.length !== 2 || args[0] !== "--outDir")) {
  throw new Error("Usage: npm run build -- [--outDir <directory>]");
}
const outDir = resolve(root, args[1] || "dist");
if (outDir === root || root.startsWith(outDir + sep))
  throw new Error(
    "Build output cannot be the application directory or its parent.",
  );
if (args[1] && outDir !== resolve(root, "dist")) {
  const existing = await readdir(outDir).catch((error) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  if (existing.length)
    throw new Error(
      "Choose an empty temporary output directory; existing files will not be overwritten.",
    );
}
const serverDir = await mkdtemp(join(tmpdir(), "portfolio-prerender-"));
if (!resolve(serverDir).startsWith(resolve(tmpdir()) + sep))
  throw new Error("Unexpected temporary render directory.");
try {
  await build({ root, build: { outDir, emptyOutDir: true } });
  await build({
    root,
    ssr: { noExternal: true },
    build: {
      ssr: "src/prerender.jsx",
      outDir: serverDir,
      emptyOutDir: true,
      rollupOptions: { output: { entryFileNames: "render.mjs" } },
    },
  });
  const { render } = await import(
    pathToFileURL(join(serverDir, "render.mjs")).href
  );
  const htmlPath = join(outDir, "index.html");
  const html = await readFile(htmlPath, "utf8");
  if (!html.includes("<!--app-html-->") || !html.includes("<!--seo-head-->"))
    throw new Error("Missing static render marker.");
  for (const path of Object.keys(routes)) {
    const folder = join(outDir, path);
    await mkdir(folder, { recursive: true });
    await writeFile(
      join(folder, "index.html"),
      html
        .replace("<!--seo-head-->", () => seoHead(path))
        .replace("<!--app-html-->", () => render(path)),
    );
  }
  console.log("Prerendered the portfolio to " + htmlPath);
} finally {
  // This is the exact directory created by mkdtemp above, never a caller-supplied path.
  await rm(serverDir, { recursive: true, force: true });
}

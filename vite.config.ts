import react from "@vitejs/plugin-react";
import { cpSync, createReadStream, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, normalize, resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import { ART_FILES } from "./src/scenes/artFiles.ts";

/**
 * `art/` is git-ignored (see CLAUDE.md), so it is not a public dir: only the files the game
 * names in ART_FILES are served or shipped, and a checkout without them still runs.
 */
function art(): Plugin {
  const root = resolve(import.meta.dirname, "art");
  return {
    name: "guild-art",
    configureServer(server) {
      server.middlewares.use("/art", (req, res, next) => {
        const name = normalize(decodeURIComponent((req.url ?? "/").split("?")[0])).replace(/^\/+/, "");
        const file = join(root, name);
        if (!ART_FILES.includes(name) || !existsSync(file) || !statSync(file).isFile()) {
          res.statusCode = 404;
          return void res.end();
        }
        res.setHeader("Content-Type", name.endsWith(".png") ? "image/png" : "image/jpeg");
        createReadStream(file).on("error", next).pipe(res);
      });
    },
    writeBundle(options) {
      for (const name of ART_FILES) {
        const from = join(root, name);
        if (!existsSync(from)) continue;
        const to = join(options.dir ?? "dist", "art", name);
        mkdirSync(dirname(to), { recursive: true });
        cpSync(from, to);
      }
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), art()],
  server: { port: 5199, strictPort: true, host: "127.0.0.1" },
  build: { target: "es2022", chunkSizeWarningLimit: 1200 },
});

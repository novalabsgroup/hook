import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import sirv from "sirv";
import path from "node:path";

// Repo root: content/posts.json is imported from there, and finished reels/slides
// (video/…) are served read-only under /media so the board can preview them.
const repo = path.resolve(__dirname, "..");

export default defineConfig({
  plugins: [
    react(),
    {
      name: "nova-media",
      configureServer(server) {
        server.middlewares.use("/media/video", sirv(path.join(repo, "video"), { dev: true }));
      },
    },
  ],
  server: { port: 5180, strictPort: true, host: "127.0.0.1", fs: { allow: [repo] } },
});

import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

// Client-side routes that must resolve on a direct hit / hard refresh.
// Render serves this static site with no SPA rewrite, so for each route we
// emit a real <route>/index.html (a copy of the built index.html). Render then
// serves that file directly and React Router takes over and renders the page.
// Keep this list in sync with the <Route> entries in src/App.tsx.
const SPA_ROUTES = [
  "privacy-policy",
  "terms-of-service",
  "delete-account",
  "seller-agreement",
];

function spaStaticFallback(): Plugin {
  return {
    name: "spa-static-fallback",
    apply: "build",
    writeBundle(options) {
      const outDir = options.dir ?? path.resolve(__dirname, "dist");
      const indexHtml = path.join(outDir, "index.html");
      if (!fs.existsSync(indexHtml)) return;
      const html = fs.readFileSync(indexHtml);
      for (const route of SPA_ROUTES) {
        const dir = path.join(outDir, route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
      }
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: "/",   // important for custom domain deployment

  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },

  plugins: [
    react(),
    mode === "development" && componentTagger(),
    spaStaticFallback()
  ].filter(Boolean),

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
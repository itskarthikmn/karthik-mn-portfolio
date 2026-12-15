import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// Fallback used when VITE_SITE_URL is not set. Set VITE_SITE_URL in Vercel
// (Project → Settings → Environment Variables) to your real domain.
const DEFAULT_SITE_URL = "https://karthik-mn.vercel.app";

function siteFiles(siteUrl: string): Plugin {
  return {
    name: "site-files",
    // Fill absolute URLs (canonical, Open Graph) into index.html.
    transformIndexHtml(html) {
      return html.replaceAll("__SITE_URL__", siteUrl);
    },
    // Emit robots.txt and sitemap.xml with the same base URL.
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><changefreq>monthly</changefreq></url>\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");
  return {
    plugins: [react(), siteFiles(siteUrl)],
    build: { target: "es2022", sourcemap: false },
  };
});

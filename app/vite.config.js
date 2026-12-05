import { cpSync, mkdirSync } from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Every page's address gets its own copy of index.html in the build, so opening
// or refreshing a page works on a static host. Without it the host answers with
// its own not-found page, which below a site's root is that site's, not this app's.
const PAGES = ["/terms/","/index/pricing/","/index/","/index/sei/","/index/uji/","/index/kyo/","/index/en/","/index/rei/","/index/ko/"];
const pageAddresses = {
  name: "page-addresses",
  apply: "build",
  closeBundle() {
    for (const page of PAGES) {
      mkdirSync(path.join("dist", page), { recursive: true });
      cpSync("dist/index.html", path.join("dist", page, "index.html"));
    }
  },
};

export default defineConfig({
  base: "/issei-en/react/",
  plugins: [react(), pageAddresses],
});

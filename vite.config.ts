import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const spa = (f: string) => fileURLToPath(new URL(`./src/spa/${f}`, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  envPrefix: ["VITE_", "REACT_APP_"],
  resolve: {
    alias: [
      { find: "wasp/client/router", replacement: spa("router.tsx") },
      { find: "wasp/client/auth", replacement: spa("auth.tsx") },
      { find: "wasp/client/operations", replacement: spa("operations.ts") },
    ],
  },
  server: { open: true },
});

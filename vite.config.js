import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  base: mode === "production" ? "/web_project_around_react/" : "/",
  plugins: [react()],
  server: {
    port: 3000,
  },
}));

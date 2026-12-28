import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      ".muleusercontent.com",
      ".qwenworkusercontent.cn",
      ".qwenworkusercontent.com",
      ".ei-proxy.qwenwork.cn",
    ],
  },
  build: {
    emptyOutDir: true,
    outDir: "dist",
  },
});

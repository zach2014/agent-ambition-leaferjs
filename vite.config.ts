import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      // leafer-ui 单独成块：改文案时浏览器还能复用这份 240kB 的缓存
      output: { manualChunks: { leafer: ["leafer-ui"] } },
    },
  },
});
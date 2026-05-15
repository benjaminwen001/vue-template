import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

const srcDir = path.resolve(__dirname, "./src");
// const aliasPath = (p: string) => path.resolve(srcDir, p);

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": srcDir,
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
      },
    },
  },
});

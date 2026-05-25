import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";


const srcDir = path.resolve(__dirname, "./src");
// const aliasPath = (p: string) => path.resolve(srcDir, p);

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",

      devOptions: {
        enabled: true,
      },
    }),
  ],
  resolve: {
    alias: {
      "@": srcDir,
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/assets/styles/_theme-switcher.scss" as *;`,
        quietDeps: true,
      },
    },
  },
  server: {
    forwardConsole: true,
    port: 1111,
    host: "0.0.0.0",

    // proxy: {
    //   '/api/': {
    //     target: `https://${env.VITE_IP}`,
    //     changeOrigin: true,
    //     rewrite: (path) => path.replace(/^\/api/, ''),
    //     configure: (proxy, options) => {
    //       proxy.on('proxyReq', (proxyReq, req, _res) => {
    //         console.log('Sending Request to the Target:', req.method, options.target + req.url);
    //       });
    //       proxy.on('proxyRes', (proxyRes, req, res) => {
    //         console.log(
    //           'Receiving Response from the Target:',
    //           req.method,
    //           options.target + req.url
    //         );
    //       });
    //     },
    //   },
    // 使用外部載入方式後此方法為無效
    // '/ws/': {
    //   target: `ws://${env.VITE_IP}`,
    //   ws: true,
    //   changeOrigin: true,
    //   rewrite: (path) => path.replace(/^\/ws/, ''),
    //   configure: (proxy, options) => {
    //     proxy.on('proxyReq', (proxyReq, req, _res) => {
    //       console.log(
    //         'Sending WS_Response to the Target:',
    //         req.method,
    //         options.target + req.url
    //       );
    //     });
    //     proxy.on('proxyRes', (proxyRes, req, res) => {
    //       console.log(
    //         'Receiving WS_Response from the Target:',
    //         req.method,
    //         options.target + req.url
    //       );
    //     });
    //   },
    // },
    // },
  },
});

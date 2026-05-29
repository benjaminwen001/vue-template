import "./style.scss";
/* Core CSS required for Ionic components to work properly */
import "@ionic/vue/css/core.css";
/* Basic CSS for apps built with Ionic */
import "@ionic/vue/css/normalize.css";
import "@ionic/vue/css/structure.css";
import "@ionic/vue/css/typography.css";
import { createApp } from "vue";
import App from "./App.vue";
import { IonicVue } from "@ionic/vue";
import router from "./router/index";
import { VueQueryPlugin } from "@tanstack/vue-query";
import { createI18n } from "vue-i18n";
import { createPinia } from "pinia";
import { setupDirectives } from "./directives";

const app = createApp(App);
const i18n = createI18n({});
const pinia = createPinia();

app.use(i18n);
app.use(pinia);
app.use(IonicVue);
app.use(VueQueryPlugin);
app.use(router);

// Register global directives
//  v-permssion & v-role
setupDirectives(app);

async function enableMocking() {
  if (!import.meta.env.DEV) {
    return;
  }
  const baseUrl = import.meta.env.BASE_URL;
  const { worker } = await import("./mock/browser.js");
  return worker.start({
    serviceWorker: {
      url: `${baseUrl}mockServiceWorker.js`,
    },
    onUnhandledRequest: "bypass",
  });
}

enableMocking().then(() => {
  app.mount("#app");
});

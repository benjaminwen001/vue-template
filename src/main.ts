import { createApp } from "vue";
import "./style.scss";
import App from "./App.vue";
import { IonicVue } from "@ionic/vue";
import router from "./router/index";
import { VueQueryPlugin } from "@tanstack/vue-query";

/* Core CSS required for Ionic components to work properly */
import "@ionic/vue/css/core.css";
/* Basic CSS for apps built with Ionic */
import "@ionic/vue/css/normalize.css";
import "@ionic/vue/css/structure.css";
import "@ionic/vue/css/typography.css";

const app = createApp(App);

app.use(IonicVue);
app.use(VueQueryPlugin);
app.use(router);
app.mount("#app");

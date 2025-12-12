import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { router } from "./router";
import "@opensig/opendesign-token/fonts/font-harmony.css";

createApp(App).use(router).mount("#app");

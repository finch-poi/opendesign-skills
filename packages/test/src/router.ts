import { createRouter, createWebHashHistory } from "vue-router";

export const routes = [
  {
    path: "",
    redirect: "/token-view",
  },
  {
    path: "/token-view",
    name: "token-view",
    title: "opendesign Token",
    component: () => import("./pages/token-view/TokenView.vue"),
  },
];

export const router = createRouter({
  history: createWebHashHistory("./"),
  routes,
});

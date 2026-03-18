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
  {
    path: "/responsive-view",
    name: "responsive-view",
    title: "Responsive Token",
    component: () => import("./pages/responsive-view/ResponsiveView.vue"),
  },
];

export const router = createRouter({
  history: createWebHashHistory("./"),
  routes,
});

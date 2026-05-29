import type { RouteRecordRaw } from "vue-router";

const cartRoute: RouteRecordRaw[] = [
  {
    path: "/cart",
    name: "cart",
    component: () => import("./components/CartList.vue"),
  },
];

export default cartRoute;

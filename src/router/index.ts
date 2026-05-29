import {
  createRouter,
  createMemoryHistory,
  type RouteRecordRaw,
} from "vue-router";

import { useUserStore } from "@/stores/userstore";
import MainLayout from "../components/Layout/MainLayout.vue";

// 建立頁面內容
const routes: Array<RouteRecordRaw> = [
  {
    path: "/login",
    name: "Login",
    component: () => import("@/pages/Login.vue"),
  },
  {
    path: "/forgot-password",
    name: "ForgotPassword",
    component: () => import("@/pages/ForgotPassword.vue"),
  },
  //  基礎路由設定內容
  {
    path: "/",
    component: MainLayout,
    children: [
      {
        path: "",
        redirect: "/home",
      },
      {
        path: "home",
        name: "Home",
        component: () => import("@/pages/Home.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createMemoryHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach((to, _, next) => {
  const userStore = useUserStore();

  // Check if route requires specific roles
  if (to.meta.roles) {
    const requiredRoles = to.meta.roles as string | string[];
    if (!userStore.hasRole(requiredRoles)) {
      return next({ name: "Login" }); // Or a 403 Forbidden page
    }
  }

  // Check if route requires specific permissions
  if (to.meta.permissions) {
    const requiredPermissions = to.meta.permissions as string | string[];
    if (!userStore.hasAnyPermission(requiredPermissions)) {
      return next({ name: "Login" }); // Or a 403 Forbidden page
    }
  }

  next();
});

export default router;

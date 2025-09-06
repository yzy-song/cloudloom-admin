/*
 * @Author: yzy
 * @Date: 2025-08-29 15:46:10
 * @LastEditors: yzy
 * @LastEditTime: 2025-08-30 16:26:33
 */
/**
 * router/index.ts
 *
 * Automatic routes for `./src/pages/*.vue`
 */

// Composables
import { createRouter, createWebHistory } from "vue-router/auto";
import { setupLayouts } from "virtual:generated-layouts";
import { routes } from "vue-router/auto-routes";
import { useAuthStore } from "@/stores/auth";
import { logger } from "@/utils/logger";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: setupLayouts(routes),
});

// Workaround for https://github.com/vitejs/vite/issues/11804
router.onError((err, to) => {
  if (err?.message?.includes?.("Failed to fetch dynamically imported module")) {
    if (localStorage.getItem("vuetify:dynamic-reload")) {
      console.error("Dynamic import error, reloading page did not fix it", err);
    } else {
      console.log("Reloading page to fix dynamic import error");
      localStorage.setItem("vuetify:dynamic-reload", "true");
      location.assign(to.fullPath);
    }
  } else {
    console.error(err);
  }
});

router.isReady().then(() => {
  localStorage.removeItem("vuetify:dynamic-reload");
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  // 确保已初始化
  logger.info("Initializing auth store");
  if (typeof auth.initAuth === "function") auth.initAuth();
  else logger.warn("auth.initAuth is not a function");
  const publicPages = ["/login", "/register"];
  const authRequired = !publicPages.includes(to.path);

  if (authRequired && !auth.isAuthenticated) {
    // 未登录，跳转到登录页
    logger.info("User is not authenticated, redirecting to login");
    next("/login");
  } else if (to.path === "/login" && auth.isAuthenticated) {
    // 已登录访问登录页，跳转到首页或仪表盘
    logger.info("User is already logged in, redirecting to dashboard");
    next("/dashboard");
  } else {
    logger.info("Navigating to:", to.path);
    next();
  }
});

export default router;

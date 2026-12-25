import { createRouter, createWebHashHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";
import HomeView from "@/views/home.vue";
import { store } from "@/store";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/about",
    name: "about",
    component: () => import("@/views/about.vue"),
  },
  {
    path: "/device/:id",
    name: "device-detail",
    component: () => import("@/views/device-detail.vue"),
  },
  {
    path: "/cart",
    name: "cart",
    component: () => import("@/views/cart.vue"),
  },
  {
    path: "/profile",
    name: "profile",
    component: () => import("@/views/profile.vue"),
	meta: { requiresAuth: true }
  },
  {
    path: "/sign-in",
    name: "sign-in",
    component: () => import("@/views/sign-in.vue"),
    meta: { guestOnly: true },
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

function waitUntilAuthInitialized(): Promise<void> {
  if (store.getters["auth/isAuthInitialized"]) return Promise.resolve();

  return new Promise((resolve) => {
    const stop = store.watch(
      (_state, getters) => getters["auth/isAuthInitialized"],
      (isAuthInitialized) => {
        if (!isAuthInitialized) return;
        stop();
        resolve();
      },
    );
  });
}

router.beforeEach(async (to) => {
  if (!to.meta.guestOnly && !to.meta.requiresAuth) return true;

  await waitUntilAuthInitialized();
  const isLoggedIn = store.getters["auth/isLoggedIn"];

  if (to.meta.guestOnly && isLoggedIn) return { name: "home" };
  if (to.meta.requiresAuth && !isLoggedIn) return { name: "sign-in" };

  return true;
});

export default router;

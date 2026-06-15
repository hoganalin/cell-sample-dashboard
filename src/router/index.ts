import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/login",
      name: "login",
      component: () => import("@/views/LoginView.vue"),
    },
    {
      path: "/",
      component: () => import("@/layouts/DefaultLayout.vue"),
      meta: { requiresAuth: true },
      children: [
        {
          path: "",
          name: "dashboard",
          component: () => import("@/views/DashboardView.vue"),
        },
        {
          path: "samples",
          name: "samples",
          component: () => import("@/views/SamplesView.vue"),
        },
        {
          path: "samples/:id",
          name: "sample-detail",
          component: () => import("@/views/SampleDetailView.vue"),
        },
      ],
    },
  ],
});

import { useAuthStore } from "@/stores/auth";

router.beforeEach((to) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { name: "login" };
  }
});
export default router;

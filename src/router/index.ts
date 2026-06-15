import { createRouter, createWebHistory } from "vue-router";

// 路由表。component 用 () => import(...) 是「懶載入 (lazy loading)」：
// 該頁的程式碼只有在第一次進入時才下載，是職缺要求的效能優化之一。
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/login",
      name: "login",
      component: () => import("@/views/LoginView.vue"),
    },
    {
      // 帶有頂部導覽列的版面，內層頁面從這裡的 children 渲染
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

// 路由守衛會在「里程碑 2」由你來寫，這裡先預留位置。
// router.beforeEach((to, from) => { ... })
import { useAuthStore } from "@/stores/auth";

router.beforeEach((to, from) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { name: "login" };
  }
});
export default router;

import { Component } from 'vue';
import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';

const routes: Readonly<RouteRecordRaw[]> = [
  {
    path: '/',
    component: (): Promise<Component> => import('@/layout/DefaultLayout.vue'),
    redirect: '/brand',
    children: [
      {
        path: 'brand',
        name: 'BrandView',
        component: (): Promise<Component> => import('@/views/BrandView.vue'),
      },
      {
        path: 'another-page',
        name: 'AnotherBrandView',
        component: (): Promise<Component> => import('@/views/BrandView2.vue'),
      },
      // {
      //   path: '/detail/:id',
      //   name: 'BrandDetailView',
      //   component: (): Promise<Component> =>
      //     import('@/views/BrandDetailView.vue'),
      // },
    ],
  },
  {
    path: '/detail/:id',
    name: 'BrandDetailView',
    component: (): Promise<Component> => import('@/views/BrandDetailView.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;

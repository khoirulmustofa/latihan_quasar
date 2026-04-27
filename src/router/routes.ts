import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/splash', // Arahkan ke splash screen
  },
  {
    path: '/splash',
    component: () => import('pages/SplashScreenPage.vue'),
  },
  {
    path: '/login',
    component: () => import('pages/LoginPage.vue'),
  },
  {
    path: '/home', // Ubah path menjadi '/home' (bukan '/')
    component: () => import('layouts/TabsLayout.vue'),
    children: [
      { path: '', component: () => import('pages/HomePage.vue') }, // Default child
      { path: 'keuangan', component: () => import('pages/KeuanganPage.vue') },
      { path: 'menu', component: () => import('pages/MenuPage.vue') },
      { path: 'profile', component: () => import('pages/ProfilePage.vue') },
    ],
  },
  
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;

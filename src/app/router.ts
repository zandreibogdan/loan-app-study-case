import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

declare module 'vue-router' {
  interface RouteMeta {
    title?: string;
  }
}

/**
 * Route-level code splitting.
 *
 * Every page is lazily imported so the landing page ships the smallest
 * possible initial bundle; the heavier application/offer/BankID flows load on
 * demand. This is a cheap, high-impact performance win for a multi-page SPA.
 */
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/features/landing/LandingPage.vue'),
    meta: { title: 'Compare loans' },
  },
  {
    path: '/apply',
    name: 'apply',
    component: () => import('@/features/loan-application/LoanApplicationPage.vue'),
    meta: { title: 'Apply for a loan' },
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/features/dashboard/DashboardPage.vue'),
    meta: { title: 'My pages' },
  },
  {
    path: '/offers',
    name: 'offers',
    component: () => import('@/features/offer-comparison/OfferComparisonPage.vue'),
    meta: { title: 'Compare offers' },
  },
  {
    path: '/sign',
    name: 'sign',
    component: () => import('@/features/bankid-signing/BankIdSigningPage.vue'),
    meta: { title: 'Sign with BankID' },
  },
  {
    path: '/confirmation',
    name: 'confirmation',
    component: () => import('@/features/confirmation/ConfirmationPage.vue'),
    meta: { title: 'Confirmation' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/features/landing/NotFoundPage.vue'),
    meta: { title: 'Page not found' },
  },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    // Always start pages at the top; feels right for a linear application flow.
    return { top: 0 };
  },
});

// Keep the document title in sync for orientation and accessibility.
router.afterEach((to) => {
  const base = 'LoanSmart';
  document.title = to.meta.title ? `${to.meta.title} – ${base}` : base;
});

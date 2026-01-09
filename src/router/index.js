import { createRouter, createWebHistory } from 'vue-router';
import authService from '@/services/authService';

// Lazy-loaded route components for code splitting
const Login = () => import('@/views/Login.vue');
const Dashboard = () => import('@/views/Dashboard.vue');
const WorkflowDetails = () => import('@/views/WorkflowDetails.vue');
const Analytics = () => import('@/views/Analytics.vue');
const Settings = () => import('@/views/Settings.vue');
const NotFound = () => import('@/views/NotFound.vue');

const routes = [
    {
        path: '/',
        redirect: '/dashboard',
    },
    {
        path: '/login',
        name: 'Login',
        component: Login,
        meta: {
            requiresAuth: false,
            title: 'Login - Workflow Dashboard',
        },
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: Dashboard,
        meta: {
            requiresAuth: true,
            title: 'Dashboard - Workflow Dashboard',
        },
    },
    {
        path: '/workflow/:id',
        name: 'WorkflowDetails',
        component: WorkflowDetails,
        meta: {
            requiresAuth: true,
            title: 'Workflow Details - Workflow Dashboard',
        },
    },
    {
        path: '/analytics',
        name: 'Analytics',
        component: Analytics,
        meta: {
            requiresAuth: true,
            title: 'Analytics - Workflow Dashboard',
        },
    },
    {
        path: '/settings',
        name: 'Settings',
        component: Settings,
        meta: {
            requiresAuth: true,
            title: 'Settings - Workflow Dashboard',
        },
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: NotFound,
        meta: {
            requiresAuth: false,
            title: '404 - Page Not Found',
        },
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        } else {
            return { top: 0 };
        }
    },
});

// Navigation guards
router.beforeEach((to, from, next) => {
    // Update document title
    document.title = to.meta.title || 'Workflow Dashboard';

    // Check authentication
    const isAuthenticated = authService.isAuthenticated();
    const requiresAuth = to.meta.requiresAuth;

    if (requiresAuth && !isAuthenticated) {
        // Redirect to login if route requires auth and user is not authenticated
        next({ name: 'Login', query: { redirect: to.fullPath } });
    } else if (to.name === 'Login' && isAuthenticated) {
        // Redirect to dashboard if user is already authenticated and trying to access login
        next({ name: 'Dashboard' });
    } else {
        next();
    }
});

export default router;

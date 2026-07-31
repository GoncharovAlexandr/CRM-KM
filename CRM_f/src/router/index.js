import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import MainLayout from "@/Layouts/MainLayout.vue";
import EmptyLayout from "@/Layouts/EmptyLayout.vue";
import TaskList from '@/views/mytasks.vue'; // Компонент для страницы "Мои задачи"


const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/login',
        name: 'login',
        component: EmptyLayout,
        children: [
            {
                path: '',
                component: () => import('@/views/Login.vue'),
            }
        ]
    },
    {
        path: '/register',
        name: 'register',
        component: EmptyLayout,
        children: [
            {
                path: '',
                component: () => import('@/views/Register.vue'),
            }
        ]
    },
    {
        path: '/dashboard',
        component: MainLayout,
        children: [
            {
                path: '',
                component: () => import('@/views/Dashboard.vue'),
            }
        ]
    },
    {
        path: '/categories',
        component: MainLayout,
        children: [
            {
                path: '',
                component: () => import('@/views/Categories.vue'),
            }
        ]
    },
    {
        path: '/calendar',
        component: MainLayout,
        children: [
            {
                path: '',
                component: () => import('@/views/Calendar.vue'),
            }
        ]
    },
    {
        path: '/profile',
        component: MainLayout,
        children: [
            {
                path: '',
                component: () => import('@/views/Profile.vue'),
            }
        ]
    },
    {
        path: '/history',
        component: MainLayout,
        children: [
            {
                path: '',
                component: () => import('@/views/History.vue'),
            }
        ]
    },
    {
        path: '/tasks/:employee?',
        name: 'TaskList',
        component: MainLayout,
        children: [
            {
                path: '',
                component: TaskList,
            }
        ]
    },
    {
        path: '/mytasks',
        component: MainLayout,
        children: [
            {
                path: '',
                component: () => import('@/views/mytasks.vue'),
            }
        ]
    },
    {
        path: '/record/:id',
        name: 'Record',
        component: MainLayout,
        children: [
            {
                path: '',
                component: () => import('@/views/Record.vue'),
            }
        ],
        props: true,
    },
];

const router = createRouter({
    history: createWebHistory(process.env.BASE_URL),
    base: '/crm-oz-km.vercel.app/',
    routes
});

export default router;

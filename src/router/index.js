import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'

import DashboardView from '../views/DashboardView.vue'
import QueueCreateView from '../views/QueueCreateView.vue'
import QueueHistoryView from '../views/QueueHistoryView.vue'
import ProfileView from '../views/ProfileView.vue'

import AdminDashboardView from '../views/AdminDashboardView.vue'
import UsersManagementView from '../views/UsersManagementView.vue'
import ServicesManagementView from '../views/ServicesManagementView.vue'
import OfficersManagementView from '../views/OfficersManagementView.vue'
import AdminQueueView from '../views/AdminQueueView.vue'

import OfficerDashboardView from '../views/OfficerDashboardView.vue'
import OfficerQueueView from '../views/OfficerQueueView.vue'

import DisplayView from '../views/DisplayView.vue'

const routes = [
  {
    path: '/',
    component: HomeView
  },
  {
    path: '/login',
    component: LoginView
  },
  {
    path: '/register',
    component: RegisterView
  },
  {
    path: '/dashboard',
    component: DashboardView,
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/queue/create',
    component: QueueCreateView,
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/queue/history',
    component: QueueHistoryView,
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/profile',
    component: ProfileView,
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/admin/dashboard',
    component: AdminDashboardView,
    meta: {
      requiresAuth: true,
      role: 'admin'
    }
  },
  {
    path: '/admin/users',
    component: UsersManagementView,
    meta: {
      requiresAuth: true,
      role: 'admin'
    }
  },
  {
    path: '/admin/services',
    component: ServicesManagementView,
    meta: {
      requiresAuth: true,
      role: 'admin'
    }
  },
  {
    path: '/admin/officers',
    component: OfficersManagementView,
    meta: {
      requiresAuth: true,
      role: 'admin'
    }
  },
  {
    path: '/admin/queues',
    component: AdminQueueView,
    meta: {
      requiresAuth: true,
      role: 'admin'
    }
  },
  {
    path: '/officer/dashboard',
    component: OfficerDashboardView,
    meta: {
      requiresAuth: true,
      role: 'officer'
    }
  },
  {
    path: '/officer/queue',
    component: OfficerQueueView,
    meta: {
      requiresAuth: true,
      role: 'officer'
    }
  },
  {
    path: '/display',
    component: DisplayView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {

  const user = JSON.parse(localStorage.getItem('user'))

  if (to.meta.requiresAuth && !user) {
    next('/login')
    return
  }

  if (to.meta.role && user?.role !== to.meta.role) {

    if (user.role === 'admin') {
      next('/admin/dashboard')
    }

    else if (user.role === 'officer') {
      next('/officer/dashboard')
    }

    else {
      next('/dashboard')
    }

    return
  }

  next()

})

export default router
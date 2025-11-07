export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8081/api'

export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh-token',
    LOGOUT: '/auth/logout',
  },
  
  // Transactions
  TRANSACTIONS: {
    BASE: '/transactions',
    BY_ID: (id: number) => `/transactions/${id}`,
    SUMMARY: '/transactions/summary',
    RECENT: '/transactions/recent',
  },
  
  // Categories
  CATEGORIES: {
    BASE: '/categories',
    BY_ID: (id: number) => `/categories/${id}`,
  },
  
  // Accounts
  ACCOUNTS: {
    BASE: '/accounts',
    BY_ID: (id: number) => `/accounts/${id}`,
  },
  
  // Budgets
  BUDGETS: {
    BASE: '/budgets',
    BY_ID: (id: number) => `/budgets/${id}`,
    PROGRESS: '/budgets/progress',
  },
  
  // Goals
  GOALS: {
    BASE: '/goals',
    BY_ID: (id: number) => `/goals/${id}`,
    CONTRIBUTE: (id: number) => `/goals/${id}/contribute`,
  },
  
  // Reports
  REPORTS: {
    OVERVIEW: '/reports/overview',
    TRENDS: '/reports/trends',
    CATEGORY_BREAKDOWN: '/reports/category-breakdown',
  },
  
  // Notifications
  NOTIFICATIONS: {
    BASE: '/notifications',
    BY_ID: (id: number) => `/notifications/${id}`,
    MARK_READ: (id: number) => `/notifications/${id}/read`,
    MARK_ALL_READ: '/notifications/mark-all-read',
  },
} as const

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
  THEME: 'theme',
} as const

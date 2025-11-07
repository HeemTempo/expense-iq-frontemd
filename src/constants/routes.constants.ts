export const ROUTES = {
  // Public routes
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  
  // Protected routes
  DASHBOARD: '/',
  TRANSACTIONS: '/transactions',
  BUDGETS: '/budgets',
  ACCOUNTS: '/accounts',
  GOALS: '/goals',
  CATEGORIES: '/categories',
  REPORTS: '/reports',
  RECURRING: '/recurring',
  NOTIFICATIONS: '/notifications',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  
  // Error pages
  NOT_FOUND: '/404',
  UNAUTHORIZED: '/401',
  SERVER_ERROR: '/500',
} as const

export type RouteKey = keyof typeof ROUTES
export type RoutePath = typeof ROUTES[RouteKey]

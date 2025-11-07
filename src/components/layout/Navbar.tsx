import { Menu, Bell, Settings } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useUIStore, useAuthStore } from '@/store'
import { ROUTES } from '@/constants'

export default function Navbar() {
  const navigate = useNavigate()
  const toggleSidebar = useUIStore((state) => state.toggleSidebar)
  const user = useAuthStore((state) => state.user)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          
          <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            ExpenseIQ
          </h1>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <button 
            onClick={() => navigate(ROUTES.NOTIFICATIONS)}
            className="p-2 hover:bg-accent rounded-lg transition-colors relative group"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full animate-pulse" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-white text-xs rounded-full flex items-center justify-center font-bold scale-0 group-hover:scale-100 transition-transform">
              3
            </span>
          </button>

          <button
            onClick={() => navigate(ROUTES.SETTINGS)}
            className="p-2 hover:bg-accent rounded-lg transition-colors hidden sm:block"
            aria-label="Settings"
          >
            <Settings className="h-5 w-5" />
          </button>

          <button
            onClick={() => navigate(ROUTES.SETTINGS)}
            className="flex items-center gap-2 px-3 py-2 hover:bg-accent rounded-lg transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <span className="text-sm font-medium hidden md:block">{user?.name || 'User'}</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

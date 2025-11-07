import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { authApi } from '@/api'
import { useAuthStore } from '@/store'
import { ROUTES } from '@/constants'
import type { LoginRequest, RegisterRequest } from '@/types'

export const useAuth = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { user, isAuthenticated, setAuth, clearAuth } = useAuthStore()

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      const { user, token, refreshToken } = data.data
      setAuth(user, token, refreshToken)
      toast.success('Login successful!')
      navigate(ROUTES.DASHBOARD)
    },
    onError: (error: any) => {
      toast.error(error.message || 'Login failed')
    },
  })

  const registerMutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      const { user, token, refreshToken } = data.data
      setAuth(user, token, refreshToken)
      toast.success('Registration successful!')
      navigate(ROUTES.DASHBOARD)
    },
    onError: (error: any) => {
      toast.error(error.message || 'Registration failed')
    },
  })

  const logout = async () => {
    try {
      await authApi.logout()
    } catch (error) {
      // Ignore logout errors
    } finally {
      clearAuth()
      queryClient.clear()
      navigate(ROUTES.LOGIN)
      toast.success('Logged out successfully')
    }
  }

  const login = (data: LoginRequest) => {
    loginMutation.mutate(data)
  }

  const register = (data: RegisterRequest) => {
    registerMutation.mutate(data)
  }

  return {
    user,
    isAuthenticated,
    login,
    register,
    logout,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
  }
}

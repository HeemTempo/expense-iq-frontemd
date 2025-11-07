import { apiClient } from '../client'
import { API_ENDPOINTS } from '@/constants'
import type { 
  LoginRequest, 
  RegisterRequest, 
  AuthResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  ApiResponse 
} from '@/types'

export const authApi = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      data
    )
    return response.data
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.REGISTER,
      data
    )
    return response.data
  },

  refreshToken: async (data: RefreshTokenRequest): Promise<RefreshTokenResponse> => {
    const response = await apiClient.post<RefreshTokenResponse>(
      API_ENDPOINTS.AUTH.REFRESH,
      data
    )
    return response.data
  },

  logout: async (): Promise<ApiResponse> => {
    const response = await apiClient.post<ApiResponse>(
      API_ENDPOINTS.AUTH.LOGOUT
    )
    return response.data
  },
}
